{
const $ = id => document.getElementById(id);
// ---- Orbea Wild LT: estimated linkage (single pivot + concentric axle pivot + rocker), fitted to published curves ----
const OG = { reach: 455, stack: 637, wb: 1257, hta: 63.34, sta: 77.5, ht: 110, cs: 448, drop: 28, rw: 380, rwf: 380, T: 170 };
const OP = { P: [-27.5, 72.7], Q: [40, 243.3], R0: [-43.7, 271], dang: -1.13, dl: 69.7, E: [192.6, 185.7] };
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], add = (a, b) => [a[0] + b[0], a[1] + b[1]], mul = (a, k) => [a[0] * k, a[1] * k], L = a => Math.hypot(a[0], a[1]);
const rot = (v, t) => [v[0] * Math.cos(t) - v[1] * Math.sin(t), v[0] * Math.sin(t) + v[1] * Math.cos(t)];
function circ(p0, r0, p1, r1, ref) { const d = L(sub(p1, p0)), a = (r0 * r0 - r1 * r1 + d * d) / (2 * d), h2 = r0 * r0 - a * a; if (h2 < 0) return null; const h = Math.sqrt(h2), u = mul(sub(p1, p0), 1 / d), m = add(p0, mul(u, a)), n = [-u[1], u[0]], s1 = add(m, mul(n, h)), s2 = sub(m, mul(n, h)); return L(sub(s1, ref)) < L(sub(s2, ref)) ? s1 : s2 }
function inter(p1, d1, p2, d2) { const det = -d1[0] * d2[1] + d2[0] * d1[1]; if (Math.abs(det) < 1e-12) return null; const r = sub(p2, p1), t = (-r[0] * d2[1] + d2[0] * r[1]) / det; return add(p1, mul(d1, t)) }
const tR = T => 12.7 / (2 * Math.sin(Math.PI / T));
function chain(A, rc, rg) { const D = L(A), an = Math.atan2(A[1], A[0]), b = Math.asin((rc - rg) / D); let nr = an + Math.PI / 2 - b, nv = [Math.cos(nr), Math.sin(nr)]; if (nv[1] < 0) { nr = an - Math.PI / 2 + b; nv = [Math.cos(nr), Math.sin(nr)] } return { T1: mul(nv, rc), T2: add(A, mul(nv, rg)), L: Math.sqrt(D * D - (rc - rg) ** 2) } }
function simOrb(a) {
  const A0 = [-Math.sqrt(OG.cs ** 2 - OG.drop ** 2), OG.drop], P = OP.P, Q = OP.Q, R0 = OP.R0, E = OP.E;
  const Lcs = L(sub(A0, P)), Lss = L(sub(R0, A0)), Lr = L(sub(R0, Q)), D0 = add(Q, mul(rot(mul(sub(R0, Q), 1 / Lr), OP.dang), OP.dl));
  const th0 = Math.atan2(A0[1] - P[1], A0[0] - P[0]), sg = (P[1] + Lcs * Math.sin(th0 + 0.01)) > A0[1] ? 1 : -1;
  const raw = []; let th = th0, R = R0, A = A0;
  while (A[1] - A0[1] <= OG.T + 1 && raw.length < 6000) {
    A = add(P, [Lcs * Math.cos(th), Lcs * Math.sin(th)]); const Rn = circ(A, Lss, Q, Lr, R); if (!Rn) break; R = Rn;
    const ang = Math.atan2(R[1] - Q[1], R[0] - Q[0]) - Math.atan2(R0[1] - Q[1], R0[0] - Q[0]);
    raw.push({ wt: A[1] - A0[1], A, R, D: add(Q, rot(sub(D0, Q), ang)) }); th += sg * 0.001;
  }
  const rc = tR(a.cr), rg = tR(a.sprocket), gy = A0[1] - OG.rw, fx = A0[0] + OG.wb, c0 = chain(A0, rc, rg).L, out = []; let j = 0;
  for (let x = 0; x <= OG.T; x++) {
    while (j < raw.length - 2 && raw[j + 1].wt < x) j++;
    const t = (x - raw[j].wt) / ((raw[j + 1].wt - raw[j].wt) || 1), lp = k => add(raw[j][k], mul(sub(raw[j + 1][k], raw[j][k]), t));
    const A = lp('A'), R = lp('R'), D = lp('D'), cp = [A[0], A[1] - OG.rw], ch = chain(A, rc, rg);
    const Pq = inter(ch.T1, sub(ch.T2, ch.T1), A, sub(P, A)), IC = inter(P, sub(A, P), Q, sub(R, Q));
    const h = q => (cp[1] + (q[1] - cp[1]) / (q[0] - cp[0]) * (fx - cp[0]) - gy) / a.hcg * 100;
    out.push({ x, A, R, D, cp, IC, P: Pq, T1: ch.T1, T2: ch.T2, sl: L(sub(D, E)), as: Pq ? h(Pq) : NaN, ar: IC ? h(IC) : NaN, growth: ch.L - c0, path: A[0] - A0[0] });
  }
  out.forEach((p, i) => { const p0 = out[Math.max(0, i - 1)], p1 = out[Math.min(out.length - 1, i + 1)]; p.lr = -(p1.x - p0.x) / (p1.sl - p0.sl) });
  return { pts: out, A0, gy, fx, rc, rg, e2e: out[0].sl, stroke: out[0].sl - out[out.length - 1].sl, D0 };
}
let O = null, cx = 'mm', ct = 30, ctimer = null;
const ORB = { name: 'Orbea Wild LT（推估機構）', color: '#c2410c' };
function gg() { return window.__sim ? window.__sim() : null }
const atPct = (r, T, pc) => r.pts[Math.min(r.pts.length - 1, Math.round(pc / 100 * T))];
function cser(key) {
  const g = gg(), out = [], X = (x, T) => cx === 'pct' ? x / T * 100 : x;
  if (g) out.push({ name: g.name + '（模擬）', color: g.color, w: 2.6, T: g.T, pts: g.r.pts.map(p => [X(p.x, g.T), p[key]]) });
  const ref = window.__ref && window.__ref[key]; const gs = window.__S && window.__S().a; const refOk = key !== 'as' || (gs && gs.cr == 36 && gs.sprocket == 21);
  if (ref && refOk) out.push({ name: 'V9 (James) · PPT', color: '#1f5fd6', w: 1.3, dash: '5 4', pts: ref.map((y, i) => [X(i * 10, 150), y]) });
  if (O) out.push({ name: ORB.name, color: ORB.color, w: 2.6, dash: '9 5', T: OG.T, pts: O.pts.map(p => [X(p.x, OG.T), p[key]]) });
  return out;
}
const CC = {};
function cchart(id, key, dp) {
  const s = $(id), W = s.clientWidth, H = s.clientHeight; if (!W) return;
  const ser = cser(key), ml = 46, mr = 12, mt = 22, mb = 30, pw = W - ml - mr, ph = H - mt - mb, xmax = cx === 'pct' ? 100 : 170;
  let ys = ser.flatMap(q => q.pts.map(p => p[1])).filter(isFinite), lo = Math.min(...ys), hi = Math.max(...ys), pad = (hi - lo) * .08 || 2; lo -= pad; hi += pad;
  const sx = x => ml + x / xmax * pw, sy = y => mt + (hi - y) / (hi - lo) * ph;
  const st = Math.pow(10, Math.floor(Math.log10((hi - lo) / 6))), ystep = [1, 2, 2.5, 5, 10].find(k => (hi - lo) / (st * k) <= (W < 520 ? 5 : 8)) * st;
  let g = '';
  for (let y = Math.ceil(lo / ystep) * ystep; y <= hi; y += ystep) g += `<line x1="${ml}" x2="${W - mr}" y1="${sy(y)}" y2="${sy(y)}" stroke="var(--rule)"/><text x="${ml - 6}" y="${sy(y) + 4}" text-anchor="end" font-size="11" fill="var(--mut)">${+y.toFixed(3)}</text>`;
  const xs = cx === 'pct' ? 20 : (W < 520 ? 50 : 25);
  for (let x = 0; x <= xmax; x += xs) g += `<line x1="${sx(x)}" x2="${sx(x)}" y1="${mt}" y2="${H - mb}" stroke="var(--rule)"/><text x="${sx(x)}" y="${H - mb + 16}" text-anchor="middle" font-size="11" fill="var(--mut)">${x}</text>`;
  g += `<text x="${W - mr}" y="${H - 2}" text-anchor="end" font-size="11" fill="var(--mut)">${cx === 'pct' ? 'travel [%]' : 'wheel travel [mm]'}</text>`;
  ser.slice().reverse().forEach(q => g += `<polyline fill="none" stroke="${q.color}" stroke-width="${q.w}" ${q.dash ? `stroke-dasharray="${q.dash}"` : ''} points="${q.pts.filter(p => isFinite(p[1])).map(p => sx(p[0]).toFixed(1) + ',' + sy(p[1]).toFixed(1)).join(' ')}"/>`);
  g += `<g id="${id}d"></g>`;
  s.innerHTML = g; CC[id] = { sx, sy, mt, H, mb, W, ser, dp }; cmark(id);
  s.onpointermove = e => {
    const b = s.getBoundingClientRect(), x = Math.max(0, Math.min(xmax, (e.clientX - b.left - ml) / pw * xmax));
    let tip = s.parentNode.querySelector('.tip'); if (!tip) { tip = document.createElement('div'); tip.className = 'tip'; s.parentNode.appendChild(tip) }
    tip.innerHTML = `<b>${x.toFixed(0)} ${cx === 'pct' ? '%' : 'mm'}</b><br>` + ser.map(q => { const p = q.pts.reduce((a, p) => Math.abs(p[0] - x) < Math.abs(a[0] - x) ? p : a, q.pts[0]); return Math.abs(p[0] - x) > (cx === 'pct' ? 8 : 12) ? '' : `<span style="color:${q.color}">■</span> ${q.name}: ${p[1].toFixed(dp)}` }).filter(Boolean).join('<br>');
    tip.style.display = 'block'; const tl = e.clientX - b.left + 14; tip.style.left = (tl + tip.offsetWidth > W ? tl - tip.offsetWidth - 28 : tl) + 'px'; tip.style.top = Math.max(0, e.clientY - b.top - 20) + 'px';
  };
  s.onpointerleave = () => { const t = s.parentNode.querySelector('.tip'); if (t) t.style.display = 'none' };
}
function cmark(id) {
  const c = CC[id], d = $(id + 'd'); if (!c || !d) return; let g = '';
  c.ser.filter(q => q.T).forEach((q, k) => {
    const xv = cx === 'pct' ? ct : ct / 100 * q.T, x = c.sx(xv), p = q.pts[Math.min(q.pts.length - 1, Math.round(ct / 100 * q.T))]; if (!p) return;
    const y = c.sy(p[1]), right = x < c.W - 90;
    if (cx === 'mm' || k === 0) g += `<line x1="${x}" x2="${x}" y1="${c.mt}" y2="${c.H - c.mb}" stroke="${cx === 'pct' ? 'var(--ink)' : q.color}" stroke-width="1.5"/>`;
    g += `<circle cx="${x}" cy="${y}" r="5" fill="${q.color}" stroke="var(--bg)" stroke-width="1.5"/><text x="${right ? x + 9 : x - 9}" y="${y - 7}" text-anchor="${right ? 'start' : 'end'}" font-size="12" font-weight="700" fill="${q.color}" stroke="var(--bg)" stroke-width="3.5" paint-order="stroke">${p[1].toFixed(c.dp)}</text>`;
  });
  const lx = Math.min(Math.max(c.sx(cx === 'pct' ? ct : ct * 1.5) - 26, 0), c.W - 52);
  g += `<rect x="${lx}" y="${c.mt - 20}" width="52" height="18" rx="9" fill="var(--ink)"/><text x="${lx + 26}" y="${c.mt - 7}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--bg)">${ct}%</text>`;
  d.innerHTML = g;
}
// ---- Orbea drawing ----
function drawOrb() {
  const s = $('ok'), W = s.clientWidth, H = s.clientHeight; if (!W || !O) return;
  const S = window.__S(), p = atPct(O, OG.T, ct), p0 = O.pts[0], full = S.view === 'full';
  const rr = d => d * Math.PI / 180, dn = [Math.cos(rr(OG.hta)), -Math.sin(rr(OG.hta))], nf = [Math.sin(rr(OG.hta)), Math.cos(rr(OG.hta))];
  const HT0 = [OG.reach, OG.stack], HT1 = add(HT0, mul(dn, OG.ht)), FA = [O.A0[0] + OG.wb, O.gy + OG.rwf], BB = [0, 0];
  const sd = [-Math.cos(rr(74.5)), Math.sin(rr(74.5))], STt = mul(sd, 430), SAD = add(mul(sd, 430), mul(sd, (700 - 430 * sd[1]) / sd[1]));
  const x0 = full ? O.A0[0] - OG.rw - 40 : O.A0[0] - 70, x1 = full ? FA[0] + OG.rwf + 40 : 260, y0 = full ? O.gy - 30 : -110, y1 = full ? Math.max(OG.stack + 90, SAD[1] + 40, O.A0[1] + OG.T + OG.rw + 10) : 400;
  const k = Math.min(W / (x1 - x0), H / (y1 - y0)), ox = (W - (x1 - x0) * k) / 2, oy = (H - (y1 - y0) * k) / 2;
  const X = q => (ox + (q[0] - x0) * k).toFixed(1), Y = q => (oy + (y1 - q[1]) * k).toFixed(1), pt = q => X(q) + ',' + Y(q);
  const ln = (a, b, c, w = 2, ex = '') => `<line x1="${X(a)}" y1="${Y(a)}" x2="${X(b)}" y2="${Y(b)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${ex}/>`;
  const tube = (a, b, mm, c = 'var(--frame)') => ln(a, b, c, Math.max(2, mm * k));
  const piv = (q, c = 'var(--bg)') => `<circle cx="${X(q)}" cy="${Y(q)}" r="4.5" fill="${c}" stroke="var(--ink)" stroke-width="1.5"/>`;
  const lab = (q, t, dx = 8, dy = -8) => `<text x="${+X(q) + dx}" y="${+Y(q) + dy}" font-size="11" font-weight="600" fill="var(--ink)" stroke="var(--bg)" stroke-width="3" paint-order="stroke">${t}</text>`;
  const tire = (c, r) => `<circle cx="${X(c)}" cy="${Y(c)}" r="${(r - 28) * k}" fill="none" stroke="var(--tire)" stroke-width="${Math.max(2, 56 * k)}"/><circle cx="${X(c)}" cy="${Y(c)}" r="${(r - 62) * k}" fill="none" stroke="var(--mut)" stroke-width="${Math.max(1, 12 * k)}" opacity=".5"/>`;
  const col = ORB.color, P = OP.P, Q = OP.Q, E = OP.E;
  let g = `<line x1="0" x2="${W}" y1="${Y([0, O.gy])}" y2="${Y([0, O.gy])}" stroke="var(--mut)" stroke-dasharray="4 4"/>`;
  g += tire(FA, OG.rwf) + tire(p.A, OG.rw);
  g += `<g opacity=".28">${ln(P, p0.A, col, 2)}${ln(p0.A, p0.R, col, 2)}<polygon points="${[Q, p0.R, p0.D].map(pt).join(' ')}" fill="none" stroke="${col}" stroke-width="1.5"/></g>`;
  if ($('cpath').checked) g += `<polyline fill="none" stroke="${col}" stroke-width="1.5" points="${O.pts.map(q => pt(q.A)).join(' ')}"/>`;
  g += `<circle cx="${X(p.A)}" cy="${Y(p.A)}" r="${O.rg * k}" fill="none" stroke="var(--mut)"/>` + ln(p.T1, p.T2, 'var(--mut)', 1.2);
  // frame
  const along = (P0, d, t) => add(P0, mul(d, t));
  g += tube(along(HT1, dn, 40), along(along(HT1, dn, 40), nf, 44), 30, 'var(--fork)') + tube(along(along(HT1, dn, 40), nf, 44), FA, 34, 'var(--fork)');
  g += tube(along(HT0, dn, -35), HT0, 32, 'var(--mut)') + tube(STt, SAD, 31, 'var(--mut)') + ln([SAD[0] - 120, SAD[1] + 12], [SAD[0] + 140, SAD[1] + 12], 'var(--ink)', Math.max(3, 22 * k));
  const motor = [[-60, -40], [40, -70], [130, -35], [150, 40], [90, 105], [0, 110], [-55, 60]];
  g += `<polygon points="${motor.map(pt).join(' ')}" fill="var(--frame)" stroke="var(--frame)" stroke-width="${Math.max(2, 20 * k)}" stroke-linejoin="round"/>`;
  g += tube(along(HT1, dn, -15), [110, 60], 80) + tube(along(HT0, dn, 30), along([0, 40], sd, 330), 44) + tube([0, 40], STt, 42) + tube(HT0, HT1, 58) + tube(along([0, 40], sd, 215), Q, 30) + tube(E, [E[0] - 10, E[1] - 45], 30);
  g += `<circle cx="${X(BB)}" cy="${Y(BB)}" r="${O.rc * k}" fill="none" stroke="var(--bg)" stroke-width="1.5" opacity=".7"/>`;
  if ($('cshowL').checked && p.IC) {
    const hit = q => [O.fx, p.cp[1] + (q[1] - p.cp[1]) / (q[0] - p.cp[0]) * (O.fx - p.cp[0])];
    g += ln(P, p.IC, '#c9a400', 1, 'stroke-dasharray="3 3"') + ln(p.R, p.IC, '#c9a400', 1, 'stroke-dasharray="3 3"') + ln(p.cp, hit(p.IC), '#c9a400', 1.2, 'stroke-dasharray="7 4"');
    if (p.P) g += ln(p.cp, hit(p.P), '#e0475a', 1.2, 'stroke-dasharray="7 4"');
    g += `<circle cx="${X(p.IC)}" cy="${Y(p.IC)}" r="6" fill="#ffd84a" stroke="var(--ink)"/>` + lab(p.IC, 'IC');
  }
  // moving parts: chainstay (single pivot), seatstay, rocker, shock
  g += ln(P, p.A, col, 6) + ln(p.A, p.R, col, 4);
  g += `<polygon points="${[Q, p.R, p.D].map(pt).join(' ')}" fill="${col}" fill-opacity=".3" stroke="${col}" stroke-width="3" stroke-linejoin="round"/>`;
  g += ln(E, p.D, '#e8901a', 3.5) + ln(E, add(E, mul(sub(p.D, E), .55)), '#e8901a', 10);
  g += [P, Q, p.R, p.D, E].map(q => piv(q)).join('') + piv(p.A, col);
  g += lab(P, '主樞紐', 8, 16) + lab(Q, 'Rocker', 9, 4) + lab(p.R, 'SS', -22, -8) + lab(p.A, '後軸（同軸 pivot）', 8, -12) + lab(BB, 'BB', 8, 16) + (full ? lab(FA, '前軸', 8, -10) : '');
  s.innerHTML = g;
}
function drawBoth() {
  const g = gg(); if (g && window.__drawGG) window.__drawGG('gk', Math.round(ct / 100 * g.T), window.__S().view);
  drawOrb();
  const ro = $('cro'); if (!g || !O) return;
  const pg = g.r.pts[Math.min(g.r.pts.length - 1, Math.round(ct / 100 * g.T))], po = atPct(O, OG.T, ct);
  const rows = [['後輪行程', `${pg.x} mm`, `${po.x} mm`], ['Leverage ratio', pg.lr.toFixed(3), po.lr.toFixed(3)], ['Anti-squat', pg.as.toFixed(1) + '%', po.as.toFixed(1) + '%'], ['Anti-rise', pg.ar.toFixed(1) + '%', po.ar.toFixed(1) + '%'],
    ['避震器已壓縮', `${(g.r.e2e - pg.sl).toFixed(1)} / ${g.r.stroke.toFixed(1)}`, `${(O.e2e - po.sl).toFixed(1)} / ${O.stroke.toFixed(1)}`], ['Chain growth', pg.growth.toFixed(1) + ' mm', po.growth.toFixed(1) + ' mm'], ['後軸 X 位移', pg.path.toFixed(1) + ' mm', po.path.toFixed(1) + ' mm']];
  ro.innerHTML = `<thead><tr><th>${ct}% 行程</th><th style="color:${g.color}">${g.name}</th><th style="color:${ORB.color}">Orbea Wild LT</th></tr></thead><tbody>` + rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('') + '</tbody>';
  $('ctv').textContent = ct + '%';
  ['k1', 'k2', 'k3'].forEach(cmark);
}
function render() {
  if ($('view-compare').hidden) return;
  const g = gg(), S = window.__S && window.__S(); if (S) O = simOrb({ cr: S.a.cr, sprocket: S.a.sprocket, hcg: S.a.hcg });
  $('cver').textContent = g ? g.name : '—';
  document.querySelectorAll('[data-cx]').forEach(b => b.setAttribute('aria-pressed', b.dataset.cx === cx));
  document.querySelectorAll('[data-cview]').forEach(b => b.setAttribute('aria-pressed', b.dataset.cview === S.view));
  $('cleg').innerHTML = cser('lr').map(q => `<span><i style="border-color:${q.color};${q.dash ? 'border-top-style:dashed' : ''}"></i>${q.name}</span>`).join('');
  cchart('k1', 'lr', 3); cchart('k2', 'as', 1); cchart('k3', 'ar', 1); drawBoth();
  if (!g) return;
  const P = g.r.pts, p0 = P[0], pe = P[P.length - 1], ps = P[Math.min(P.length - 1, g.sag)] || p0;
  const o0 = O.pts[0], oe = O.pts[O.pts.length - 1], os = O.pts[Math.max(0, O.pts.findIndex(q => O.e2e - q.sl >= O.stroke * S.a.sag / 100))];
  const gProg = (p0.lr - pe.lr) / p0.lr * 100, oProg = (o0.lr - oe.lr) / o0.lr * 100;
  $('ckpi').innerHTML = [['LR 漸進率', `${gProg.toFixed(0)}% / ${oProg.toFixed(0)}%`, 'GG / Orbea', true], ['LR 起點 → 終點', `${p0.lr.toFixed(2)}→${pe.lr.toFixed(2)}`, `Orbea ${o0.lr.toFixed(2)}→${oe.lr.toFixed(2)}`], ['Anti-squat @sag', `${ps.as.toFixed(0)}% / ${os.as.toFixed(0)}%`, `兩者皆以 ${g.gear}、重心 ${S.a.hcg} mm 計算`], ['Anti-rise @sag', `${ps.ar.toFixed(0)}% / ${os.ar.toFixed(0)}%`, 'GG / Orbea']]
    .map(([k, v, s, h]) => `<div class="${h ? 'hl' : ''}"><span>${k}</span><b>${v}</b><span>${s}</span></div>`).join('');
  $('cread').innerHTML = `<p><b>避震手感：</b>兩者起點 LR 都約 3.2，Orbea 終點低到 ${oe.lr.toFixed(2)}，漸進率約 ${oProg.toFixed(0)}%，比 GG 的 ${gProg.toFixed(0)}% 高，深行程支撐更強、也更適合搭配 coil。GG 後段 LR 趨平（${pe.lr.toFixed(2)}），靠 185×55 air shock 的氣室補漸進。</p>
<p><b>踩踏：</b>Orbea 是單樞紐，anti-squat 由主樞紐高度決定，從約 ${o0.as.toFixed(0)}% 一路下降到 ${oe.as.toFixed(0)}%，越壓越低。GG 的 Maestro 在 sag 附近最低（約 ${ps.as.toFixed(0)}%），之後回升到 ${pe.as.toFixed(0)}%。</p>
<p><b>煞車：</b>Orbea 的煞車裝在同軸 pivot 的 seatstay 上，anti-rise 由 seatstay 與 rocker 的瞬心決定，約 ${os.ar.toFixed(0)}% 且平坦；GG 約 ${ps.ar.toFixed(0)}%。</p>
<p class="mut"><b>定位差異：</b>Wild LT 是 170/170 mm 的 enduro，GGTA_MY27 是 160/150 mm 的 trail／all-mountain，用「行程 %」比較形狀會比較公平。</p>`;
  const G = window.__geo();
  const rows = [['電機', 'SyncDrive Pro 4，120Nm，850W 峰值', 'DJI Avinox M2S，130Nm（Boost 150Nm），1300W 峰值'], ['電池', 'EnergyPak 840Wh', 'Avinox 800 / 600Wh'], ['懸吊型式', 'Maestro 雙短連桿', '連桿驅動單樞紐＋同軸後軸 pivot（Concentric Boost）'],
    ['行程 前 / 後', '160 / 150 mm', '170（可 180）/ 170 mm'], ['避震器', 'Fox Float X 185×55', `205×65（模型 ${O.e2e.toFixed(1)}×${O.stroke.toFixed(1)}）`], ['輪徑', '29″ / 27.5″', '29″ / 29″ 或 MX（換 rocker link）'],
    ['Reach（M）', `${G.reach} mm`, '455 mm'], ['Stack（M）', `${G.stack} mm`, '637 mm'], ['頭管角', `${G.hta}°`, '63.3°（角度頭碗可調 63.9°）'], ['座管角', `${G.sta}°`, '77.5°'], ['Chainstay', '443 mm', '448 mm'], ['軸距（M）', `${G.wb} mm`, '1257 mm'],
    ['LR 起點 → 終點', `${p0.lr.toFixed(2)} → ${pe.lr.toFixed(2)}`, `${o0.lr.toFixed(2)} → ${oe.lr.toFixed(2)}（公開：約 3.2 → 2.2）`], ['漸進率', `${gProg.toFixed(0)}%`, `${oProg.toFixed(0)}%（公開：約 31%）`], ['Anti-squat', `${p0.as.toFixed(0)}% → 最低 ${Math.min(...P.map(p => p.as)).toFixed(0)}% → ${pe.as.toFixed(0)}%（${g.gear}）`, `${o0.as.toFixed(0)}% → ${oe.as.toFixed(0)}%（公開：約 110% → 略低於 50%）`], ['Anti-rise', `${Math.min(...P.map(p => p.ar)).toFixed(0)}–${Math.max(...P.map(p => p.ar)).toFixed(0)}%`, `${Math.min(...O.pts.map(p => p.ar)).toFixed(0)}–${Math.max(...O.pts.map(p => p.ar)).toFixed(0)}%（公開：約 60%，平坦）`]];
  $('cspec').innerHTML = rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('');
}
document.querySelectorAll('[data-cx]').forEach(b => b.addEventListener('click', () => { cx = b.dataset.cx; render(); }));
document.querySelectorAll('[data-cview]').forEach(b => b.addEventListener('click', () => { window.__S().view = b.dataset.cview; render(); }));
$('ct').addEventListener('input', e => { ct = +e.target.value; drawBoth(); });
['cshowL', 'cpath'].forEach(i => $(i).addEventListener('change', drawBoth));
$('ctosag').addEventListener('click', () => { ct = 30; $('ct').value = 30; drawBoth(); });
$('cplay').addEventListener('click', () => {
  if (ctimer) { clearInterval(ctimer); ctimer = null; $('cplay').textContent = '▶ 播放'; return }
  $('cplay').textContent = '❚❚ 暫停'; let dir = 1;
  ctimer = setInterval(() => { ct += dir; if (ct >= 100) { ct = 100; dir = -1 } if (ct <= 0) { ct = 0; dir = 1 } $('ct').value = ct; drawBoth(); }, 40);
});
function route() {
  const t = { '#demo11': 'demo11', '#pro': 'pro', '#library': 'library', '#compare': 'compare', '#guide': 'guide', '#reverse': 'reverse' }[location.hash] || 'sim';
  ['sim', 'demo11', 'pro', 'library', 'compare', 'guide', 'reverse'].forEach(v => $('view-' + v).hidden = t !== v);
  document.querySelectorAll('[data-tab]').forEach(a => a.dataset.tab === t ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (t === 'demo11') { const fr = $('demo11-frame'); if (fr && !fr.getAttribute('src')) fr.setAttribute('src', fr.dataset.src); }
  else if (t === 'pro') requestAnimationFrame(() => window.__proRender && window.__proRender()); else if (t === 'library') requestAnimationFrame(() => window.__libRender && window.__libRender()); else if (t === 'compare') requestAnimationFrame(render); else if (t === 'guide') requestAnimationFrame(() => window.__wizRender && window.__wizRender()); else if (t === 'reverse') requestAnimationFrame(() => window.__revRender && window.__revRender()); else window.dispatchEvent(new Event('resize'));
}
window.addEventListener('hashchange', route);
const ro2 = new ResizeObserver(() => render()); ['k1', 'k2', 'k3', 'gk', 'ok'].forEach(i => ro2.observe($(i)));
window.__cmpRender = render;
route();
}
