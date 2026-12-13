// Maestro dual-link kinematics (shared by page + node test)
const K = (() => {
  const P = (x, y) => [x, y], sub = (a, b) => [a[0] - b[0], a[1] - b[1]], add = (a, b) => [a[0] + b[0], a[1] + b[1]],
    mul = (a, s) => [a[0] * s, a[1] * s], len = a => Math.hypot(a[0], a[1]), dist = (a, b) => len(sub(a, b)),
    rad = d => d * Math.PI / 180;
  function circ(p0, r0, p1, r1, ref) {
    const d = dist(p0, p1), a = (r0 * r0 - r1 * r1 + d * d) / (2 * d), h2 = r0 * r0 - a * a;
    if (h2 < 0 || !isFinite(d) || d === 0) return null;
    const h = Math.sqrt(h2), u = mul(sub(p1, p0), 1 / d), m = add(p0, mul(u, a)), n = [-u[1], u[0]];
    const s1 = add(m, mul(n, h)), s2 = sub(m, mul(n, h));
    return dist(s1, ref) < dist(s2, ref) ? s1 : s2;
  }
  function inter(p1, d1, p2, d2) {
    const det = d1[0] * -d2[1] - -d2[0] * d1[1];
    if (Math.abs(det) < 1e-12) return null;
    const r = sub(p2, p1), t = (r[0] * -d2[1] - -d2[0] * r[1]) / det;
    return add(p1, mul(d1, t));
  }
  const toothR = T => 12.7 / (2 * Math.sin(Math.PI / T));
  // upper chain run tangent between chainring (BB, rc) and cog (A, rg)
  function chain(A, rc, rg) {
    const D = len(A), ang = Math.atan2(A[1], A[0]), beta = Math.asin((rc - rg) / D);
    let nr = ang + Math.PI / 2 - beta, nv = [Math.cos(nr), Math.sin(nr)];
    if (nv[1] < 0) { nr = ang - Math.PI / 2 + beta; nv = [Math.cos(nr), Math.sin(nr)]; }
    return { T1: mul(nv, rc), T2: add(A, mul(nv, rg)), L: Math.sqrt(D * D - (rc - rg) ** 2) };
  }
  // v: version pivots, a: shared assumptions
  function simulate(v, a) {
    const ST = [v.stx, v.sty], LF = [v.lfx, v.lfy], SE = a.seConc ? LF : [a.sex, a.sey];
    const top = th => {
      const R = add(ST, mul([Math.cos(th), Math.sin(th)], v.tlr)), q = th - rad(v.ang);
      return { R, F: add(ST, mul([Math.cos(q), Math.sin(q)], v.tlf)) };
    };
    // 1) top-out pose from shock eye-to-eye
    const f = th => dist(top(th).F, SE) - a.e2e;
    let roots = [], N = 720, t0 = 0, t1 = 2 * Math.PI;
    for (let i = 0; i < N; i++) {
      let x0 = t0 + (t1 - t0) * i / N, x1 = t0 + (t1 - t0) * (i + 1) / N, f0 = f(x0), f1 = f(x1);
      if (f0 * f1 < 0) { for (let k = 0; k < 60; k++) { const xm = (x0 + x1) / 2, fm = f(xm); if (f0 * fm <= 0) { x1 = xm; f1 = fm } else { x0 = xm; f0 = fm } } roots.push((x0 + x1) / 2); }
    }
    if (!roots.length) return { err: '避震器全長無法與上連桿幾何相容（找不到 top-out 位置）' };
    // choose root whose shock eye sits above the lower eye and rear pivot is rearward
    const ok = roots.filter(r => top(r).R[0] < ST[0]), pool = ok.length ? ok : roots;
    pool.sort((p, q) => top(q).F[1] - top(p).F[1]);
    let th0 = pool[0];
    let tp = top(th0), L = circ(LF, v.ll, tp.R, v.csss, sub(LF, [v.ll, 0]));
    if (!L) return { err: '下連桿 / CS–SS 長度在 top-out 無法閉合' };
    const A0 = [a.ax, a.ay];
    const e1 = mul(sub(tp.R, L), 1 / dist(tp.R, L)), e2 = [-e1[1], e1[0]], d = sub(A0, L);
    const u = d[0] * e1[0] + d[1] * e1[1], w = d[0] * e2[0] + d[1] * e2[1];
    const poseAt = (th, Lref) => {
      const t = top(th), Lq = circ(LF, v.ll, t.R, v.csss, Lref);
      if (!Lq) return null;
      const g1 = mul(sub(t.R, Lq), 1 / dist(t.R, Lq)), g2 = [-g1[1], g1[0]];
      return { R: t.R, F: t.F, L: Lq, A: add(add(Lq, mul(g1, u)), mul(g2, w)) };
    };
    // 2) sweep top-link rotation
    let p = poseAt(th0, L); const y0 = p.A[1];
    const s = poseAt(th0 + 1e-3, p.L).A[1] > y0 ? 2e-4 : -2e-4;
    const raw = [p]; let th = th0, lock = false;
    while (p.A[1] - y0 < a.travel + 1 && raw.length < 40000) {
      th += s; const q = poseAt(th, p.L);
      if (!q || q.A[1] <= p.A[1]) { lock = true; break; }
      p = q; raw.push(p);
    }
    const WT = raw.map(q => q.A[1] - y0), n = Math.round(a.travel), out = [];
    const maxT = WT[WT.length - 1];
    let j = 0;
    const rc = toothR(a.cr), rg = toothR(a.sprocket), gy = A0[1] - a.rw, c0 = chain(A0, rc, rg).L;
    for (let i = 0; i <= n; i++) {
      const x = a.travel * i / n; if (x > maxT) break;
      while (j < WT.length - 2 && WT[j + 1] < x) j++;
      const t = (x - WT[j]) / (WT[j + 1] - WT[j] || 1), lp = (k) => {
        const P0 = raw[j][k], P1 = raw[j + 1][k]; return [P0[0] + (P1[0] - P0[0]) * t, P0[1] + (P1[1] - P0[1]) * t];
      };
      const A = lp('A'), Lp = lp('L'), R = lp('R'), F = lp('F');
      const IC = inter(Lp, sub(Lp, LF), R, sub(R, ST)), cp = [A[0], A[1] - a.rw];
      const ch = chain(A, rc, rg);
      let as = NaN, ar = NaN, Pq = null;
      if (IC) {
        Pq = inter(ch.T1, sub(ch.T2, ch.T1), A, sub(IC, A));
        if (Pq) as = (cp[1] + (Pq[1] - cp[1]) / (Pq[0] - cp[0]) * (a.fx - cp[0]) - gy) / a.hcg * 100;
        ar = (cp[1] + (IC[1] - cp[1]) / (IC[0] - cp[0]) * (a.fx - cp[0]) - gy) / a.hcg * 100;
      }
      const growth = ch.L - c0;
      out.push({ x, A, L: Lp, R, F, IC, P: Pq, T1: ch.T1, T2: ch.T2, cp, sl: dist(F, SE), as, ar, growth, path: A[0] - A0[0], kick: growth / rc * 180 / Math.PI });
    }
    for (let i = 0; i < out.length; i++) {
      const a0 = out[Math.max(0, i - 1)], a1 = out[Math.min(out.length - 1, i + 1)];
      out[i].lr = -(a1.x - a0.x) / (a1.sl - a0.sl);
    }
    return { pts: out, ST, LF, SE, A0, gy, rc, rg, lock, maxT, stroke: out[0].sl - out[out.length - 1].sl, e2e: out[0].sl };
  }
  return { simulate, toothR };
})();
if (typeof module !== 'undefined') module.exports = K;
