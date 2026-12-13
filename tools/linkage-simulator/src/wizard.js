{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = s => parseFloat(String(s).replace(',', '.'));
const TYPES = {
  dual: { name: '雙短連桿（虛擬樞紐）', desc: 'Maestro、DW-link、VPP 類。後三角為一個剛體，由上下兩支短連桿接到車架。' },
  lsp: { name: '連桿驅動單樞紐', desc: '擺臂繞主樞紐轉動，seatstay 推 rocker 驅動避震器；可設同軸後軸 pivot（Split Pivot／Concentric）。' },
  horst: { name: 'Horst Link／FSR 四連桿', desc: 'chainstay 在後軸前下方有 Horst pivot，後軸裝在 seatstay 上，rocker 驅動避震器。' },
  sp: { name: '單樞紐（直推避震器）', desc: '擺臂繞單一主樞紐轉動，避震器直接裝在擺臂上。' }
};
const PTS = {
  dual: [['G1', '下連桿 · 車架 pivot', '下連桿裝在車架上的點'], ['J1', '下連桿 · 後端 pivot', '下連桿接後三角的點'], ['G2', '上連桿 · 車架 pivot', '上連桿裝在車架上的點'], ['J2', '上連桿 · 後端 pivot', '上連桿接後三角（seatstay）的點']],
  lsp: [['P', '主樞紐', '擺臂（chainstay）繞此點轉動'], ['J1', 'Seatstay 下 pivot', '勾選同軸時自動等於後軸'], ['J2', 'Seatstay 上 pivot', 'seatstay 接 rocker 的點'], ['Q', 'Rocker · 車架 pivot', 'rocker 裝在車架（座管）上的點']],
  horst: [['P', '主樞紐', 'chainstay 前端接車架的點'], ['H', 'Horst pivot', 'chainstay 接 seatstay，通常在後軸前下方'], ['J2', 'Seatstay 上 pivot', 'seatstay 接 rocker 的點'], ['Q', 'Rocker · 車架 pivot', 'rocker 裝在車架上的點']],
  sp: [['P', '主樞紐', '擺臂繞此點轉動']]
};
const base = { rw: 375, travel: 150, wb: 1240, rwf: 380, hcg: 1150, cr: 36, cog: 21, sag: 30, use: 'etrail', spring: 'air' };
const EX = {
  dual: { type: 'dual', opts: { shockOn: 'upper' }, pts: { A: [-455.3, 13.5], G1: [35.6, 80.2], J1: [-69, 70.45], G2: [-14, 209.8], J2: [-99.91, 247.77], D: [43.59, 266.53], E: [35.6, 80.2] }, a: { ...base, rw: 357, wb: 1237, hcg: 1148, e2eN: 185, strokeN: 55 }, src: '範例：GG V9 (James) pivot（PPT 擬合）' },
  lsp: { type: 'lsp', opts: { concentric: true, brake: 'ss' }, pts: { A: [-447.1, 28], P: [-27.5, 72.7], J1: [-447.1, 28], J2: [-43.7, 271], Q: [40, 243.3], D: [31.6, 312.5], E: [192.6, 185.7] }, a: { ...base, rw: 380, travel: 170, wb: 1257, e2eN: 205, strokeN: 65 }, src: '範例：Orbea Wild LT 推估機構' },
  horst: { type: 'horst', opts: { brake: 'ss' }, pts: { A: [-440, 15], P: [-18.7, 65.6], H: [-426.5, -13.3], J2: [-104.2, 353.4], Q: [36, 246.7], D: [85.8, 333.6], E: [217.8, 172.2] }, a: { ...base, e2eN: 210, strokeN: 55 }, src: '範例：示範用虛構 Horst 佈局' },
  sp: { type: 'sp', opts: {}, pts: { A: [-440, 15], P: [48.4, 80.4], D: [-44.3, 294.4], E: [165.1, 239.2] }, a: { ...base, travel: 140, wb: 1230, e2eN: 215, strokeN: 55 }, src: '範例：示範用虛構單樞紐佈局' }
};
const STEPS = ['系統類別', '後輪與行程', '連桿 pivot', '避震器', '分析條件', '結果'];
const KEY = 'mtbWizard.v1';
let W; try { W = JSON.parse(localStorage.getItem(KEY)) } catch (e) { }
if (!W || !W.models) W = { type: 'dual', step: 0, view: 'zoom', models: structuredClone(EX), pins: [] };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(W)) } catch (e) { } };
const M = () => W.models[W.type];
let RES = null, wx = 0, wtimer = null;
function eff(m) { const c = structuredClone(m); if (c.type === 'lsp' && c.opts.concentric) c.pts.J1 = c.pts.A; return c }
function run() { const m = eff(M()); try { RES = WK.solve(m) } catch (e) { RES = { err: '計算失敗：' + e.message } } return RES }
const shockLabel = m => m.type === 'sp' ? '擺臂上的避震器眼' : m.type === 'dual' ? (m.opts.shockOn === 'lower' ? '下連桿上的避震器眼' : '上連桿上的避震器眼') : 'Rocker 上的避震器眼';

