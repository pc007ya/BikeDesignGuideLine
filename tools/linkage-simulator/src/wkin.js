// Generic planar rear-suspension solver: single pivot / linkage-driven single pivot / Horst 4-bar / dual short link
const WK = (() => {
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], add = (a, b) => [a[0] + b[0], a[1] + b[1]], mul = (a, k) => [a[0] * k, a[1] * k], L = a => Math.hypot(a[0], a[1]);
  const rot = (v, t) => [v[0] * Math.cos(t) - v[1] * Math.sin(t), v[0] * Math.sin(t) + v[1] * Math.cos(t)];
  function circ(p0, r0, p1, r1, ref) { const d = L(sub(p1, p0)), a = (r0 * r0 - r1 * r1 + d * d) / (2 * d), h2 = r0 * r0 - a * a; if (h2 < 0 || !d) return null; const h = Math.sqrt(h2), u = mul(sub(p1, p0), 1 / d), m = add(p0, mul(u, a)), n = [-u[1], u[0]], s1 = add(m, mul(n, h)), s2 = sub(m, mul(n, h)); return L(sub(s1, ref)) < L(sub(s2, ref)) ? s1 : s2 }
  function inter(p1, d1, p2, d2) { const det = -d1[0] * d2[1] + d2[0] * d1[1]; if (Math.abs(det) < 1e-9) return null; const r = sub(p2, p1), t = (-r[0] * d2[1] + d2[0] * r[1]) / det; return add(p1, mul(d1, t)) }
  const toLocal = (q, p0, p1) => { const e1 = mul(sub(p1, p0), 1 / L(sub(p1, p0))), e2 = [-e1[1], e1[0]], d = sub(q, p0); return [d[0] * e1[0] + d[1] * e1[1], d[0] * e2[0] + d[1] * e2[1]] };
  const toWorld = (uv, p0, p1) => { const e1 = mul(sub(p1, p0), 1 / L(sub(p1, p0))), e2 = [-e1[1], e1[0]]; return add(add(p0, mul(e1, uv[0])), mul(e2, uv[1])) };
  const tR = T => 12.7 / (2 * Math.sin(Math.PI / T));
  function chain(A, rc, rg) { const D = L(A), an = Math.atan2(A[1], A[0]), b = Math.asin((rc - rg) / D); let nr = an + Math.PI / 2 - b, nv = [Math.cos(nr), Math.sin(nr)]; if (nv[1] < 0) { nr = an - Math.PI / 2 + b; nv = [Math.cos(nr), Math.sin(nr)] } return { T1: mul(nv, rc), T2: add(A, mul(nv, rg)), L: Math.sqrt(D * D - (rc - rg) ** 2) } }
  // topology: G1 (crank ground), J1 (crank-coupler), J2 (coupler-rocker), G2 (rocker ground)
  // axle/shock/brake bodies: 'crank' | 'coupler' | 'rocker'
  function topo(m) {
    const p = m.pts, o = m.opts || {};
    if (m.type === 'sp') return { G1: p.P, J1: p.A, axle: 'crank', shock: 'crank', brake: 'crank', four: false };
    if (m.type === 'lsp') return { G1: p.P, J1: o.concentric ? p.A : p.J1, J2: p.J2, G2: p.Q, axle: 'crank', shock: 'rocker', brake: o.brake === 'cs' ? 'crank' : 'coupler', four: true };
    if (m.type === 'horst') return { G1: p.P, J1: p.H, J2: p.J2, G2: p.Q, axle: 'coupler', shock: 'rocker', brake: o.brake === 'cs' ? 'crank' : 'coupler', four: true };
    if (m.type === 'dual') return { G1: p.G1, J1: p.J1, J2: p.J2, G2: p.G2, axle: 'coupler', shock: o.shockOn === 'lower' ? 'crank' : 'rocker', brake: 'coupler', four: true };
  }
  function solve(m) {
    const t = topo(m), A0 = m.pts.A, D0 = m.pts.D, E = m.pts.E, a = m.a;
    const errs = [];
    const allPts = [t.G1, t.J1, A0, D0, E].concat(t.four ? [t.J2, t.G2] : []);
    if (allPts.some(q => !q || !isFinite(q[0]) || !isFinite(q[1]))) return { err: '有座標未填或不是數字' };
    const frameOf = { crank: [t.G1, t.J1], coupler: t.four ? [t.J1, t.J2] : null, rocker: t.four ? [t.G2, t.J2] : null };
    if (t.axle !== 'crank' && L(sub(t.J1, t.J2)) < 1) return { err: '連桿點重疊' };
    const locA = toLocal(A0, ...frameOf[t.axle]), locD = toLocal(D0, ...frameOf[t.shock]);
    const lc = L(sub(t.J1, t.G1)); if (lc < 1) return { err: '主樞紐與連接點重疊' };
    const lcp = t.four ? L(sub(t.J2, t.J1)) : 0, lr = t.four ? L(sub(t.J2, t.G2)) : 0;
    const pose = (phi, ref) => {
      const J1 = add(t.G1, rot(sub(t.J1, t.G1), phi)); let J2 = null;
      if (t.four) { J2 = circ(J1, lcp, t.G2, lr, ref); if (!J2) return null }
      const fr = { crank: [t.G1, J1], coupler: t.four ? [J1, J2] : null, rocker: t.four ? [t.G2, J2] : null };
      return { phi, J1, J2, A: toWorld(locA, ...fr[t.axle]), D: toWorld(locD, ...fr[t.shock]) };
    };
    let p = pose(0, t.J2); if (!p) return { err: '連桿在 top-out 位置無法閉合（請檢查長度）' };
    const up = pose(1e-3, t.J2), dir = up && up.A[1] > p.A[1] ? 1 : -1, raw = [p];
    let lock = false;
    while (p.A[1] - A0[1] < a.travel + 1 && raw.length < 20000) {
      const q = pose(p.phi + dir * 2e-4, p.J2); if (!q || q.A[1] <= p.A[1] + 1e-9) { lock = true; break } p = q; raw.push(q);
    }
    const WT = raw.map(q => q.A[1] - A0[1]), maxT = WT[WT.length - 1];
    if (maxT < 5) return { err: '後輪幾乎無法向上移動，請檢查 pivot 位置' };
    const rc = tR(a.cr), rg = tR(a.cog), gy = A0[1] - a.rw, fx = A0[0] + a.wb, c0 = chain(A0, rc, rg).L, out = []; let j = 0;
    const T = Math.min(a.travel, Math.floor(maxT));
    for (let x = 0; x <= T; x++) {
      while (j < raw.length - 2 && WT[j + 1] < x) j++;
      const k = (x - WT[j]) / ((WT[j + 1] - WT[j]) || 1), lp = n => raw[j][n] ? add(raw[j][n], mul(sub(raw[j + 1][n], raw[j][n]), k)) : null;
      const A = lp('A'), D = lp('D'), J1 = lp('J1'), J2 = lp('J2'), cp = [A[0], A[1] - a.rw], ch = chain(A, rc, rg);
      const icOf = b => b === 'crank' ? t.G1 : inter(t.G1, sub(J1, t.G1), t.G2, sub(J2, t.G2));
      const ICa = icOf(t.axle), ICb = icOf(t.brake);
      const Pq = ICa ? inter(ch.T1, sub(ch.T2, ch.T1), A, sub(ICa, A)) : null;
      const h = q => (cp[1] + (q[1] - cp[1]) / (q[0] - cp[0]) * (fx - cp[0]) - gy) / a.hcg * 100;
      out.push({ x, A, D, J1, J2, cp, ICa, ICb, P: Pq, T1: ch.T1, T2: ch.T2, sl: L(sub(D, E)), as: Pq ? h(Pq) : NaN, ar: ICb ? h(ICb) : NaN, growth: ch.L - c0, path: A[0] - A0[0], kick: (ch.L - c0) / rc * 180 / Math.PI });
    }
    out.forEach((q, i) => { const q0 = out[Math.max(0, i - 1)], q1 = out[Math.min(out.length - 1, i + 1)]; q.lr = -(q1.x - q0.x) / (q1.sl - q0.sl) });
    if (out.some(q => !(q.lr > 0))) errs.push('避震器在部分行程中沒有被壓縮（LR ≤ 0），請檢查避震器安裝點');
    if (T < a.travel) errs.push(`連桿在 ${T} mm 行程處卡死或後輪開始下降，未達設定的 ${a.travel} mm`);
    return { pts: out, t, A0, E, gy, fx, rc, rg, e2e: out[0].sl, stroke: out[0].sl - out[out.length - 1].sl, T, warn: errs };
  }
  return { solve, topo, tR };
})();
if (typeof module !== 'undefined') module.exports = WK;
