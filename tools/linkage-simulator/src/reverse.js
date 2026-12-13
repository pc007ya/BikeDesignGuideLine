{
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = s => parseFloat(String(s).replace(',', '.'));
const Z = window.__WZ, TYPES = Z.TYPES, PTS = Z.PTS;
const KEY = 'mtbReverse.v1', VW = 1800, VH = 1200;
const SPEC = [['wb', '軸距', 'mm'], ['rw', '後輪半徑', 'mm'], ['rwf', '前輪半徑', 'mm'], ['travel', '後輪行程', 'mm'], ['e2eN', '避震器 eye-to-eye', 'mm'], ['strokeN', '避震器 stroke', 'mm'], ['cs', 'Chainstay（檢核）', 'mm'], ['drop', 'BB drop（檢核）', 'mm'], ['hcg', '重心高', 'mm'], ['cr', '前齒盤', 'T'], ['cog', '後飛輪', 'T'], ['sag', 'Sag', '%']];
let R; try { R = JSON.parse(localStorage.getItem(KEY)) } catch (e) { }
if (!R || !R.spec) R = { type: 'dual', opts: { shockOn: 'upper', concentric: true, brake: 'ss' }, px: {}, spec: { wb: 1240, rw: 375, rwf: 380, travel: 150, e2eN: 205, strokeN: 60, cs: 445, drop: 20, hcg: 1150, cr: 36, cog: 21, sag: 30 }, name: '', note: '', img: null, iw: VW, ih: VH, virtual: true, use: 'etrail', spring: 'air' };
let IMG = null, cur = null, RES = null, rx = 0, tmr = null, mode = 'edit', sampleFn = null;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(R)) } catch (e) { try { const c = { ...R, img: null }; localStorage.setItem(KEY, JSON.stringify(c)) } catch (e2) { } } };
if (R.img) { IMG = R.img }
const keys = () => ['BB', 'A', 'FA', ...PTS[R.type].map(p => p[0]).filter(k => !(R.type === 'lsp' && k === 'J1' && R.opts.concentric)), 'D', 'E'];
const LBL = { BB: ['BB 中心', '五通／電機曲柄軸心'], A: ['A · 後軸', '後輪花鼓中心'], FA: ['FA · 前軸', '前輪花鼓中心'], D: ['D · 避震器活動端', '隨連桿移動的避震器眼'], E: ['E · 避震器車架端', '固定在車架上的避震器眼'] };
const lbl = k => LBL[k] || (() => { const p = PTS[R.type].find(q => q[0] === k); return p ? [`${k} · ${p[1]}`, p[2]] : [k, ''] })();
// ---------- calibration ----------
const rot = (v, t) => [v[0] * Math.cos(t) - v[1] * Math.sin(t), v[0] * Math.sin(t) + v[1] * Math.cos(t)];
function calib() {
  const P = R.px, s = R.spec;
  if (R.virtual) return { ok: true, toMM: q => [q[0] - VW / 2, VH * 0.62 - q[1]], toPX: m => [m[0] + VW / 2, VH * 0.62 - m[1]] };
  if (!P.BB || !P.A || !P.FA) return { ok: false };
  const mir = P.FA[0] < P.A[0] ? -1 : 1, vec = q => [mir * (q[0] - P.BB[0]), -(q[1] - P.BB[1])];
  const a = vec(P.A), f = vec(P.FA), d = Math.hypot(f[0] - a[0], f[1] - a[1]); if (d < 10) return { ok: false };
  const sc = s.wb / d, th = Math.asin(Math.max(-1, Math.min(1, (s.rwf - s.rw) / s.wb))) - Math.atan2(f[1] - a[1], f[0] - a[0]);
  return { ok: true, sc, th, mir, toMM: q => rot([vec(q)[0] * sc, vec(q)[1] * sc], th), toPX: m => { const r = rot(m, -th); return [P.BB[0] + mir * r[0] / sc, P.BB[1] - r[1] / sc] } };
}
function model() {
  const c = calib(); if (!c.ok) return null; const pts = {};
  for (const k of keys()) { if (!R.px[k]) return null; if (k !== 'BB' && k !== 'FA') pts[k] = c.toMM(R.px[k]).map(v => +v.toFixed(1)) }
  if (R.type === 'lsp' && R.opts.concentric) pts.J1 = pts.A;
  const s = R.spec;
  return { type: R.type, opts: { ...R.opts }, pts, a: { rw: s.rw, travel: s.travel, wb: s.wb, rwf: s.rwf, hcg: s.hcg, cr: s.cr, cog: s.cog, sag: s.sag, e2eN: s.e2eN, strokeN: s.strokeN, use: R.use, spring: R.spring }, src: '逆向分析：' + (R.name || '未命名') };
}
// ---------- drawing ----------
function draw() {
  const sv = $('rvsvg'), W = R.virtual ? VW : R.iw, H = R.virtual ? VH : R.ih;
  sv.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const u = Math.max(W, H) / 900, c = calib();
  let g = '';
  if (IMG && !R.virtual && (mode === 'edit' || $('rvphoto').checked)) g += `<image href="${IMG}" x="0" y="0" width="${W}" height="${H}" opacity="${mode === 'edit' ? 1 : .45}"/>`;
  if (R.virtual) { for (let x = 0; x <= W; x += 100) g += `<line x1="${x}" x2="${x}" y1="0" y2="${H}" stroke="var(--rule)" stroke-width="${u * .6}"/>`; for (let y = 0; y <= H; y += 100) g += `<line x1="0" x2="${W}" y1="${y}" y2="${y}" stroke="var(--rule)" stroke-width="${u * .6}"/>`; g += `<text x="${10 * u}" y="${22 * u}" font-size="${14 * u}" fill="var(--mut)">無照片：以 mm 格線顯示（每格 100 mm），BB 為原點</text>` }
  const L = (a, b, col, w, ex = '') => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${col}" stroke-width="${w * u}" stroke-linecap="round" ${ex}/>`;
  const T = (p, s, col = '#fff') => `<text x="${p[0] + 9 * u}" y="${p[1] - 9 * u}" font-size="${13 * u}" font-weight="700" fill="${col}" stroke="#101418" stroke-width="${3.2 * u}" paint-order="stroke">${esc(s)}</text>`;
  if (mode === 'anim' && RES && !RES.err && c.ok) {
    const p = RES.pts[Math.min(RES.pts.length - 1, rx)], t = RES.t, X = m => c.toPX(m), m0 = RES.pts[0], col = '#ffd84a', blue = '#2f6fe0';
    const rr = R.spec.rw / (c.sc || 1);
    g += `<circle cx="${X(m0.A)[0]}" cy="${X(m0.A)[1]}" r="${rr}" fill="none" stroke="#fff" stroke-width="${2 * u}" stroke-dasharray="${8 * u} ${6 * u}" opacity=".7"/>`;
    g += `<circle cx="${X(p.A)[0]}" cy="${X(p.A)[1]}" r="${rr}" fill="none" stroke="${blue}" stroke-width="${5 * u}" opacity=".85"/>`;
    g += `<polyline fill="none" stroke="${col}" stroke-width="${2.5 * u}" points="${RES.pts.map(q => X(q.A).join(',')).join(' ')}"/>`;
    if ($('rvlines').checked && p.ICb) { const hit = q => [RES.fx, p.cp[1] + (q[1] - p.cp[1]) / (q[0] - p.cp[0]) * (RES.fx - p.cp[0])]; if (t.four) g += L(X(t.G1), X(p.ICb), '#c9a400', 1.5, `stroke-dasharray="${5 * u}"`) + L(X(t.G2), X(p.ICb), '#c9a400', 1.5, `stroke-dasharray="${5 * u}"`); g += L(X(p.cp), X(hit(p.ICb)), '#c9a400', 2, `stroke-dasharray="${10 * u} ${6 * u}"`); if (p.P) g += L(X(p.cp), X(hit(p.P)), '#e0475a', 2, `stroke-dasharray="${10 * u} ${6 * u}"`); g += `<circle cx="${X(p.ICb)[0]}" cy="${X(p.ICb)[1]}" r="${8 * u}" fill="#ffd84a" stroke="#101418" stroke-width="${2 * u}"/>` + T(X(p.ICb), 'IC') }
    const body = (arr, w) => { const q = arr.filter(Boolean).map(X); return q.length > 2 ? `<polygon points="${q.map(v => v.join(',')).join(' ')}" fill="${blue}" fill-opacity=".25" stroke="${blue}" stroke-width="${w * u}" stroke-linejoin="round"/>` : L(q[0], q[1], blue, w + 1) };
    g += body([t.G1, p.J1, ...(t.axle === 'crank' ? [p.A] : []), ...(t.shock === 'crank' ? [p.D] : [])], 6);
    if (t.four) { g += body([p.J1, p.J2, ...(t.axle === 'coupler' ? [p.A] : [])], 5); g += body([t.G2, p.J2, ...(t.shock === 'rocker' ? [p.D] : [])], 5) }
    g += L(X(RES.E), X(p.D), '#e8901a', 7) + L(X(RES.E), X([RES.E[0] + (p.D[0] - RES.E[0]) * .55, RES.E[1] + (p.D[1] - RES.E[1]) * .55]), '#e8901a', 16);
    const piv = [t.G1, p.J1, ...(t.four ? [p.J2, t.G2] : []), p.D, RES.E, p.A, [0, 0]];
    g += piv.map(q => { const v = X(q); return `<circle cx="${v[0]}" cy="${v[1]}" r="${6 * u}" fill="#fff" stroke="#101418" stroke-width="${2 * u}"/>` }).join('');
  } else {
    if (c.ok && R.px.A) { const rr = R.spec.rw / (c.sc || 1); g += `<circle cx="${R.px.A[0]}" cy="${R.px.A[1]}" r="${rr}" fill="none" stroke="#2f6fe0" stroke-width="${2 * u}" stroke-dasharray="${8 * u} ${6 * u}"/>` }
    if (c.ok && R.px.FA) { const rr = R.spec.rwf / (c.sc || 1); g += `<circle cx="${R.px.FA[0]}" cy="${R.px.FA[1]}" r="${rr}" fill="none" stroke="#2f6fe0" stroke-width="${2 * u}" stroke-dasharray="${8 * u} ${6 * u}"/>` }
    const P = R.px, ln = (a, b, col = '#2f6fe0', w = 3) => P[a] && P[b] ? L(P[a], P[b], col, w) : '';
    const links = { dual: [['G1', 'J1'], ['J1', 'J2'], ['J1', 'A'], ['J2', 'A'], ['G2', 'J2'], ['G2', 'D']], lsp: [['P', 'A'], [R.opts.concentric ? 'A' : 'J1', 'J2'], ['Q', 'J2'], ['Q', 'D']], horst: [['P', 'H'], ['H', 'A'], ['H', 'J2'], ['A', 'J2'], ['Q', 'J2'], ['Q', 'D']], sp: [['P', 'A'], ['P', 'D'], ['A', 'D']] }[R.type];
    if (R.type === 'dual' && R.opts.shockOn === 'lower') links[5] = ['G1', 'D'];
    g += links.map(([a, b]) => ln(a, b)).join('') + ln('E', 'D', '#e8901a', 6);
    for (const k of keys()) { const p = P[k]; if (!p) continue; const on = k === cur; g += `<g data-k="${k}" style="cursor:grab"><circle cx="${p[0]}" cy="${p[1]}" r="${(on ? 13 : 10) * u}" fill="${on ? '#e0475a' : '#fff'}" fill-opacity=".9" stroke="#101418" stroke-width="${2.5 * u}"/><circle cx="${p[0]}" cy="${p[1]}" r="${2 * u}" fill="#101418"/></g>` + T(p, k, on ? '#ffd5da' : '#fff') }
  }
  sv.innerHTML = g;
  $('rvhint').textContent = mode === 'anim' ? '' : cur ? `正在放置：${lbl(cur)[0]}（在照片上點一下）` : '點右側清單選擇要放置的點';
}
function svgPt(e) { const sv = $('rvsvg'), p = sv.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const q = p.matrixTransform(sv.getScreenCTM().inverse()); return [+q.x.toFixed(1), +q.y.toFixed(1)] }
let drag = null;
$('rvsvg').addEventListener('pointerdown', e => {
  if (mode !== 'edit') return; const g = e.target.closest('[data-k]');
  if (g) { drag = g.dataset.k; cur = drag; $('rvsvg').setPointerCapture(e.pointerId); renderPts(); draw(); return }
  if (cur) { R.px[cur] = svgPt(e); const ks = keys(), i = ks.indexOf(cur); cur = ks.slice(i + 1).find(k => !R.px[k]) || null; renderPts(); draw(); check(); save() }
});
$('rvsvg').addEventListener('pointermove', e => { if (drag) { R.px[drag] = svgPt(e); draw(); renderPts() } });
$('rvsvg').addEventListener('pointerup', () => { if (drag) { drag = null; check(); save() } });
// ---------- side panel ----------
function renderPanel() {
  $('rvtype').innerHTML = Object.entries(TYPES).map(([k, v]) => `<option value="${k}" ${k === R.type ? 'selected' : ''}>${v.name}</option>`).join('');
  let o = '';
  if (R.type === 'dual') o = `<div class="fld">避震器由哪支連桿驅動<select data-o="shockOn"><option value="upper" ${R.opts.shockOn !== 'lower' ? 'selected' : ''}>上連桿</option><option value="lower" ${R.opts.shockOn === 'lower' ? 'selected' : ''}>下連桿</option></select></div>`;
  if (R.type === 'lsp') o = `<label class="chk"><input type="checkbox" data-o="concentric" ${R.opts.concentric ? 'checked' : ''}> 同軸後軸 pivot</label>`;
  if (R.type === 'lsp' || R.type === 'horst') o += `<div class="fld">煞車卡鉗裝在<select data-o="brake"><option value="ss" ${R.opts.brake !== 'cs' ? 'selected' : ''}>Seatstay</option><option value="cs" ${R.opts.brake === 'cs' ? 'selected' : ''}>Chainstay</option></select></div>`;
  $('rvopts').innerHTML = o;
  $('rvspec').innerHTML = SPEC.map(([k, l, u]) => `<label class="fld">${l}（${u}）<input inputmode="decimal" data-s="${k}" value="${R.spec[k] ?? ''}"></label>`).join('') +
    `<label class="fld">設計目標<select data-s2="use">${Object.entries(EV.USES).map(([k, v]) => `<option value="${k}" ${R.use === k ? 'selected' : ''}>${v.name}</option>`).join('')}</select></label><label class="fld">避震器類型<select data-s2="spring"><option value="air" ${R.spring !== 'coil' ? 'selected' : ''}>氣壓</option><option value="coil" ${R.spring === 'coil' ? 'selected' : ''}>彈簧</option></select></label>`;
  renderPts(); $('rvai').textContent = R.note || '尚未辨識。';
}
function renderPts() {
  const c = calib();
  $('rvpts').innerHTML = keys().map(k => { const p = R.px[k], m = p && c.ok ? c.toMM(p) : null; return `<div class="pr" data-pk="${k}" aria-current="${k === cur}" role="button" tabindex="0"><i class="${p ? 'set' : ''}"></i><span>${esc(lbl(k)[0])}<br><small>${esc(lbl(k)[1])}</small></span><small>${m && k !== 'BB' ? `${m[0].toFixed(0)}, ${m[1].toFixed(0)}` : p ? '已放置' : '未放置'}</small><button type="button" data-clr="${k}" ${p ? '' : 'disabled'} style="min-height:32px;padding:0 8px" aria-label="移除">✕</button></div>` }).join('');
}
function check() {
  const c = calib(), m = model(), el = $('rvchk'); let t = '', bad = false;
  if (!c.ok) { t = '請先放置 BB、後軸 A、前軸 FA，用來換算比例。'; bad = true }
  else {
    const A = c.toMM(R.px.A), cs = Math.hypot(...A);
    if (!R.virtual) t += `比例 ${(c.sc).toFixed(2)} mm/px、校正角 ${(c.th * 180 / Math.PI).toFixed(1)}°。`;
    t += `照片量得 chainstay ${cs.toFixed(0)} mm、BB drop ${A[1].toFixed(0)} mm`;
    if (isFinite(R.spec.cs)) { const d = cs - R.spec.cs; t += `（規格 ${R.spec.cs}，差 ${d.toFixed(0)}）`; if (Math.abs(d) > 12) { t += '，差距偏大，請檢查軸心或軸距是否點準'; bad = true } }
    t += '。';
    if (!m) t += ' 還有點位未放置。';
  }
  el.textContent = t; el.className = 'msg ' + (bad ? 'err' : 'ok');
  $('rvrun').disabled = !m;
}
$('rvpts').addEventListener('click', e => { const x = e.target.closest('[data-clr]'); if (x) { delete R.px[x.dataset.clr]; cur = x.dataset.clr; } else { const r = e.target.closest('[data-pk]'); if (r) cur = r.dataset.pk } mode = 'edit'; $('rvanim').hidden = true; renderPts(); draw(); check(); save() });
$('rvtype').addEventListener('change', e => { R.type = e.target.value; cur = keys().find(k => !R.px[k]) || null; renderPanel(); draw(); check(); save() });
$('rvopts').addEventListener('change', e => { const k = e.target.dataset.o; if (!k) return; R.opts[k] = e.target.type === 'checkbox' ? e.target.checked : e.target.value; renderPanel(); draw(); check(); save() });
$('rvspec').addEventListener('change', e => { const k = e.target.dataset.s, k2 = e.target.dataset.s2; if (k) { const v = num(e.target.value); if (isFinite(v)) R.spec[k] = v; else e.target.value = R.spec[k] ?? '' } if (k2) R[k2] = e.target.value; renderPts(); draw(); check(); save(); if (mode === 'anim') run() });
// ---------- source ----------
function showSrc() { $('rvdropin').innerHTML = IMG ? `<img src="${IMG}" alt="已上傳照片"><br><span class="mut">點選可更換照片</span>` : '<b>拖放或點選上傳車款側視照片</b><br><span class="mut">JPG / PNG / WebP，照片只會在你按「AI 辨識」時傳給 Claude</span>' }
function loadFile(f) {
  if (!f || !/^image\//.test(f.type)) return; const fr = new FileReader();
  fr.onload = () => { const im = new Image(); im.onload = () => { const k = Math.min(1, 1600 / Math.max(im.width, im.height)), cv = document.createElement('canvas'); cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height); IMG = cv.toDataURL('image/jpeg', .86); R.img = IMG; R.iw = cv.width; R.ih = cv.height; R.virtual = false; R.px = {}; RES = null; showSrc(); start(); save() }; im.src = fr.result };
  fr.readAsDataURL(f);
}
$('rvfile').addEventListener('change', e => loadFile(e.target.files[0]));
const dz = $('rvdrop'); ['dragover', 'dragenter'].forEach(t => dz.addEventListener(t, e => { e.preventDefault(); dz.classList.add('over') })); ['dragleave', 'drop'].forEach(t => dz.addEventListener(t, () => dz.classList.remove('over')));
dz.addEventListener('drop', e => { e.preventDefault(); loadFile(e.dataTransfer.files[0]) });
function start() { $('rvwork').hidden = false; mode = 'edit'; $('rvanim').hidden = true; $('rvres').hidden = true; cur = keys().find(k => !R.px[k]) || null; renderPanel(); draw(); check() }
$('rvmanual').addEventListener('click', () => { if (!IMG) { R.virtual = true } start(); $('rvwork').scrollIntoView({ behavior: 'smooth' }) });
$('rvclear').addEventListener('click', () => { R.px = {}; R.note = ''; R.name = ''; IMG = null; R.img = null; R.virtual = true; RES = null; $('rvurl').value = ''; $('rvmodel').value = ''; showSrc(); $('rvwork').hidden = true; $('rvres').hidden = true; $('rvstat').textContent = ''; save() });
// ---------- AI ----------
const d2b = u => { const [h, b] = u.split(','), bin = atob(b), a = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i); return new Blob([a], { type: h.slice(5, h.indexOf(';')) }) };
const TDEF = { dual: 'G1=lower link frame pivot, J1=lower link rear pivot (on rear triangle), G2=upper link frame pivot, J2=upper link rear pivot (on seatstay), D=shock eye on the driving link, E=shock frame mount. opts.shockOn "upper"|"lower".', lsp: 'P=main pivot of the swingarm/chainstay, J1=seatstay lower pivot (same as A when concentric), J2=seatstay-to-rocker pivot, Q=rocker frame pivot, D=shock eye on rocker, E=shock frame mount. opts.concentric true|false, opts.brake "ss"|"cs".', horst: 'P=chainstay main pivot, H=Horst pivot (chainstay-seatstay, just ahead/below the axle), J2=seatstay-to-rocker pivot, Q=rocker frame pivot, D=shock eye on rocker, E=shock frame mount. opts.brake "ss"|"cs".', sp: 'P=main pivot, D=shock eye on the swingarm, E=shock frame mount.' };
async function ai() {
  const st = $('rvstat'), url = $('rvurl').value.trim(), mdl = $('rvmodel').value.trim();
  if (!IMG && !url && !mdl) { st.className = 'msg err'; st.textContent = '請上傳照片，或輸入網址／型號。'; return }
  try { sampleFn = sampleFn || (window.claude ? await claude.use('sample') : null) } catch (e) { sampleFn = null }
  if (!sampleFn) { st.className = 'msg err'; st.textContent = '這個檢視無法呼叫 Claude，請改用「手動標點」。'; return }
  const lim = await sampleFn.limits().catch(() => null), canImg = !!(lim && lim.images) && !!IMG;
  const prompt = `You are a senior bicycle suspension kinematics engineer. Reverse-engineer the rear suspension of a full-suspension mountain bike or eMTB.
Inputs:
- Model text: ${mdl || '(none)'}
- Product URL (text only; you cannot open it, use the URL words to identify the model): ${url || '(none)'}
- Side-view photo: ${canImg ? `attached (${R.iw}×${R.ih} px original; give image points as fractions 0..1 of width/height, origin top-left)` : 'none'}
Tasks:
1. Identify the bike (brand, model, year) as precisely as possible. If unsure, say so.
2. Classify the rear suspension into exactly one type: "dual" (two short links: Maestro, DW-link, VPP, Switch Infinity-like), "lsp" (linkage-driven single pivot, incl. concentric/split pivot), "horst" (Horst link / FSR four-bar), "sp" (single pivot, shock driven directly by swingarm).
3. Estimate published-style specs for size M: wheelbase, rear and front wheel radius (tyre outer diameter / 2, e.g. 29x2.5 ≈ 380, 27.5x2.5 ≈ 357), rear travel, shock eye-to-eye and stroke, chainstay length, BB drop (positive = BB below rear axle).
4. Give the key points. Always: BB (bottom bracket centre), A (rear axle), FA (front axle). Type points: ${Object.entries(TDEF).map(([k, v]) => `[${k}] ${v}`).join(' ')}
${canImg ? 'Use "coord":"image" and give every point as [x,y] fractions of the photo, located as precisely as you can on the visible hardware (bolts/bearing housings).' : 'Use "coord":"mm" with BB at origin, x positive toward the FRONT wheel, y positive up, at top-out (shock fully extended), consistent with your chainstay and BB drop.'}
Reply with ONLY one JSON object:
{"name":"...", "confidence":"high|medium|low", "type":"dual|lsp|horst|sp", "opts":{...}, "coord":"image|mm", "spec":{"wb":0,"rw":0,"rwf":0,"travel":0,"e2eN":0,"strokeN":0,"cs":0,"drop":0}, "points":{"BB":[0,0],"A":[0,0],"FA":[0,0], ...}, "note":"Traditional Chinese, 3-6 sentences: how you identified it, why this suspension type, which values are published vs estimated, main uncertainties"}`;
  const go = $('rvgo'); go.disabled = true; st.className = 'msg'; st.textContent = 'Claude 思考中…（含圖片約需 30–90 秒）';
  try {
    const j = await sampleFn.json(prompt, { images: canImg ? [d2b(IMG)] : undefined, modelTier: 'complex', onText: ({ text }) => { st.textContent = `Claude 正在撰寫結果…（${text.length} 字）` } });
    if (!j || !TYPES[j.type] || !j.points) throw { code: 'invalid_json' };
    R.type = j.type; R.opts = { shockOn: 'upper', concentric: true, brake: 'ss', ...(j.opts || {}) }; R.name = String(j.name || mdl || '未命名'); R.note = `${R.name}（信心：${j.confidence || '—'}）\n${j.note || ''}`;
    for (const k of Object.keys(R.spec)) if (j.spec && isFinite(+j.spec[k]) && +j.spec[k] > -500) R.spec[k] = +(+j.spec[k]).toFixed(1);
    R.px = {};
    const useImg = j.coord === 'image' && canImg;
    R.virtual = !useImg;
    for (const [k, v] of Object.entries(j.points)) if (Array.isArray(v) && isFinite(+v[0]) && isFinite(+v[1])) R.px[k] = useImg ? [+v[0] * R.iw, +v[1] * R.ih] : [+v[0] + VW / 2, VH * 0.62 - +v[1]];
    if (R.virtual) { R.px.BB = [VW / 2, VH * 0.62]; if (!R.px.FA && R.px.A) R.px.FA = [R.px.A[0] + R.spec.wb, R.px.A[1] - (R.spec.rwf - R.spec.rw)] }
    st.className = 'msg ok'; st.textContent = `已辨識為 ${R.name}（${TYPES[R.type].name}）。請在照片上拖曳校正點位，再產生動畫與曲線。`;
    save(); start(); $('rvwork').scrollIntoView({ behavior: 'smooth' });
  } catch (e) {
    st.className = 'msg err';
    st.textContent = { not_granted: '沒有取得使用 Claude 的許可，可改用「手動標點」。', rate_limited: '目前呼叫太頻繁，請稍後再試。', invalid_json: 'Claude 的回覆格式無法解析，請再試一次。', image_rejected: '這張照片無法使用，請換一張 JPG／PNG。', refused: 'Claude 無法處理這個輸入，請改用型號或手動標點。', sampling_disabled: '此帳號無法使用 Claude，請改用「手動標點」。' }[e && e.code] || '辨識失敗，請再試一次或改用「手動標點」。';
  } finally { go.disabled = false }
}
$('rvgo').addEventListener('click', ai);
// ---------- analysis ----------
function run() {
  const m = model(); if (!m) return; RES = WK.solve(m); $('rvres').hidden = false; $('rvname').textContent = R.name || '未命名車款';
  if (RES.err) { $('rvkpi').innerHTML = `<div class="msg err">⚠ ${esc(RES.err)}，請檢查點位。</div>`; $('rveval').innerHTML = ''; return }
  mode = 'anim'; $('rvanim').hidden = false; $('rvx').max = RES.T; rx = Math.min(rx, RES.T); $('rvx').value = rx;
  const P = RES.pts, p0 = P[0], pe = P[P.length - 1], sg = sagX(), ps = P[sg];
  $('rvkpi').innerHTML = (RES.warn.length ? `<div class="msg err" style="grid-column:1/-1">⚠ ${RES.warn.map(esc).join('；')}</div>` : '') + [['LR 起點 → 終點', `${p0.lr.toFixed(2)} → ${pe.lr.toFixed(2)}`, `漸進率 ${((p0.lr - pe.lr) / p0.lr * 100).toFixed(1)}%`, true], ['避震器（推算）', `${RES.e2e.toFixed(0)} × ${RES.stroke.toFixed(1)}`, `規格 ${R.spec.e2eN} × ${R.spec.strokeN}`], ['Sag 時 AS / AR', `${ps.as.toFixed(0)}% / ${ps.ar.toFixed(0)}%`, `sag ${R.spec.sag}% ＝ ${ps.x} mm`], ['Kickback', `${pe.kick.toFixed(1)}°`, `chain growth ${pe.growth.toFixed(1)} mm`]].map(([k, v, s, h]) => `<div class="${h ? 'hl' : ''}"><span>${k}</span><b>${v}</b><span>${s}</span></div>`).join('');
  let ta = {}; if (RES.t.four) { const ja = (a, b, c) => { const u = [a[0] - b[0], a[1] - b[1]], v = [c[0] - b[0], c[1] - b[1]], t = Math.acos(Math.max(-1, Math.min(1, (u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)))) * 180 / Math.PI; return Math.min(t, 180 - t) }; let b = { ta: 1e9 }; P.forEach(p => { const a1 = ja(RES.t.G1, p.J1, p.J2), a2 = ja(p.J1, p.J2, RES.t.G2); if (a1 < b.ta) b = { ta: a1, taAt: p.x, taWhere: 'J1 處' }; if (a2 < b.ta) b = { ta: a2, taAt: p.x, taWhere: 'J2 處' } }); ta = b }
  $('rveval').innerHTML = EV.html(EV.evaluate({ pts: P, T: RES.T, e2e: RES.e2e, stroke: RES.stroke, e2eN: R.spec.e2eN, strokeN: R.spec.strokeN, sagX: sg, type: R.type, use: R.use, spring: R.spring, gear: `${R.spec.cr}/${R.spec.cog}`, ...ta }));
  charts(); draw(); $('rvxv').textContent = rx + ' mm';
}
const sagX = () => { const t = RES.e2e - RES.stroke * R.spec.sag / 100, q = RES.pts.find(p => p.sl <= t); return q ? q.x : 0 };
const RC = {}, CH = [['r1', 'lr', 3], ['r2', 'as', 1], ['r3', 'ar', 1], ['r4', 'growth', 1], ['r5', 'path', 1]];
function series(key) { const out = []; if ($('rvcmpg') && $('rvcmpg').checked && window.__sim) { const g = window.__sim(); if (g) out.push({ name: g.name + '（GG）', color: '#7b8794', dash: '5 4', w: 1.6, pts: g.r.pts.map(q => [q.x, q[key]]) }) } if (RES && !RES.err) out.push({ name: R.name || '逆向車款', color: '#2f6fe0', w: 2.6, cur: true, pts: RES.pts.map(q => [q.x, q[key]]) }); return out }
function charts() {
  $('rvgear').textContent = `(${R.spec.cr}/${R.spec.cog})`;
  $('rvleg').innerHTML = series('lr').map(q => `<span><i style="border-color:${q.color};${q.dash ? 'border-top-style:dashed' : ''}"></i>${esc(q.name)}</span>`).join('') + `<label class="chk" style="min-height:0"><input type="checkbox" id="rvcmpg" ${R.cmpG ? 'checked' : ''}> 疊加 GG（連桿模擬分頁目前版本）</label>`;
  CH.forEach(([id, key, dp]) => {
    const s = $(id), W = s.clientWidth, H = s.clientHeight; if (!W) return; const ser = series(key); if (!ser.length) return;
    const ml = 46, mr = 12, mt = 22, mb = 30, pw = W - ml - mr, ph = H - mt - mb, xmax = Math.max(...ser.map(q => q.pts[q.pts.length - 1][0]));
    let ys = ser.flatMap(q => q.pts.map(p => p[1])).filter(isFinite), lo = Math.min(...ys), hi = Math.max(...ys), pad = (hi - lo) * .08 || 1; lo -= pad; hi += pad;
    const sx = v => ml + v / xmax * pw, sy = v => mt + (hi - v) / (hi - lo) * ph, st = Math.pow(10, Math.floor(Math.log10((hi - lo) / 6))), ys2 = [1, 2, 2.5, 5, 10].find(k => (hi - lo) / (st * k) <= (W < 520 ? 5 : 8)) * st;
    let g = ''; for (let y = Math.ceil(lo / ys2) * ys2; y <= hi; y += ys2) g += `<line x1="${ml}" x2="${W - mr}" y1="${sy(y)}" y2="${sy(y)}" stroke="var(--rule)"/><text x="${ml - 6}" y="${sy(y) + 4}" text-anchor="end" font-size="11" fill="var(--mut)">${+y.toFixed(3)}</text>`;
    for (let v = 0; v <= xmax; v += (W < 520 ? 50 : 25)) g += `<line x1="${sx(v)}" x2="${sx(v)}" y1="${mt}" y2="${H - mb}" stroke="var(--rule)"/><text x="${sx(v)}" y="${H - mb + 16}" text-anchor="middle" font-size="11" fill="var(--mut)">${v}</text>`;
    const sg = sagX(); g += `<line x1="${sx(sg)}" x2="${sx(sg)}" y1="${mt}" y2="${H - mb}" stroke="#e8901a" stroke-width="1.5" stroke-dasharray="6 4"/>`;
    ser.slice().reverse().forEach(q => g += `<polyline fill="none" stroke="${q.color}" stroke-width="${q.w}" ${q.dash ? `stroke-dasharray="${q.dash}"` : ''} points="${q.pts.filter(p => isFinite(p[1])).map(p => sx(p[0]).toFixed(1) + ',' + sy(p[1]).toFixed(1)).join(' ')}"/>`);
    g += `<g id="${id}d"></g>`; s.innerHTML = g; RC[id] = { sx, sy, mt, H, mb, W, ser, dp }; mark(id);
  });
}
function mark(id) { const c = RC[id], d = $(id + 'd'); if (!c || !d) return; const x = c.sx(rx); let g = `<line x1="${x}" x2="${x}" y1="${c.mt}" y2="${c.H - c.mb}" stroke="var(--ink)" stroke-width="1.5"/>`; c.ser.forEach(q => { const p = q.pts.find(p => p[0] >= rx); if (!p) return; const y = c.sy(p[1]); g += `<circle cx="${x}" cy="${y}" r="${q.cur ? 5 : 3.5}" fill="${q.color}" stroke="var(--bg)" stroke-width="1.5"/>`; if (q.cur) { const r = x < c.W - 90; g += `<text x="${r ? x + 9 : x - 9}" y="${y - 7}" text-anchor="${r ? 'start' : 'end'}" font-size="12" font-weight="700" fill="${q.color}" stroke="var(--bg)" stroke-width="3.5" paint-order="stroke">${p[1].toFixed(c.dp)}</text>` } }); const lx = Math.min(Math.max(x - 26, 0), c.W - 52); g += `<rect x="${lx}" y="${c.mt - 20}" width="52" height="18" rx="9" fill="var(--ink)"/><text x="${lx + 26}" y="${c.mt - 7}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--bg)">${rx} mm</text>`; d.innerHTML = g }
const step = () => { $('rvxv').textContent = rx + ' mm'; draw(); CH.forEach(([id]) => mark(id)) };
$('rvrun').addEventListener('click', () => { cur = null; run(); $('rvres').scrollIntoView({ behavior: 'smooth' }) });
$('rvx').addEventListener('input', e => { rx = +e.target.value; step() });
$('rvsag').addEventListener('click', () => { if (RES && !RES.err) { rx = sagX(); $('rvx').value = rx; step() } });
['rvlines', 'rvphoto'].forEach(i => $(i).addEventListener('change', draw));
$('rvleg').addEventListener('change', e => { if (e.target.id === 'rvcmpg') { R.cmpG = e.target.checked; save(); charts() } });
$('rvplay').addEventListener('click', () => { const b = $('rvplay'); if (tmr) { clearInterval(tmr); tmr = null; b.textContent = '▶ 播放'; return } if (!RES || RES.err) return; b.textContent = '❚❚ 暫停'; let dir = 1; tmr = setInterval(() => { if ($('view-reverse').hidden || mode !== 'anim') { clearInterval(tmr); tmr = null; b.textContent = '▶ 播放'; return } rx += dir * 2; if (rx >= RES.T) { rx = RES.T; dir = -1 } if (rx <= 0) { rx = 0; dir = 1 } $('rvx').value = rx; step() }, 40) });
$('rvtowiz').addEventListener('click', () => { const m = model(); if (!m) { $('rvchk').textContent = '請先放好所有點位。'; return } Z.load(m); location.hash = '#guide' });
const ro = new ResizeObserver(() => { if (!$('view-reverse').hidden && RES && !RES.err) charts() }); CH.forEach(([id]) => ro.observe($(id)));
window.__revRender = () => { showSrc(); if (Object.keys(R.px).length) { $('rvwork').hidden = false; renderPanel(); draw(); check() } };
$('rvmodel').value = R.name || '';
}