// ---------- drawing ----------
function hull(P) { const p = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); if (p.length < 3) return p; const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); const lo = [], up = []; for (const q of p) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q) } for (const q of p.reverse()) { while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q) } return lo.slice(0, -1).concat(up.slice(0, -1)) }
function drawW(svg, m0, res, x, o = {}) {
  const W_ = svg.clientWidth, H = svg.clientHeight; if (!W_) return;
  const m = eff(m0), t = WK.topo(m), a = m.a, ok = res && !res.err, p = ok ? res.pts[Math.min(res.pts.length - 1, Math.round(x))] : null;
  const A = p ? p.A : m.pts.A, J1 = p ? p.J1 : t.J1, J2 = p ? p.J2 : t.J2, D = p ? p.D : m.pts.D, E = m.pts.E, BB = [0, 0];
  const fin = q => q && isFinite(q[0]) && isFinite(q[1]);
  if (![A, t.G1, D, E].every(fin)) { svg.innerHTML = `<text x="16" y="30" fill="var(--mut)" font-size="13">座標未完整</text>`; return }
  const gy = m.pts.A[1] - a.rw, FA = [m.pts.A[0] + a.wb, gy + a.rwf], full = !o.mini && W.view === 'full';
  const xs = [m.pts.A[0] - (o.mini ? a.rw * .55 : 80), 250, ...[t.G1, t.G2, E, D].filter(fin).map(q => q[0] + 40)], ys = [Math.min(-110, m.pts.A[1] - 70), ...[t.G1, t.G2, E, D, J2].filter(fin).map(q => q[1] + 50), m.pts.A[1] + (o.mini ? 60 : a.travel + 50)];
  let x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  if (full) { x0 = m.pts.A[0] - a.rw - 30; x1 = FA[0] + a.rwf + 30; y0 = gy - 25; y1 = Math.max(y1, m.pts.A[1] + a.rw + 20) }
  const k = Math.min(W_ / (x1 - x0), H / (y1 - y0)), ox = (W_ - (x1 - x0) * k) / 2, oy = (H - (y1 - y0) * k) / 2;
  const X = q => (ox + (q[0] - x0) * k).toFixed(1), Y = q => (oy + (y1 - q[1]) * k).toFixed(1), pt = q => X(q) + ',' + Y(q);
  const ln = (a1, b1, c, w = 2, ex = '') => `<line x1="${X(a1)}" y1="${Y(a1)}" x2="${X(b1)}" y2="${Y(b1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${ex}/>`;
  const piv = (q, c = 'var(--bg)') => `<circle cx="${X(q)}" cy="${Y(q)}" r="${o.mini ? 3 : 4.5}" fill="${c}" stroke="var(--ink)" stroke-width="1.5"/>`;
  const lab = (q, s, dx = 7, dy = -7) => o.mini ? '' : `<text x="${+X(q) + dx}" y="${+Y(q) + dy}" font-size="11" font-weight="700" fill="var(--ink)" stroke="var(--bg)" stroke-width="3" paint-order="stroke">${s}</text>`;
  const col = '#2f6fe0';
  let g = '';
  if (full) g += `<line x1="0" x2="${W_}" y1="${Y([0, gy])}" y2="${Y([0, gy])}" stroke="var(--mut)" stroke-dasharray="4 4"/>` + `<circle cx="${X(FA)}" cy="${Y(FA)}" r="${(a.rwf - 28) * k}" fill="none" stroke="var(--tire)" stroke-width="${Math.max(2, 56 * k)}"/>`;
  g += `<circle cx="${X(A)}" cy="${Y(A)}" r="${(a.rw - 28) * k}" fill="none" stroke="var(--tire)" stroke-width="${Math.max(2, 56 * k)}"/>`;
  g += `<circle cx="${X(BB)}" cy="${Y(BB)}" r="${WK.tR(a.cr) * k}" fill="none" stroke="var(--mut)"/>`;
  if (ok && o.path) g += `<polyline fill="none" stroke="${col}" stroke-width="1.5" points="${res.pts.map(q => pt(q.A)).join(' ')}"/>`;
  if (ok && p) g += ln(p.T1, p.T2, 'var(--mut)', 1.2);
  const fr = hull([BB, t.G1, E, ...(t.four ? [t.G2] : [])].filter(fin));
  g += `<polygon points="${fr.map(pt).join(' ')}" fill="var(--frame)" fill-opacity=".14" stroke="var(--frame)" stroke-opacity=".35" stroke-width="${Math.max(2, 14 * k)}" stroke-linejoin="round"/>`;
  if (ok && p && o.lines) {
    const hit = q => [res.fx, p.cp[1] + (q[1] - p.cp[1]) / (q[0] - p.cp[0]) * (res.fx - p.cp[0])];
    if (t.four && p.ICb) g += ln(t.G1, p.ICb, '#c9a400', 1, 'stroke-dasharray="3 3"') + ln(t.G2, p.ICb, '#c9a400', 1, 'stroke-dasharray="3 3"');
    if (p.ICb) g += ln(p.cp, hit(p.ICb), '#c9a400', 1.2, 'stroke-dasharray="7 4"') + `<circle cx="${X(p.ICb)}" cy="${Y(p.ICb)}" r="5" fill="#ffd84a" stroke="var(--ink)"/>` + lab(p.ICb, 'IC');
    if (p.P) g += ln(p.cp, hit(p.P), '#e0475a', 1.2, 'stroke-dasharray="7 4"');
  }
  const body = (pts, fill, w) => { const h = hull(pts.filter(fin)); return h.length > 2 ? `<polygon points="${h.map(pt).join(' ')}" fill="${col}" fill-opacity="${fill}" stroke="${col}" stroke-width="${w}" stroke-linejoin="round"/>` : (h.length === 2 ? ln(h[0], h[1], col, w + 1) : '') };
  g += body([t.G1, J1, ...(t.axle === 'crank' ? [A] : []), ...(t.shock === 'crank' ? [D] : [])], .18, 3);
  if (t.four) { g += body([J1, J2, ...(t.axle === 'coupler' ? [A] : [])], .14, 3); g += body([t.G2, J2, ...(t.shock === 'rocker' ? [D] : [])], .3, 3); }
  g += ln(E, D, '#e8901a', o.mini ? 3 : 3.5) + ln(E, [E[0] + (D[0] - E[0]) * .55, E[1] + (D[1] - E[1]) * .55], '#e8901a', o.mini ? 6 : 10);
  const named = m.type === 'dual' ? { G1: t.G1, J1, G2: t.G2, J2 } : m.type === 'sp' ? { P: t.G1 } : m.type === 'lsp' ? { P: t.G1, J1, J2, Q: t.G2 } : { P: t.G1, H: J1, J2, Q: t.G2 };
  g += Object.entries(named).filter(([, q]) => fin(q)).map(([n, q]) => piv(q) + lab(q, n)).join('') + piv(D) + lab(D, 'D') + piv(E) + lab(E, 'E', 7, 14) + piv(A, col) + lab(A, 'A') + `<line x1="${+X(BB) - 6}" x2="${+X(BB) + 6}" y1="${Y(BB)}" y2="${Y(BB)}" stroke="var(--ink)"/><line y1="${+Y(BB) - 6}" y2="${+Y(BB) + 6}" x1="${X(BB)}" x2="${X(BB)}" stroke="var(--ink)"/>` + lab(BB, 'BB', 7, 14);
  if (o.hl && fin(o.hl)) g += `<circle cx="${X(o.hl)}" cy="${Y(o.hl)}" r="11" fill="none" stroke="#e0475a" stroke-width="2.5"/>`;
  svg.innerHTML = g;
}

