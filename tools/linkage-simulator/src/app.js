{
const $ = id => document.getElementById(id);
const DEF_V = [
  { name: 'V9', color: '#7b8794', show: true, stx: -13, sty: 209, lfx: 36, lfy: 80, ll: 105, csss: 180, ang: 111, tlf: 80, tlr: 94 },
  { name: 'V9 (James)', color: '#1f5fd6', show: true, stx: -14, sty: 209.8, lfx: 35.6, lfy: 80.2, ll: 105.05, csss: 180, ang: 111.59, tlf: 80.84, tlr: 93.93 },
  { name: 'V9-2 (Fedde)', color: '#8a2b0e', show: true, stx: -14, sty: 209, lfx: 35.6, lfy: 80.2, ll: 105, csss: 180, ang: 112, tlf: 81, tlr: 94 }];
const DEF_A = { ax: -455.3, ay: 13.5, e2e: 186.5, travel: 150, rw: 357, rwf: 380, wb: 1237, hcg: 1148, cr: 36, sprocket: 21, sag: 30, seConc: true, sex: 35.6, sey: 80.2 };
const AF = [['ax', '後軸 X（top-out）', 'mm'], ['ay', '後軸 Y（top-out）', 'mm'], ['e2e', '避震器全長 eye-to-eye', 'mm'], ['travel', '後輪行程', 'mm'],
  ['rw', '後輪半徑（27.5″）', 'mm'], ['rwf', '前輪半徑（29″）', 'mm'], ['wb', '軸距（隨幾何預設）', 'mm'], ['hcg', '重心高（離地）', 'mm'], ['cr', '大盤齒數', 'T'], ['sprocket', '飛輪齒數', 'T'],
  ['sag', 'Sag（避震器行程 %）', '%'], ['sex', '避震器下眼 X', 'mm'], ['sey', '避震器下眼 Y', 'mm']];
const VF = [['stx', 'ST x'], ['sty', 'ST y'], ['lfx', 'LL_F x'], ['lfy', 'LL_F y'], ['ll', 'Low Link'], ['csss', 'CS–SS'], ['ang', 'TL 角°'], ['tlf', 'TL_F'], ['tlr', 'TL_R']];
const X16 = [...Array(16)].map((_, i) => i * 10);
const REF = [
  { name: 'V9 (James) · PPT', color: '#1f5fd6', lr: [3.213,3.105,3.01,2.93,2.86,2.795,2.74,2.69,2.645,2.61,2.578,2.55,2.53,2.51,2.497,2.487], as: [89.9,85.6,82,79.4,77.5,76.7,76.8,78.2,79.9,82.2,85,88.2,91.8,95.6,99.6,103.8], ar: [70.3,69.4,68.8,68.3,68.05,67.95,68,68.2,68.5,68.9,69.4,69.9,70.4,70.9,71.4,71.85] },
  { name: 'V9-2 (Fedde) · PPT', color: '#8a2b0e', lr: [3.147,3.045,2.955,2.875,2.805,2.745,2.69,2.64,2.6,2.565,2.535,2.51,2.49,2.473,2.46,2.45], as: [90.4,86,82.4,79.8,77.9,77,77,78.4,80.1,82.4,85.2,88.4,91.9,95.7,99.6,103.8], ar: [70.1,69.2,68.6,68.2,67.9,67.8,67.8,68,68.4,68.8,69.3,69.8,70.3,70.8,71.3,71.8] },
  { name: 'GGTX_EL (FINAL) · PPT', color: '#d62f9e', lr: [3.155,3.05,2.965,2.89,2.82,2.76,2.705,2.66,2.62,2.585,2.555,2.53,2.51,2.495,2.485,2.482], as: [94.3,88.8,84.3,81.2,79.3,78.2,78,78.6,80.1,82.4,85.2,88.4,91.9,95.6,99.4,103.3], ar: [68.5,67.6,67,66.6,66.4,66.35,66.4,66.6,66.9,67.3,67.8,68.4,69,69.6,70.2,70.8] }];
const KEY = 'mtbLinkSim.v2';
// GGTA_MY27 (120Nm SyncDrive Pro 4) — （來源已匿名）, index 0/1/2 = Low/Mid/High flip-chip
const GEO = { S: { reach: [422, 425, 428], stack: [634, 631, 629], wb: [1200, 1199, 1197], tt: [568, 567, 566], ht: 110, st: 400 },
  M: { reach: [457, 460, 463], stack: [643, 640, 638], wb: [1239, 1237, 1236], tt: [605, 604, 603], ht: 120, st: 425 },
  L: { reach: [477, 480, 484], stack: [652, 649, 647], wb: [1267, 1265, 1264], tt: [630, 629, 628], ht: 130, st: 450 },
  XL: { reach: [504, 510, 513], stack: [661, 659, 658], wb: [1300, 1299, 1298], tt: [662, 661, 660], ht: 140, st: 475 } };
const FC = ['Low', 'Mid', 'High'], HTA = [64.1, 64.5, 64.9], STA = [76.6, 77.0, 77.4], DROP = [17, 12, 7], CSL = 443;
const geo = () => { const G = GEO[S.g.size], i = S.g.fc; return { reach: G.reach[i], stack: G.stack[i], wb: G.wb[i], tt: G.tt[i], ht: G.ht, st: G.st, hta: HTA[i], sta: STA[i], drop: DROP[i] } };
let S;
try { S = JSON.parse(localStorage.getItem(KEY)) } catch (e) { }
if (S && S.showSag === undefined) S.showSag = true;
if (S && S.showF === undefined) { S.showF = false; S.Wn = 1000; }
if (!S || !S.v || !S.a || !S.g) S = { v: structuredClone(DEF_V), a: { ...DEF_A }, act: 1, g: { size: 'M', fc: 1 }, view: 'full', showSag: true, showF: false, Wn: 1000 };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)) } catch (e) { } };
let R = [], tx = 0;
const num = s => parseFloat(String(s).replace(',', '.'));
const f = (x, d = 1) => isFinite(x) ? x.toFixed(d) : '—';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function compute() { const a = { ...S.a, fx: S.a.ax + S.a.wb }; R = S.v.map(v => K.simulate(v, a)); }
function atX(r, x) { if (!r || r.err) return null; const p = r.pts; return p[Math.min(p.length - 1, Math.round(x / S.a.travel * (p.length - 1)))] }
function sagX(r) { if (!r || r.err) return NaN; const target = r.e2e - r.stroke * S.a.sag / 100; const p = r.pts.find(q => q.sl <= target); return p ? p.x : NaN }

function renderSelect() {
  $('act').innerHTML = S.v.map((v, i) => `<option value="${i}" ${i == S.act ? 'selected' : ''}>${esc(v.name)}</option>`).join('');
}
function renderForce() {
  const el = $('fpanel'); if (!S.showF) { el.innerHTML = ''; return }
  const r = R[S.act], p = atX(r, tx); if (!p) return; const F = forces(r, p, S.Wn), N = x => Math.abs(x).toFixed(0);
  el.innerHTML = `<table><tbody>${[['避震器軸向力', N(F.s) + ' N', F.s >= 0 ? '壓縮' : '拉伸'], ['下連桿軸向力', N(F.t) + ' N', F.t >= 0 ? '壓縮' : '拉伸'], ['上連桿後 pivot（SS）合力', N(Math.hypot(...F.fR)) + ' N', ''], ['ST pivot 反力', N(Math.hypot(...F.gST)) + ' N', ''], ['檢核：輪荷 × LR', N(S.Wn * p.lr) + ' N', '≈ 避震器力']].map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table>`;
}
function renderSlab() { renderForce();
  const r = R[S.act], p = atX(r, tx);
  $('tv').textContent = tx + ' mm';
  $('warn').textContent = r.err ? '⚠ ' + r.err : (r.lock ? `⚠ 連桿在 ${f(r.maxT, 0)} mm 行程處卡死／無解` : '');
  if (!p) { $('slab').innerHTML = '<div>無法計算</div>'; return }
  const used = r.e2e - p.sl;
  $('slab').innerHTML = [['Leverage ratio', f(p.lr, 3)], ['Anti-squat', f(p.as, 1) + '%'], ['Anti-rise', f(p.ar, 1) + '%'], ['避震器已壓縮', f(used, 1) + ' / ' + f(r.stroke, 1)],
    ['Chain growth', f(p.growth, 1) + ' mm'], ['後軸 X 位移', f(p.A[0] - r.A0[0], 1) + ' mm']].map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join('');
}
const jang = (p, q, r) => { const u = [p[0] - q[0], p[1] - q[1]], v = [r[0] - q[0], r[1] - q[1]], t = Math.acos(Math.max(-1, Math.min(1, (u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)))) * 180 / Math.PI; return Math.min(t, 180 - t) };
function renderEval() {
  const r = R[S.act], v = S.v[S.act]; $('evname').textContent = v.name;
  $('evuse').innerHTML = Object.entries(EV.USES).map(([k, u]) => `<option value="${k}" ${(S.evUse || 'etrail') === k ? 'selected' : ''}>${u.name}</option>`).join(''); $('evspr').value = S.evSpr || 'air';
  if (r.err) { $('simeval').innerHTML = ''; return }
  let ta = { ta: 1e9 };
  r.pts.forEach(p => { const a1 = jang(r.LF, p.L, p.R), a2 = jang(p.L, p.R, r.ST); if (a1 < ta.ta) ta = { ta: a1, taAt: p.x, taWhere: '下連桿 CS 處' }; if (a2 < ta.ta) ta = { ta: a2, taAt: p.x, taWhere: '上連桿 SS 處' } });
  const pts = r.pts.map(p => ({ ...p, kick: p.growth / r.rc * 180 / Math.PI }));
  $('simeval').innerHTML = EV.html(EV.evaluate({ pts, T: S.a.travel, e2e: r.e2e, stroke: r.stroke, e2eN: 185, strokeN: 55, sagX: sagX(r), type: 'dual', use: S.evUse || 'etrail', spring: S.evSpr || 'air', gear: `${S.a.cr}/${S.a.sprocket}`, ...ta }));
}
function renderSum() { renderEval();
  $('sagl').textContent = S.a.sag;
  const rows = S.v.map((v, i) => {
    const r = R[i]; if (r.err) return `<tr><td><span class="sw" style="background:${v.color}"></span>${esc(v.name)}</td><td colspan="8" style="text-align:left">${esc(r.err)}</td></tr>`;
    const p0 = r.pts[0], pe = r.pts[r.pts.length - 1], sx = sagX(r), ps = atX(r, sx);
    return `<tr><td><span class="sw" style="background:${v.color}"></span>${esc(v.name)}</td><td>${f(r.stroke, 1)}</td><td>${f(p0.lr, 3)}</td><td>${f(pe.lr, 3)}</td><td>${f((p0.lr - pe.lr) / p0.lr * 100, 1)}%</td><td>${f(sx, 0)}</td><td>${ps ? f(ps.as, 1) + '%' : '—'}</td><td>${ps ? f(ps.ar, 1) + '%' : '—'}</td><td>${f(pe.growth, 1)}</td></tr>`
  });
  $('sum').innerHTML = `<thead><tr><th>版本</th><th>避震器行程</th><th>LR 起點</th><th>LR 終點</th><th>漸進率</th><th>Sag 行程</th><th>AS @sag</th><th>AR @sag</th><th>Chain growth 總量</th></tr></thead><tbody>${rows.join('')}</tbody>`;
}
function series(key) {
  const out = [];
  S.v.forEach((v, i) => { const r = R[i]; if (v.show && !r.err) out.push({ name: v.name, color: v.color, w: i == S.act ? 2.6 : 1.6, pts: r.pts.map(p => [p.x, p[key]]).filter(p => isFinite(p[1])) }) });
  if ($('showRef').checked && REF[0][key] && !(key === 'as' && (S.a.cr != 36 || S.a.sprocket != 21))) REF.forEach(rf => out.push({ name: rf.name, color: rf.color, dash: '5 4', w: 1.3, pts: X16.map((x, i) => [x, rf[key][i]]) }));
  return out;
}
const CH = [['c1', 'lr', 3], ['c2', 'as', 1], ['c3', 'ar', 1], ['c4', 'growth', 1], ['c5', 'path', 1]];
function nice(lo, hi, n) { const st = Math.pow(10, Math.floor(Math.log10((hi - lo) / n))), m = [1, 2, 2.5, 5, 10].find(k => (hi - lo) / (st * k) <= n) * st; return m }
function chart(id, key, dp) {
  const s = $(id), W = s.clientWidth, H = s.clientHeight; if (!W) return;
  const ser = series(key), ml = 46, mr = 12, mt = 22, mb = 30, pw = W - ml - mr, ph = H - mt - mb;
  let ys = ser.flatMap(q => q.pts.map(p => p[1])); if (!ys.length) { s.innerHTML = ''; return }
  let lo = Math.min(...ys), hi = Math.max(...ys), pad = (hi - lo) * 0.08 || 1; lo -= pad; hi += pad;
  const T = S.a.travel, sx = x => ml + x / T * pw, sy = y => mt + (hi - y) / (hi - lo) * ph;
  const ystep = nice(lo, hi, W < 520 ? 5 : 8), xstep = W < 520 ? 50 : 25;
  let g = '';
  for (let y = Math.ceil(lo / ystep) * ystep; y <= hi; y += ystep) g += `<line x1="${ml}" x2="${W - mr}" y1="${sy(y)}" y2="${sy(y)}" stroke="var(--rule)"/><text x="${ml - 6}" y="${sy(y) + 4}" text-anchor="end" font-size="11" fill="var(--mut)">${+y.toFixed(3)}</text>`;
  for (let x = 0; x <= T + 0.1; x += xstep) g += `<line x1="${sx(x)}" x2="${sx(x)}" y1="${mt}" y2="${H - mb}" stroke="var(--rule)"/><text x="${sx(x)}" y="${H - mb + 16}" text-anchor="middle" font-size="11" fill="var(--mut)">${x}</text>`;
  g += `<text x="${W - mr}" y="${H - 2}" text-anchor="end" font-size="11" fill="var(--mut)">wheel travel [mm]</text>`;
  const sg = sagX(R[S.act]); if (S.showSag && isFinite(sg)) g += `<rect x="${sx(0)}" y="${mt}" width="${sx(sg) - sx(0)}" height="${ph}" fill="#e8901a" opacity=".07"/><line x1="${sx(sg)}" x2="${sx(sg)}" y1="${mt}" y2="${H - mb}" stroke="#e8901a" stroke-width="1.5" stroke-dasharray="6 4"/><text x="${sx(sg) - 4}" y="${H - mb - 6}" text-anchor="end" font-size="11" font-weight="600" fill="#c46f00" stroke="var(--bg)" stroke-width="3" paint-order="stroke">Sag ${S.a.sag}% · ${sg} mm</text>`;
  ser.slice().reverse().forEach(q => g += `<polyline fill="none" stroke="${q.color}" stroke-width="${q.w}" ${q.dash ? `stroke-dasharray="${q.dash}"` : ''} points="${q.pts.map(p => sx(p[0]).toFixed(1) + ',' + sy(p[1]).toFixed(1)).join(' ')}"/>`);
  g += `<g id="${id}d"></g>`;
  s.innerHTML = g; SC[id] = { sx, sy, mt, H, mb, W, ser, dp, lo, hi }; moveMarker(id);
  s.onpointermove = e => {
    const b = s.getBoundingClientRect(), x = Math.max(0, Math.min(T, (e.clientX - b.left - ml) / pw * T));
    let tip = s.parentNode.querySelector('.tip'); if (!tip) { tip = document.createElement('div'); tip.className = 'tip'; s.parentNode.appendChild(tip) }
    tip.innerHTML = `<b>${x.toFixed(0)} mm</b><br>` + ser.map(q => { let best = q.pts.reduce((a, p) => Math.abs(p[0] - x) < Math.abs(a[0] - x) ? p : a, q.pts[0]); if (q.dash && Math.abs(best[0] - x) > 5) { const i = Math.min(14, Math.floor(x / 10)), p0 = q.pts[i], p1 = q.pts[i + 1]; best = [x, p0[1] + (p1[1] - p0[1]) * (x - p0[0]) / 10] } return `<span style="color:${q.color}">■</span> ${esc(q.name)}: ${best[1].toFixed(dp)}` }).join('<br>');
    tip.style.display = 'block'; const tl = e.clientX - b.left + 14; tip.style.left = (tl + tip.offsetWidth > W ? tl - tip.offsetWidth - 28 : tl) + 'px'; tip.style.top = Math.max(0, e.clientY - b.top - 20) + 'px';
  };
  s.onpointerleave = () => { const t = s.parentNode.querySelector('.tip'); if (t) t.style.display = 'none' };
}
function renderCharts() {
  $('gearl').textContent = `(${S.a.cr}/${S.a.sprocket})` + ($('showRef').checked && (S.a.cr != 36 || S.a.sprocket != 21) ? ' · PPT 參考曲線僅適用 36/21，已隱藏' : '');
  $('leg').innerHTML = S.v.filter(v => v.show).map(v => `<span><i style="border-color:${v.color}"></i>${esc(v.name)}（模擬）</span>`).join('') + ($('showRef').checked ? REF.map(r => `<span><i style="border-color:${r.color};border-top-style:dashed"></i>${esc(r.name)}</span>`).join('') : '');
  CH.forEach(c => chart(...c));
}
const SC = {};
function moveMarker(id) {
  const c = SC[id], d = $(id + 'd'); if (!c || !d) return;
  const x = c.sx(tx), act = S.v[S.act] ? S.v[S.act].name : '';
  let g = `<line x1="${x}" x2="${x}" y1="${c.mt}" y2="${c.H - c.mb}" stroke="var(--ink)" stroke-width="1.5"/>`;
  const lw = 52, lx = Math.min(Math.max(x - lw / 2, 0), c.W - lw);
  c.ser.filter(q => !q.dash).forEach(q => {
    const p = q.pts.find(p => p[0] >= tx) || q.pts[q.pts.length - 1]; if (!p) return;
    const y = c.sy(p[1]);
    g += `<circle cx="${x}" cy="${y}" r="${q.name === act ? 5 : 3.5}" fill="${q.color}" stroke="var(--bg)" stroke-width="1.5"/>`;
    if (q.name === act) { const right = x < c.W - 90; g += `<text x="${right ? x + 9 : x - 9}" y="${y - 7}" text-anchor="${right ? 'start' : 'end'}" font-size="12" font-weight="700" fill="${q.color}" stroke="var(--bg)" stroke-width="3.5" paint-order="stroke">${p[1].toFixed(c.dp)}</text>` }
  });
  g += `<rect x="${lx}" y="${c.mt - 1}" width="${lw}" height="18" rx="9" fill="var(--ink)"/><text x="${lx + lw / 2}" y="${c.mt + 12}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--bg)">${tx} mm</text>`;
  d.innerHTML = g;
}
function moveMarkers() { CH.forEach(([id]) => moveMarker(id)) }