// ---------- form ----------
const ptRow = (key, label, hint, val, dis = false) => `<div class="pt"><label for="wp_${key}_0">${esc(label)}<small>${esc(hint)}</small></label><input id="wp_${key}_0" inputmode="decimal" data-pt="${key}" data-i="0" value="${val ? val[0] : ''}" aria-label="${esc(label)} x" ${dis ? 'disabled' : ''}><input inputmode="decimal" data-pt="${key}" data-i="1" value="${val ? val[1] : ''}" aria-label="${esc(label)} y" ${dis ? 'disabled' : ''}></div>`;
const scRow = (key, label, unit) => `<div class="sc"><label for="wa_${key}">${esc(label)}（${unit}）</label><input id="wa_${key}" inputmode="decimal" data-a="${key}" value="${M().a[key] ?? ''}"></div>`;
const PH = '<div class="ph"><span>點位</span><span style="text-align:right">x</span><span style="text-align:right">y</span></div>';
function stepOK(i) {
  const m = M(), fin = q => q && isFinite(q[0]) && isFinite(q[1]), pos = v => isFinite(v) && v > 0;
  if (i === 0) return !!TYPES[W.type];
  if (i === 1) return fin(m.pts.A) && pos(m.a.rw) && pos(m.a.travel);
  if (i === 2) return PTS[W.type].every(([k]) => (k === 'J1' && W.type === 'lsp' && m.opts.concentric) || fin(m.pts[k]));
  if (i === 3) return fin(m.pts.D) && fin(m.pts.E);
  if (i === 4) return ['wb', 'rwf', 'hcg', 'cr', 'cog'].every(k => pos(m.a[k])) && isFinite(m.a.sag);
  return true;
}
function renderSteps() {
  $('wsteps').innerHTML = STEPS.map((s, i) => { const reach = i === 0 || [...Array(i).keys()].every(stepOK); return `<li><button type="button" data-step="${i}" ${i === W.step ? 'aria-current="step"' : ''} class="${i < W.step && stepOK(i) ? 'done' : ''}" ${reach ? '' : 'disabled'}>${i + 1}. ${s}</button></li>` }).join('');
}
function form() {
  const m = M(), s = W.step; let h = '';
  if (s === 0) {
    h = `<h3 style="margin:0 0 4px">1. 選擇避震系統類別</h3><p class="mut" style="margin:0 0 12px">選好後會帶入該類別的範例數值，之後每一步都可以改成你的設計。</p><div class="tcards">` +
      Object.entries(TYPES).map(([k, v]) => `<button type="button" class="tcard" data-type="${k}" aria-pressed="${k === W.type}"><svg data-mini="${k}"></svg><b>${v.name}</b><span>${v.desc}</span></button>`).join('') + '</div>';
  } else if (s === 1) {
    h = `<h3 style="margin:0 0 4px">2. 後輪位置與行程</h3><p class="mut" style="margin:0 0 6px">後軸 y 為正代表高於 BB（BB drop 為正值時 y 為正）。</p>${PH}` + ptRow('A', '後軸 A（top-out）', 'chainstay 長 = √(x² + y²)', m.pts.A) + scRow('rw', '後輪半徑（輪胎外徑 / 2）', 'mm') + scRow('travel', '後輪垂直行程', 'mm') +
      `<div class="mut" style="margin-top:8px">目前 chainstay 長 ${isFinite(Math.hypot(...m.pts.A)) ? Math.hypot(...m.pts.A).toFixed(1) : '—'} mm。參考：27.5″×2.5 約 357、29″×2.5 約 380。</div>`;
  } else if (s === 2) {
    h = `<h3 style="margin:0 0 4px">3. 連桿 pivot 座標 · ${TYPES[W.type].name}</h3>`;
    if (W.type === 'lsp') h += `<label class="chk"><input type="checkbox" data-opt="concentric" ${m.opts.concentric ? 'checked' : ''}> 同軸後軸 pivot（seatstay 下 pivot = 後軸）</label>`;
    h += PH + PTS[W.type].map(([k, l, hint]) => ptRow(k, `${k} · ${l}`, hint, (W.type === 'lsp' && k === 'J1' && m.opts.concentric) ? m.pts.A : m.pts[k], W.type === 'lsp' && k === 'J1' && m.opts.concentric)).join('');
    if (W.type === 'dual') h += `<div class="sc"><label for="wo_shockOn">避震器由哪支連桿驅動</label><select id="wo_shockOn" data-opt="shockOn"><option value="upper" ${m.opts.shockOn !== 'lower' ? 'selected' : ''}>上連桿</option><option value="lower" ${m.opts.shockOn === 'lower' ? 'selected' : ''}>下連桿</option></select></div>`;
    if (W.type === 'lsp' || W.type === 'horst') h += `<div class="sc"><label for="wo_brake">煞車卡鉗裝在</label><select id="wo_brake" data-opt="brake"><option value="ss" ${m.opts.brake !== 'cs' ? 'selected' : ''}>Seatstay</option><option value="cs" ${m.opts.brake === 'cs' ? 'selected' : ''}>Chainstay（擺臂）</option></select></div>`;
  } else if (s === 3) {
    const r = run();
    h = `<h3 style="margin:0 0 4px">4. 避震器安裝點</h3>${PH}` + ptRow('D', 'D · ' + shockLabel(m), '隨連桿移動的那一端', m.pts.D) + ptRow('E', 'E · 車架端', '固定在車架上的那一端', m.pts.E) + scRow('e2eN', '避震器規格 eye-to-eye（檢核用）', 'mm') + scRow('strokeN', '避震器規格 stroke（檢核用）', 'mm');
    if (r && !r.err) { const de = r.e2e - m.a.e2eN, ds = r.stroke - m.a.strokeN; h += `<div class="msg ${Math.abs(de) > 2 || ds > 0.5 ? 'err' : 'ok'}">依座標算出：eye-to-eye ${r.e2e.toFixed(1)} mm、${r.T} mm 行程需要 stroke ${r.stroke.toFixed(1)} mm。${Math.abs(de) > 2 ? `全長與規格差 ${de.toFixed(1)} mm。` : ''}${ds > 0.5 ? `超過規格 stroke ${ds.toFixed(1)} mm，會先觸底。` : ''}${Math.abs(de) <= 2 && ds <= 0.5 ? '與規格相符。' : ''}</div>` }
  } else if (s === 4) {
    h = `<h3 style="margin:0 0 4px">5. 分析條件</h3><p class="mut" style="margin:0 0 6px">Anti-squat／anti-rise 需要前輪接地點與重心高；Linkage 軟體也用同樣的定義。</p>` + scRow('wb', '軸距', 'mm') + scRow('rwf', '前輪半徑', 'mm') + scRow('hcg', '系統重心高（離地）', 'mm') + scRow('cr', '前齒盤', 'T') + scRow('cog', '後飛輪', 'T') + scRow('sag', 'Sag（避震器行程 %）', '%') +
      `<div class="sc"><label for="wa_use">設計目標（工程評價判準）</label><select id="wa_use" data-as="use">${Object.entries(EV.USES).map(([k, v]) => `<option value="${k}" ${(m.a.use || 'etrail') === k ? 'selected' : ''}>${v.name}</option>`).join('')}</select></div>` +
      `<div class="sc"><label for="wa_spring">避震器類型</label><select id="wa_spring" data-as="spring"><option value="air" ${m.a.spring !== 'coil' ? 'selected' : ''}>氣壓</option><option value="coil" ${m.a.spring === 'coil' ? 'selected' : ''}>彈簧</option></select></div>`;
  } else {
    h = `<h3 style="margin:0 0 4px">6. 結果 · ${TYPES[W.type].name}</h3><div class="row" style="margin:6px 0"><button type="button" id="wplay">▶ 播放</button><button type="button" id="wsag">跳到 sag</button></div>
<div class="row" style="justify-content:space-between"><span class="mut">後輪垂直行程</span><b id="wxv">0 mm</b></div><input type="range" id="wx" min="0" max="${RES && !RES.err ? RES.T : 0}" value="${wx}" aria-label="行程">
<div class="slab" id="wslab" style="margin-top:10px"></div>
<div class="row"><label class="chk"><input type="checkbox" id="wlines" ${W.lines !== false ? 'checked' : ''}> 顯示 IC 與作用線</label><label class="chk"><input type="checkbox" id="wpath" ${W.path !== false ? 'checked' : ''}> 顯示軸心軌跡</label></div>`;
  }
  const errMsg = s >= 2 && s < 5 && RES && RES.err ? `<div class="msg err">⚠ ${esc(RES.err)}</div>` : '';
  const warn = s === 5 && RES ? (RES.err ? `<div class="msg err">⚠ ${esc(RES.err)}，請回到前面的步驟修正。</div>` : RES.warn.map(w => `<div class="msg err">⚠ ${esc(w)}</div>`).join('')) : '';
  h += errMsg + warn + `<div class="nav"><button type="button" id="wback" ${s === 0 ? 'disabled' : ''}>← 上一步</button>${s === 0 ? `<button type="button" id="wex">重新載入此類別範例</button>` : ''}${s < 5 ? `<button type="button" class="pri" id="wnext" ${stepOK(s) ? '' : 'disabled'}>${s === 4 ? '開始分析 →' : '下一步 →'}</button>` : `<button type="button" id="wre">修改參數</button>`}</div>`;
  $('wform').innerHTML = h;
  if (s === 0) document.querySelectorAll('[data-mini]').forEach(sv => { const mm = W.models[sv.dataset.mini]; drawW(sv, mm, null, 0, { mini: true }) });
}
function preview(hl) {
  const s = W.step; $('wptitle').textContent = s === 5 ? '連桿作動' : 'Top-out 預覽（即時更新）';
  document.querySelectorAll('[data-wv]').forEach(b => b.setAttribute('aria-pressed', b.dataset.wv === W.view));
  const ok = RES && !RES.err;
  drawW($('wsvg'), M(), ok ? RES : null, s === 5 ? wx : 0, { lines: s === 5 && W.lines !== false, path: s >= 3 && W.path !== false, hl });
  $('wpnote').textContent = (M().src || '') + (ok && s < 5 ? `｜目前可行程 ${RES.T} mm、LR ${RES.pts[0].lr.toFixed(2)} → ${RES.pts[RES.pts.length - 1].lr.toFixed(2)}` : '');
}
// ---------- results ----------
const sagX = r => { const t = r.e2e - r.stroke * M().a.sag / 100, q = r.pts.find(p => p.sl <= t); return q ? q.x : 0 };
function slab() {
  if (!RES || RES.err || W.step !== 5) return; const p = RES.pts[Math.min(RES.pts.length - 1, wx)];
  $('wxv').textContent = wx + ' mm';
  $('wslab').innerHTML = [['Leverage ratio', p.lr.toFixed(3)], ['Anti-squat', p.as.toFixed(1) + '%'], ['Anti-rise', p.ar.toFixed(1) + '%'], ['避震器已壓縮', (RES.e2e - p.sl).toFixed(1) + ' / ' + RES.stroke.toFixed(1)], ['Chain growth', p.growth.toFixed(1) + ' mm'], ['後軸 X 位移', p.path.toFixed(1) + ' mm']].map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join('');
}
function series(key) {
  const out = [];
  W.pins.forEach(pn => out.push({ name: pn.name, color: pn.color, w: 1.6, dash: '6 4', pts: pn[key] }));
  if ($('wgg').checked && window.__sim) { const g = window.__sim(); if (g) out.push({ name: g.name + '（GG 分頁）', color: '#7b8794', w: 1.6, dash: '2 3', pts: g.r.pts.map(q => [q.x, q[key]]) }) }
  if (RES && !RES.err) out.push({ name: '目前設計', color: '#2f6fe0', w: 2.6, cur: true, pts: RES.pts.map(q => [q.x, q[key]]) });
  return out;
}
const WC = {};
function chart(id, key, dp) {
  const s = $(id), Wd = s.clientWidth, H = s.clientHeight; if (!Wd) return;
  const ser = series(key); if (!ser.length) { s.innerHTML = ''; return }
  const ml = 46, mr = 12, mt = 22, mb = 30, pw = Wd - ml - mr, ph = H - mt - mb, xmax = Math.max(...ser.map(q => q.pts[q.pts.length - 1][0]));
  let ys = ser.flatMap(q => q.pts.map(p => p[1])).filter(isFinite), lo = Math.min(...ys), hi = Math.max(...ys), pad = (hi - lo) * .08 || 1; lo -= pad; hi += pad;
  const sx = v => ml + v / xmax * pw, sy = v => mt + (hi - v) / (hi - lo) * ph;
  const st = Math.pow(10, Math.floor(Math.log10((hi - lo) / 6))), ystep = [1, 2, 2.5, 5, 10].find(k => (hi - lo) / (st * k) <= (Wd < 520 ? 5 : 8)) * st, xstep = Wd < 520 ? 50 : 25;
  let g = '';
  for (let y = Math.ceil(lo / ystep) * ystep; y <= hi; y += ystep) g += `<line x1="${ml}" x2="${Wd - mr}" y1="${sy(y)}" y2="${sy(y)}" stroke="var(--rule)"/><text x="${ml - 6}" y="${sy(y) + 4}" text-anchor="end" font-size="11" fill="var(--mut)">${+y.toFixed(3)}</text>`;
  for (let v = 0; v <= xmax; v += xstep) g += `<line x1="${sx(v)}" x2="${sx(v)}" y1="${mt}" y2="${H - mb}" stroke="var(--rule)"/><text x="${sx(v)}" y="${H - mb + 16}" text-anchor="middle" font-size="11" fill="var(--mut)">${v}</text>`;
  g += `<text x="${Wd - mr}" y="${H - 2}" text-anchor="end" font-size="11" fill="var(--mut)">wheel travel [mm]</text>`;
  if (RES && !RES.err) { const sg = sagX(RES); g += `<line x1="${sx(sg)}" x2="${sx(sg)}" y1="${mt}" y2="${H - mb}" stroke="#e8901a" stroke-width="1.5" stroke-dasharray="6 4"/><text x="${sx(sg) - 4}" y="${H - mb - 6}" text-anchor="end" font-size="11" font-weight="600" fill="#c46f00" stroke="var(--bg)" stroke-width="3" paint-order="stroke">Sag ${M().a.sag}% · ${sg} mm</text>` }
  ser.slice().reverse().forEach(q => g += `<polyline fill="none" stroke="${q.color}" stroke-width="${q.w}" ${q.dash ? `stroke-dasharray="${q.dash}"` : ''} points="${q.pts.filter(p => isFinite(p[1])).map(p => sx(p[0]).toFixed(1) + ',' + sy(p[1]).toFixed(1)).join(' ')}"/>`);
  g += `<g id="${id}d"></g>`; s.innerHTML = g; WC[id] = { sx, sy, mt, H, mb, Wd, ser, dp }; mark(id);
  s.onpointermove = e => {
    const b = s.getBoundingClientRect(), v = Math.max(0, Math.min(xmax, (e.clientX - b.left - ml) / pw * xmax));
    let tip = s.parentNode.querySelector('.tip'); if (!tip) { tip = document.createElement('div'); tip.className = 'tip'; s.parentNode.appendChild(tip) }
    tip.innerHTML = `<b>${v.toFixed(0)} mm</b><br>` + ser.map(q => { const p = q.pts.reduce((a, p) => Math.abs(p[0] - v) < Math.abs(a[0] - v) ? p : a, q.pts[0]); return Math.abs(p[0] - v) > 3 ? '' : `<span style="color:${q.color}">■</span> ${esc(q.name)}: ${p[1].toFixed(dp)}` }).filter(Boolean).join('<br>');
    tip.style.display = 'block'; const tl = e.clientX - b.left + 14; tip.style.left = (tl + tip.offsetWidth > Wd ? tl - tip.offsetWidth - 28 : tl) + 'px'; tip.style.top = Math.max(0, e.clientY - b.top - 20) + 'px';
  };
  s.onpointerleave = () => { const t = s.parentNode.querySelector('.tip'); if (t) t.style.display = 'none' };
}
function mark(id) {
  const c = WC[id], d = $(id + 'd'); if (!c || !d) return; const x = c.sx(wx); let g = `<line x1="${x}" x2="${x}" y1="${c.mt}" y2="${c.H - c.mb}" stroke="var(--ink)" stroke-width="1.5"/>`;
  c.ser.forEach(q => { const p = q.pts.find(p => p[0] >= wx); if (!p || !isFinite(p[1])) return; const y = c.sy(p[1]); g += `<circle cx="${x}" cy="${y}" r="${q.cur ? 5 : 3.5}" fill="${q.color}" stroke="var(--bg)" stroke-width="1.5"/>`; if (q.cur) { const r = x < c.Wd - 90; g += `<text x="${r ? x + 9 : x - 9}" y="${y - 7}" text-anchor="${r ? 'start' : 'end'}" font-size="12" font-weight="700" fill="${q.color}" stroke="var(--bg)" stroke-width="3.5" paint-order="stroke">${p[1].toFixed(c.dp)}</text>` } });
  const lx = Math.min(Math.max(x - 26, 0), c.Wd - 52); g += `<rect x="${lx}" y="${c.mt - 20}" width="52" height="18" rx="9" fill="var(--ink)"/><text x="${lx + 26}" y="${c.mt - 7}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--bg)">${wx} mm</text>`;
  d.innerHTML = g;
}
const jang = (a, b, c) => { const u = [a[0] - b[0], a[1] - b[1]], v = [c[0] - b[0], c[1] - b[1]], t = Math.acos(Math.max(-1, Math.min(1, (u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)))) * 180 / Math.PI; return Math.min(t, 180 - t) };
function taOf(r) {
  const t = r.t; if (!t.four) return {};
  const nm = W.type === 'dual' ? ['下連桿 J1 處', '上連桿 J2 處'] : W.type === 'horst' ? ['Horst pivot H 處', 'rocker J2 處'] : ['seatstay J1 處', 'rocker J2 處'];
  let best = { ta: 1e9 };
  r.pts.forEach(p => { const a1 = jang(t.G1, p.J1, p.J2), a2 = jang(p.J1, p.J2, t.G2); if (a1 < best.ta) best = { ta: a1, taAt: p.x, taWhere: nm[0] }; if (a2 < best.ta) best = { ta: a2, taAt: p.x, taWhere: nm[1] } });
  return best;
}
const CHW = [['w1', 'lr', 3], ['w2', 'as', 1], ['w3', 'ar', 1], ['w4', 'growth', 1], ['w5', 'path', 1]];
function results() {
  const show = W.step === 5; $('wresult').hidden = !show; if (!show) return;
  const ok = RES && !RES.err; const m = M();
  $('wgear').textContent = `(${m.a.cr}/${m.a.cog})`;
  $('wpins').innerHTML = W.pins.map((p, i) => `<span><i class="sw" style="background:${p.color}"></i>${esc(p.name)}<button type="button" data-unpin="${i}" aria-label="移除">✕</button></span>`).join('');
  $('wleg').innerHTML = series('lr').map(q => `<span><i style="border-color:${q.color};${q.dash ? 'border-top-style:dashed' : ''}"></i>${esc(q.name)}</span>`).join('');
  if (ok) {
    const P = RES.pts, p0 = P[0], pe = P[P.length - 1], sg = P[sagX(RES)];
    $('wkpi').innerHTML = [['LR 起點 → 終點', `${p0.lr.toFixed(2)} → ${pe.lr.toFixed(2)}`, `漸進率 ${((p0.lr - pe.lr) / p0.lr * 100).toFixed(1)}%`, true], ['避震器', `${RES.e2e.toFixed(1)} × ${RES.stroke.toFixed(1)}`, `規格 ${m.a.e2eN} × ${m.a.strokeN}`], ['Sag 時 AS / AR', `${sg.as.toFixed(0)}% / ${sg.ar.toFixed(0)}%`, `sag ${m.a.sag}% ＝ ${sg.x} mm`], ['Chain growth / kickback', `${pe.growth.toFixed(1)} mm / ${pe.kick.toFixed(1)}°`, '全行程']]
      .map(([k, v, s2, h]) => `<div class="${h ? 'hl' : ''}"><span>${k}</span><b>${v}</b><span>${s2}</span></div>`).join('');
    $('weval').innerHTML = EV.html(EV.evaluate({ pts: P, T: RES.T, e2e: RES.e2e, stroke: RES.stroke, e2eN: m.a.e2eN, strokeN: m.a.strokeN, sagX: sagX(RES), type: W.type, use: m.a.use || 'etrail', spring: m.a.spring || 'air', gear: `${m.a.cr}/${m.a.cog}`, ...taOf(RES) }));
  } else { $('wkpi').innerHTML = ''; $('weval').innerHTML = ''; }
  CHW.forEach(c => chart(...c));
  $('wjson').value = JSON.stringify({ type: W.type, opts: m.opts, pts: m.pts, a: m.a }, null, 1);
}
function all() { run(); renderSteps(); form(); preview(); results(); slab(); save(); }
// ---------- events ----------
$('wsteps').addEventListener('click', e => { const b = e.target.closest('[data-step]'); if (b && !b.disabled) { W.step = +b.dataset.step; all() } });
$('wform').addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) return;
  if (t.dataset.type) { W.type = t.dataset.type; wx = 0; all(); return }
  if (t.id === 'wnext' && stepOK(W.step)) { W.step++; if (W.step === 5) wx = 0; all(); window.scrollTo({ top: $('view-guide').offsetTop, behavior: 'smooth' }) }
  else if (t.id === 'wback') { W.step = Math.max(0, W.step - 1); all() }
  else if (t.id === 'wre') { W.step = 2; all() }
  else if (t.id === 'wex') { W.models[W.type] = structuredClone(EX[W.type]); all() }
  else if (t.id === 'wsag' && RES && !RES.err) { wx = sagX(RES); $('wx').value = wx; slab(); preview(); CHW.forEach(([id]) => mark(id)) }
  else if (t.id === 'wplay') {
    if (wtimer) { clearInterval(wtimer); wtimer = null; t.textContent = '▶ 播放'; return }
    t.textContent = '❚❚ 暫停'; let dir = 1;
    wtimer = setInterval(() => { if (!RES || RES.err || W.step !== 5 || $('view-guide').hidden) { clearInterval(wtimer); wtimer = null; return } wx += dir * 2; if (wx >= RES.T) { wx = RES.T; dir = -1 } if (wx <= 0) { wx = 0; dir = 1 } const sl = $('wx'); if (sl) sl.value = wx; slab(); preview(); CHW.forEach(([id]) => mark(id)) }, 40);
  }
});
$('wform').addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'wx') { wx = +t.value; slab(); preview(); CHW.forEach(([id]) => mark(id)); return }
  const m = M();
  if (t.dataset.pt) { const v = num(t.value); if (!m.pts[t.dataset.pt]) m.pts[t.dataset.pt] = [NaN, NaN]; m.pts[t.dataset.pt][+t.dataset.i] = v; t.classList.toggle('bad', !isFinite(v)); }
  else if (t.dataset.a) { const v = num(t.value); m.a[t.dataset.a] = v; t.classList.toggle('bad', !isFinite(v)); }
  else return;
  m.src = '自訂參數';
  run(); renderSteps(); const nx = $('wnext'); if (nx) nx.disabled = !stepOK(W.step); preview(t.dataset.pt ? m.pts[t.dataset.pt] : null); save();
});
$('wform').addEventListener('change', e => {
  const t = e.target, m = M();
  if (t.dataset.opt) { m.opts[t.dataset.opt] = t.type === 'checkbox' ? t.checked : t.value; m.src = '自訂參數'; all() }
  else if (t.dataset.as) { m.a[t.dataset.as] = t.value; save() }
  else if (t.id === 'wlines' || t.id === 'wpath') { W[t.id === 'wlines' ? 'lines' : 'path'] = t.checked; preview(); save() }
  else if (t.dataset.pt || t.dataset.a) { if (W.step === 3) form() }
});
document.querySelectorAll('[data-wv]').forEach(b => b.addEventListener('click', () => { W.view = b.dataset.wv; preview(); save() }));
$('wgg').addEventListener('change', results);
$('wpin').addEventListener('click', () => {
  if (!RES || RES.err) return; const pal = ['#d95f02', '#1b9e77', '#7570b3', '#e7298a', '#66a61e'];
  const pn = { name: `${TYPES[W.type].name.split('（')[0]} #${W.pins.length + 1}`, color: pal[W.pins.length % pal.length] };
  CHW.forEach(([, k]) => pn[k] = RES.pts.filter((_, i) => i % 2 === 0 || i === RES.pts.length - 1).map(q => [q.x, +q[k].toFixed(3)]));
  W.pins.push(pn); if (W.pins.length > 5) W.pins.shift(); results(); save();
});
$('wpins').addEventListener('click', e => { const i = e.target.dataset.unpin; if (i != null) { W.pins.splice(+i, 1); results(); save() } });
$('wcopy').addEventListener('click', async () => { try { await navigator.clipboard.writeText($('wjson').value); $('wjmsg').textContent = '已複製' } catch (er) { $('wjson').select(); $('wjmsg').textContent = '請按 Ctrl+C 複製選取的文字' } });
$('wload').addEventListener('click', () => {
  try { const j = JSON.parse($('wjson').value); if (!TYPES[j.type] || !j.pts || !j.a) throw 0; W.type = j.type; W.models[j.type] = { type: j.type, opts: j.opts || {}, pts: j.pts, a: { ...base, ...j.a }, src: '由 JSON 載入' }; $('wjmsg').textContent = '已載入'; all() } catch (er) { $('wjmsg').textContent = 'JSON 格式不正確' }
});
const ro3 = new ResizeObserver(() => { if (!$('view-guide').hidden) { preview(); results() } }); ['wsvg', 'w1', 'w2', 'w3', 'w4', 'w5'].forEach(i => ro3.observe($(i)));
window.__wizRender = all;
window.__WZ = { TYPES, PTS, EX, base, load(m) { W.type = m.type; W.models[m.type] = m; W.step = 5; wx = 0; save(); } };
all();
}