const cr2 = (a, b) => a[0] * b[1] - a[1] * b[0], uv = (a, b) => { const d = [a[0] - b[0], a[1] - b[1]], l = Math.hypot(...d); return [d[0] / l, d[1] / l] };
function forces(r, p, Wn) {
  const ST = r.ST, LF = r.LF, W = [0, Wn], u = uv(p.L, LF), v = uv(p.F, r.SE);
  const t = -cr2([p.A[0] - p.R[0], p.A[1] - p.R[1]], W) / cr2([p.L[0] - p.R[0], p.L[1] - p.R[1]], u);
  const fR = [-(W[0] + t * u[0]), -(W[1] + t * u[1])];           // on rear triangle at R
  const s = -cr2([p.R[0] - ST[0], p.R[1] - ST[1]], [-fR[0], -fR[1]]) / cr2([p.F[0] - ST[0], p.F[1] - ST[1]], v);
  const gST = [fR[0] - s * v[0], fR[1] - s * v[1]];               // frame on top link at ST
  return { W, t, u, fR, s, v, gST };
}
function drawLink(sid = 'lk', tt = tx, vw = S.view) {
  const s = $(sid), W = s.clientWidth, H = s.clientHeight, r = R[S.act], v = S.v[S.act]; if (!W) return;
  if (r.err) { s.innerHTML = `<text x="20" y="40" fill="var(--ink)">${esc(r.err)}</text>`; return }
  const a = S.a, p = atX(r, tt), p0 = r.pts[0];
  const G = geo(), rr = d => d * Math.PI / 180, dn = [Math.cos(rr(G.hta)), -Math.sin(rr(G.hta))], nf = [Math.sin(rr(G.hta)), Math.cos(rr(G.hta))];
  const HT0 = [G.reach, G.stack], HT1 = [G.reach + G.ht * dn[0], G.stack + G.ht * dn[1]], FA = [r.A0[0] + a.wb, r.gy + a.rwf];
  const SB = [25, 60], sd0 = [v.stx - SB[0], v.sty - SB[1]], sl0 = Math.hypot(...sd0), sd = [sd0[0] / sl0, sd0[1] / sl0];
  const STt = [SB[0] + sd[0] * (G.st - 50), SB[1] + sd[1] * (G.st - 50)], SAD = [SB[0] + sd[0] * ((700 - SB[1]) / sd[1]), 700];
  const full = vw === 'full';
  const x0 = full ? r.A0[0] - a.rw - 40 : r.A0[0] - 70, x1 = full ? FA[0] + a.rwf + 40 : Math.max(200, v.lfx + 120),
    y0 = full ? r.gy - 30 : Math.min(-110, r.A0[1] - 60), y1 = full ? Math.max(G.stack + 90, SAD[1] + 40, r.A0[1] + a.travel + a.rw + 10) : Math.max(v.sty + 110, r.A0[1] + a.travel + 60);
  const k = Math.min(W / (x1 - x0), H / (y1 - y0)), ox = (W - (x1 - x0) * k) / 2, oy = (H - (y1 - y0) * k) / 2;
  const X = q => (ox + (q[0] - x0) * k).toFixed(1), Y = q => (oy + (y1 - q[1]) * k).toFixed(1), pt = q => X(q) + ',' + Y(q);
  const ln = (a1, b1, st, w = 2, ex = '') => `<line x1="${X(a1)}" y1="${Y(a1)}" x2="${X(b1)}" y2="${Y(b1)}" stroke="${st}" stroke-width="${w}" stroke-linecap="round" ${ex}/>`;
  const piv = (q, c = 'var(--bg)') => `<circle cx="${X(q)}" cy="${Y(q)}" r="4.5" fill="${c}" stroke="var(--ink)" stroke-width="1.5"/>`;
  const lab = (q, t, dx = 8, dy = -8) => `<text x="${+X(q) + dx}" y="${+Y(q) + dy}" font-size="11" font-weight="600" fill="var(--ink)" stroke="var(--bg)" stroke-width="3" paint-order="stroke">${t}</text>`;
  const col = v.color, ST = r.ST, LF = r.LF, BB = [0, 0];
  let g = `<line x1="0" x2="${W}" y1="${Y([0, r.gy])}" y2="${Y([0, r.gy])}" stroke="var(--mut)" stroke-dasharray="4 4"/>`;
  // ghost top-out
  g += `<g opacity=".28">${ln(LF, p0.L, col)}<polygon points="${[p0.L, p0.R, p0.A].map(pt).join(' ')}" fill="none" stroke="${col}" stroke-width="1.5"/><polygon points="${[ST, p0.R, p0.F].map(pt).join(' ')}" fill="none" stroke="${col}" stroke-width="1.5"/></g>`;
  { const sg = sagX(r); if (S.showSag && isFinite(sg)) { const ps = atX(r, sg); g += `<circle cx="${X(ps.A)}" cy="${Y(ps.A)}" r="6" fill="none" stroke="#e8901a" stroke-width="2"/>` + lab(ps.A, 'sag', -30, 18); } }
  if ($('showPath').checked) g += `<polyline fill="none" stroke="${col}" stroke-width="1.5" points="${r.pts.map(q => pt(q.A)).join(' ')}"/>`;
  // wheel, drivetrain
  const tire = (c, rad) => `<circle cx="${X(c)}" cy="${Y(c)}" r="${(rad - 28) * k}" fill="none" stroke="var(--tire)" stroke-width="${Math.max(2, 56 * k)}"/><circle cx="${X(c)}" cy="${Y(c)}" r="${(rad - 62) * k}" fill="none" stroke="var(--mut)" stroke-width="${Math.max(1, 12 * k)}" opacity=".5"/>`;
  g += tire(FA, a.rwf) + `<circle cx="${X(FA)}" cy="${Y(FA)}" r="4" fill="var(--ink)"/>`;
  g += tire(p.A, a.rw) + `<circle cx="${X(p.A)}" cy="${Y(p.A)}" r="0" fill="none"/><circle cx="${X(p.A)}" cy="${Y(p.A)}" r="${r.rg * k}" fill="none" stroke="var(--mut)"/><circle cx="${X(BB)}" cy="${Y(BB)}" r="${r.rc * k}" fill="none" stroke="var(--mut)"/>`;
  g += ln(p.T1, p.T2, 'var(--mut)', 1.2);
  // frame (fixed, stylised outline from GGMY27 geometry)
  const tube = (p1, p2, wmm, c = 'var(--frame)') => ln(p1, p2, c, Math.max(2, wmm * k));
  const along = (P0, d, t) => [P0[0] + d[0] * t, P0[1] + d[1] * t];
  const motor = [[-70, -35], [45, -80], [150, -45], [180, 45], [115, 125], [30, 140], [-40, 95]];
  g += tube(along(HT1, dn, 40), along(along(HT1, dn, 40), nf, 44), 30, 'var(--fork)') + tube(along(along(HT1, dn, 40), nf, 44), FA, 34, 'var(--fork)');
  g += tube(along(HT0, dn, -35), HT0, 32, 'var(--mut)') + tube(along(HT0, dn, -35), [HT0[0] - dn[0] * 35 + 45, HT0[1] - dn[1] * 35], 30, 'var(--mut)') + tube([HT0[0] - dn[0] * 35 + 45, HT0[1] - dn[1] * 35], [HT0[0] - dn[0] * 35 + 55, HT0[1] - dn[1] * 35 + 30], 22, 'var(--mut)');
  g += tube(STt, SAD, 31, 'var(--mut)') + ln([SAD[0] - 120, SAD[1] + 12], [SAD[0] + 140, SAD[1] + 12], 'var(--ink)', Math.max(3, 22 * k));
  g += `<polygon points="${motor.map(pt).join(' ')}" fill="var(--frame)" stroke="var(--frame)" stroke-width="${Math.max(2, 20 * k)}" stroke-linejoin="round"/>`;
  g += tube(along(HT1, dn, -15), [150, 40], 78) + tube(along(HT0, dn, 35), along(SB, sd, (G.st - 50) * 0.72), 44) + tube(SB, STt, 42) + tube(HT0, HT1, 58);
  g += `<circle cx="${X(BB)}" cy="${Y(BB)}" r="${r.rc * k}" fill="none" stroke="var(--bg)" stroke-width="1.5" opacity=".7"/>`;
  if ($('showLines').checked && p.IC) {
    const hit = q => [FA[0], p.cp[1] + (q[1] - p.cp[1]) / (q[0] - p.cp[0]) * (FA[0] - p.cp[0])];
    g += ln(p.L, p.IC, '#c9a400', 1, 'stroke-dasharray="3 3"') + ln(p.R, p.IC, '#c9a400', 1, 'stroke-dasharray="3 3"');
    g += ln(p.cp, hit(p.IC), '#c9a400', 1.2, 'stroke-dasharray="7 4"');
    if (p.P) g += ln(p.cp, hit(p.P), '#e0475a', 1.2, 'stroke-dasharray="7 4"') + `<circle cx="${X(p.P)}" cy="${Y(p.P)}" r="3" fill="#e0475a"/>`;
    g += `<circle cx="${X(p.IC)}" cy="${Y(p.IC)}" r="6" fill="#ffd84a" stroke="var(--ink)"/>` + lab(p.IC, 'IC');
  }
  // moving parts
  g += `<polygon points="${[p.L, p.R, p.A].map(pt).join(' ')}" fill="${col}" fill-opacity=".14" stroke="${col}" stroke-width="3" stroke-linejoin="round"/>`;
  g += ln(LF, p.L, col, 4);
  g += `<polygon points="${[ST, p.R, p.F].map(pt).join(' ')}" fill="${col}" fill-opacity=".3" stroke="${col}" stroke-width="3" stroke-linejoin="round"/>`;
  g += ln(r.SE, p.F, '#e8901a', 3.5) + ln(r.SE, [r.SE[0] + (p.F[0] - r.SE[0]) * .55, r.SE[1] + (p.F[1] - r.SE[1]) * .55], '#e8901a', 10);
  g += [ST, LF, p.L, p.R, p.F, r.SE].map(q => piv(q)).join('') + piv(p.A, col) + `<line x1="${+X(BB) - 7}" x2="${+X(BB) + 7}" y1="${Y(BB)}" y2="${Y(BB)}" stroke="var(--bg)" stroke-width="2"/><line y1="${+Y(BB) - 7}" y2="${+Y(BB) + 7}" x1="${X(BB)}" x2="${X(BB)}" stroke="var(--bg)" stroke-width="2"/>`;
  g += lab(ST, 'ST', 9, 4) + lab(LF, 'LL_F', 10, 14) + lab(p.R, 'SS', -22, -8) + lab(p.L, 'CS', -22, 16) + lab(BB, 'BB', 8, 16) + lab(p.A, '後軸', 8, -10) + (full ? lab(FA, '前軸', 8, -10) : '');
  if (S.showF) {
    const F = forces(r, p, S.Wn), mx = Math.max(Math.abs(F.s), Math.abs(F.t), Math.hypot(...F.fR), Math.hypot(...F.gST), S.Wn), sc = (full ? 260 : 150) / mx;
    const arr = (o, f, c, txt, back = false) => {
      const e = back ? o : [o[0] + f[0] * sc, o[1] + f[1] * sc], b0 = back ? [o[0] - f[0] * sc, o[1] - f[1] * sc] : o;
      const ang = Math.atan2(-(e[1] - b0[1]), e[0] - b0[0]), hx = +X(e), hy = +Y(e), h = 10;
      return `<line x1="${X(b0)}" y1="${Y(b0)}" x2="${hx}" y2="${hy}" stroke="${c}" stroke-width="3" stroke-linecap="round"/><polygon points="${hx},${hy} ${hx - h * Math.cos(ang - .4)},${hy - h * Math.sin(ang - .4)} ${hx - h * Math.cos(ang + .4)},${hy - h * Math.sin(ang + .4)}" fill="${c}"/>` +
        `<text x="${hx + 6}" y="${hy - 6}" font-size="11" font-weight="700" fill="${c}" stroke="var(--bg)" stroke-width="3" paint-order="stroke">${txt}</text>`;
    };
    const N = x => Math.abs(x).toFixed(0) + ' N';
    g += arr(p.cp, F.W, '#1b9e77', '輪荷 ' + N(S.Wn), false);
    g += arr(p.L, [F.t * F.u[0], F.t * F.u[1]], '#7b4fd6', '下連桿 ' + N(F.t), true);
    g += arr(p.R, F.fR, '#d6336c', '上連桿 ' + N(Math.hypot(...F.fR)), true);
    g += arr(p.F, [F.s * F.v[0], F.s * F.v[1]], '#e8901a', '避震器 ' + N(F.s), true);
    g += arr(ST, F.gST, '#1f7a8c', 'ST ' + N(Math.hypot(...F.gST)), true);
  }
  s.innerHTML = g;
}

function renderGeo() {
  $('gsz').value = S.g.size; $('gfc').value = S.g.fc;
  document.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === S.view));
  const G = geo(), csFit = Math.hypot(S.a.ax, S.a.ay);
  const rows = [['Reach', G.reach + ' mm'], ['Stack', G.stack + ' mm'], ['軸距 Wheelbase', G.wb + ' mm'], ['上管（水平）', G.tt + ' mm'], ['頭管長', G.ht + ' mm'], ['頭管角 HTA', G.hta + '°'], ['座管角 STA（有效）', G.sta + '°'], ['座管長', G.st + ' mm'],
    ['Chainstay', CSL + ' mm'], ['BB drop', G.drop + ' mm'], ['前叉 offset', '44 mm'], ['輪徑', '前 29″ / 後 27.5″'], ['避震器', 'Fox Float X 185×55'], ['行程', '前 160 / 後 150 mm']];
  $('geo').innerHTML = rows.map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('');
  $('cmp').textContent = `目前模擬用的後軸換算 chainstay ＝ ${csFit.toFixed(1)} mm、BB drop ＝ ${S.a.ay} mm；量產 ${S.g.size}/${FC[S.g.fc]} 為 ${CSL} mm、${G.drop} mm。避震器擬合 ${S.a.e2e}×${(R[S.act] && !R[S.act].err) ? R[S.act].stroke.toFixed(1) : '—'} vs 量產 185×55。`;
}
function renderVer() {
  $('ver').innerHTML = `<thead><tr><th>顯示</th><th>色</th><th style="text-align:left">名稱</th>${VF.map(c => `<th>${c[1]}</th>`).join('')}<th></th></tr></thead><tbody>` +
    S.v.map((v, i) => `<tr><td><input type="checkbox" data-i="${i}" data-k="show" ${v.show ? 'checked' : ''} aria-label="顯示"></td><td><input type="color" data-i="${i}" data-k="color" value="${v.color}" aria-label="顏色"></td><td style="text-align:left"><input class="nm" data-i="${i}" data-k="name" value="${esc(v.name)}"></td>${VF.map(c => `<td><input inputmode="decimal" data-i="${i}" data-k="${c[0]}" value="${v[c[0]]}" aria-label="${c[1]}"></td>`).join('')}<td><button type="button" data-del="${i}" ${S.v.length < 2 ? 'disabled' : ''}>刪除</button></td></tr>`).join('') + '</tbody>';
}
function renderSagCtl() { $('showSag').checked = S.showSag; $('sagp').value = S.a.sag; const sg = sagX(R[S.act]); $('sagmm').textContent = isFinite(sg) ? `＝ 後輪 ${sg} mm` : ''; }
const CRS = [30, 32, 34, 36, 38], COGS = [10, 11, 12, 13, 14, 15, 16, 18, 21, 24, 28, 32, 36, 42, 45, 51, 52];
function renderGear() {
  const opt = (list, v, suf) => [...new Set([...list, v])].sort((a, b) => a - b).map(t => `<option value="${t}" ${t == v ? 'selected' : ''}>${t}${suf}</option>`).join('');
  $('crsel').innerHTML = opt(CRS, S.a.cr, 'T'); $('cogsel').innerHTML = opt(COGS, S.a.sprocket, 'T');
  $('gearinfo').textContent = `齒比 ${(S.a.cr / S.a.sprocket).toFixed(2)}`;
}
function renderAsm() {
  $('asm').innerHTML = AF.map(([k, l, u]) => `<label>${l}（${u}）<input inputmode="decimal" data-a="${k}" value="${S.a[k]}" ${(k == 'sex' || k == 'sey') && S.a.seConc ? 'disabled' : ''}></label>`).join('');
  $('seConc').checked = S.a.seConc;
}
const SENS_META = [
  ['stx', 'ST Pivot X（前後）', 'mm', 1],
  ['sty', 'ST Pivot Y（上下）', 'mm', 1],
  ['lfx', 'LL_F X（下連桿前後）', 'mm', 1],
  ['lfy', 'LL_F Y（下連桿上下）', 'mm', 1],
  ['ll',  'Low Link 長度', 'mm', 1],
  ['csss','CS–SS 轉點距', 'mm', 1],
  ['ang', 'Top Link 夾角', '°', 0.5],
  ['tlf', 'Top Link F 前臂', 'mm', 1],
  ['tlr', 'Top Link R 後臂', 'mm', 1]
];
function kpiOf(r) {
  if (!r || r.err || !r.pts || !r.pts.length) return null;
  const p0 = r.pts[0], pe = r.pts[r.pts.length - 1], sx = sagX(r), ps = atX(r, sx);
  const prog = (p0.lr - pe.lr) / p0.lr * 100;
  return { stroke: r.stroke, lr0: p0.lr, lre: pe.lr, prog, asSag: ps ? ps.as : NaN, arSag: ps ? ps.ar : NaN, cg: pe.growth };
}
function fmtDelta(d, dec, unit) {
  if (!isFinite(d)) return '—';
  const cls = Math.abs(d) < 1e-4 ? '' : (d > 0 ? 'sens-pos' : 'sens-neg');
  return `<span class="${cls}">${d >= 0 ? '+' : ''}${d.toFixed(dec)}${unit}</span>`;
}
function renderSens() {
  const tbl = $('senstbl'), cards = $('senscards'); if (!tbl || !cards) return;
  const v = S.v[S.act], r0 = R[S.act], base = kpiOf(r0);
  $('sensname').textContent = v.name;
  if (!base) { cards.innerHTML = ''; tbl.innerHTML = '<tbody><tr><td>目前版本無解，請先調整轉點</td></tr></tbody>'; return; }
  const stepMm = +($('sensstep') ? $('sensstep').value : 2) || 2;
  const a = { ...S.a, fx: S.a.ax + S.a.wb };
  const rows = SENS_META.map(([k, lbl, u, mul]) => {
    const dStep = k === 'ang' ? (stepMm === 1 ? 0.5 : stepMm === 2 ? 1 : 2) : stepMm * mul;
    const v2 = { ...v, [k]: +(v[k] + dStep).toFixed(3) };
    const k2 = kpiOf(K.simulate(v2, a));
    if (!k2) return { k, lbl, u, dStep, cur: v[k], err: true };
    return {
      k, lbl, u, dStep, cur: v[k],
      dProg: k2.prog - base.prog,
      dLr0: k2.lr0 - base.lr0,
      dLre: k2.lre - base.lre,
      dAs: k2.asSag - base.asSag,
      dAr: k2.arSag - base.arSag,
      dCg: k2.cg - base.cg,
      dSt: k2.stroke - base.stroke
    };
  });
  const ok = rows.filter(x => !x.err);
  const topBy = prop => ok.reduce((best, x) => (!best || Math.abs(x[prop]) > Math.abs(best[prop])) ? x : best, null);
  const tProg = topBy('dProg'), tAs = topBy('dAs'), tAr = topBy('dAr');
  cards.innerHTML = [
    ['對「漸進率 Progression」最敏感', tProg, tProg ? `＋${tProg.dStep}${tProg.u} → ${fmtDelta(tProg.dProg, 2, '%')}（LR 終點 ${fmtDelta(tProg.dLre, 3, '')}）` : '—'],
    ['對「Anti-squat @sag」最敏感', tAs, tAs ? `＋${tAs.dStep}${tAs.u} → ${fmtDelta(tAs.dAs, 2, '%')}（Chain growth ${fmtDelta(tAs.dCg, 2, ' mm')}）` : '—'],
    ['對「Anti-rise @sag」最敏感', tAr, tAr ? `＋${tAr.dStep}${tAr.u} → ${fmtDelta(tAr.dAr, 2, '%')}（避震行程 ${fmtDelta(tAr.dSt, 2, ' mm')}）` : '—']
  ].map(([title, item, detail]) => `<div class="sens-card"><small>${title}</small><b>${item ? esc(item.lbl) : '—'}</b><div>${detail}</div></div>`).join('');
  tbl.innerHTML = `<thead><tr><th>轉點 / 連桿參數</th><th>目前值</th><th>步距 ＋Δ</th><th>Δ 漸進率</th><th>Δ LR 起點</th><th>Δ LR 終點</th><th>Δ AS @sag</th><th>Δ AR @sag</th><th>Δ Chain growth</th><th>Δ 行程</th><th>直接微調</th></tr></thead><tbody>` +
    rows.map(x => x.err
      ? `<tr><td>${esc(x.lbl)}</td><td>${x.cur} ${x.u}</td><td>+${x.dStep}${x.u}</td><td colspan="7" style="text-align:left">＋Δ 處連桿無解／卡死</td><td><button type="button" class="sens-btn" data-nudge="${x.k}" data-d="${-x.dStep}">−${x.dStep}</button></td></tr>`
      : `<tr><td>${esc(x.lbl)}</td><td>${x.cur} ${x.u}</td><td>+${x.dStep}${x.u}</td><td>${fmtDelta(x.dProg, 2, '%')}</td><td>${fmtDelta(x.dLr0, 3, '')}</td><td>${fmtDelta(x.dLre, 3, '')}</td><td>${fmtDelta(x.dAs, 2, '%')}</td><td>${fmtDelta(x.dAr, 2, '%')}</td><td>${fmtDelta(x.dCg, 2, ' mm')}</td><td>${fmtDelta(x.dSt, 2, ' mm')}</td><td><button type="button" class="sens-btn" data-nudge="${x.k}" data-d="${-x.dStep}">−${x.dStep}</button> <button type="button" class="sens-btn" data-nudge="${x.k}" data-d="${x.dStep}">+${x.dStep}</button></td></tr>`
    ).join('') + '</tbody>';
}
function all() { setTimeout(() => window.__cmpRender && window.__cmpRender(), 0); compute(); renderGear(); renderSagCtl(); renderGeo(); renderSelect(); renderSlab(); renderSum(); renderCharts(); renderSens(); drawLink(); save(); }
if ($('sensstep')) $('sensstep').addEventListener('change', renderSens);
if ($('senstbl')) $('senstbl').addEventListener('click', e => {
  const b = e.target.closest('[data-nudge]'); if (!b) return;
  const k = b.dataset.nudge, d = parseFloat(b.dataset.d);
  if (!isFinite(d)) return;
  S.v[S.act][k] = +(S.v[S.act][k] + d).toFixed(2);
  renderVer(); all();
});

$('tr').addEventListener('input', e => { tx = +e.target.value; renderSlab(); drawLink(); moveMarkers(); });
$('act').addEventListener('change', e => { S.act = +e.target.value; all(); });
['showLines', 'showPath'].forEach(id => $(id).addEventListener('change', () => drawLink()));
$('showRef').addEventListener('change', renderCharts);
$('ver').addEventListener('change', e => {
  const t = e.target, i = +t.dataset.i, k = t.dataset.k; if (k == null) return;
  if (k == 'show') S.v[i].show = t.checked; else if (k == 'name' || k == 'color') S.v[i][k] = t.value || S.v[i][k];
  else { const n = num(t.value); if (isFinite(n)) S.v[i][k] = n; else t.value = S.v[i][k]; }
  all();
});
$('ver').addEventListener('click', e => { const d = e.target.dataset.del; if (d != null && S.v.length > 1) { S.v.splice(+d, 1); S.act = Math.min(S.act, S.v.length - 1); renderVer(); all(); } });
$('addv').addEventListener('click', () => { const pal = ['#1a9e77', '#d95f02', '#7570b3', '#e7298a', '#66a61e', '#e6ab02']; const c = structuredClone(S.v[S.act]); c.name = c.name + ' 改'; c.color = pal[S.v.length % pal.length]; c.show = true; S.v.push(c); S.act = S.v.length - 1; renderVer(); all(); });
$('reset').addEventListener('click', () => { S = { v: structuredClone(DEF_V), a: { ...DEF_A }, act: 1, g: { size: 'M', fc: 1 }, view: 'full', showSag: true, showF: false, Wn: 1000 }; renderGeo(); tx = 0; $('tr').value = 0; renderVer(); renderAsm(); all(); });
$('asm').addEventListener('change', e => { const k = e.target.dataset.a, n = num(e.target.value); if (k && isFinite(n) && (k != 'travel' || n > 10)) { S.a[k] = n; if (k == 'travel') { $('tr').max = n; tx = Math.min(tx, n); $('tr').value = tx } } else e.target.value = S.a[k]; all(); });
$('seConc').addEventListener('change', e => { S.a.seConc = e.target.checked; renderAsm(); all(); });
$('gsz').addEventListener('change', e => { S.g.size = e.target.value; S.a.wb = geo().wb; renderAsm(); all(); });
$('gfc').addEventListener('change', e => { S.g.fc = +e.target.value; S.a.wb = geo().wb; renderAsm(); all(); });
document.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () => { S.view = b.dataset.view; renderGeo(); drawLink(); save(); }));
$('prod').addEventListener('click', () => { const G = geo(); S.a.ay = G.drop; S.a.ax = -Math.sqrt(CSL * CSL - G.drop * G.drop); S.a.ax = +S.a.ax.toFixed(1); S.a.e2e = 185; S.a.wb = G.wb; renderAsm(); all(); });
$('showSag').addEventListener('change', e => { S.showSag = e.target.checked; renderCharts(); drawLink(); save(); });
$('sagp').addEventListener('change', e => { const n = num(e.target.value); if (isFinite(n) && n >= 0 && n <= 100) { S.a.sag = n; renderAsm(); all(); } else e.target.value = S.a.sag; });
$('tosag').addEventListener('click', () => { const sg = sagX(R[S.act]); if (isFinite(sg)) { tx = sg; $('tr').value = tx; renderSlab(); drawLink(); moveMarkers(); } });
$('crsel').addEventListener('change', e => { S.a.cr = +e.target.value; renderAsm(); all(); });
$('cogsel').addEventListener('change', e => { S.a.sprocket = +e.target.value; renderAsm(); all(); });
$('showF').checked = S.showF; $('wn').value = S.Wn;
$('showF').addEventListener('change', e => { S.showF = e.target.checked; renderForce(); drawLink(); save(); });
$('wn').addEventListener('change', e => { const n = num(e.target.value); if (isFinite(n) && n > 0) { S.Wn = n; renderForce(); drawLink(); save(); } else e.target.value = S.Wn; });
$('evuse').addEventListener('change', e => { S.evUse = e.target.value; renderEval(); save(); });
$('evspr').addEventListener('change', e => { S.evSpr = e.target.value; renderEval(); save(); });
let timer = null;
$('play').addEventListener('click', () => {
  if (timer) { clearInterval(timer); timer = null; $('play').textContent = '▶ 播放'; return }
  $('play').textContent = '❚❚ 暫停'; let dir = 1;
  timer = setInterval(() => { tx += dir * 2; if (tx >= S.a.travel) { tx = S.a.travel; dir = -1 } if (tx <= 0) { tx = 0; dir = 1 } $('tr').value = tx; renderSlab(); drawLink(); moveMarkers(); }, 40);
});
$('tr').max = S.a.travel;
const ro = new ResizeObserver(() => { renderCharts(); drawLink(); }); ['lk', 'c1', 'c2', 'c3', 'c4', 'c5'].forEach(id => ro.observe($(id)));
window.__sim = () => { const r = R[S.act], v = S.v[S.act]; if (!r || r.err) return null; return { r, name: v.name, color: v.color, T: S.a.travel, sag: sagX(r), gear: `${S.a.cr}/${S.a.sprocket}` } };
window.__ref = { lr: REF[0].lr, as: REF[0].as, ar: REF[0].ar };
window.__geo = geo;
window.__drawGG = (sid, t, vw) => drawLink(sid, t, vw);
window.__S = () => S;
renderVer(); renderAsm(); all();
}
