// Rule-of-thumb engineering assessment of rear-suspension kinematics
const EV = (() => {
  const USES = {
    etrail: { name: 'Trail eMTB', asSag: [80, 110], prog: { air: [15, 30], coil: [22, 35] }, lr0: [2.4, 3.3], arSag: [50, 90], kick: [10, 18] },
    eenduro: { name: 'Enduro eMTB', asSag: [75, 110], prog: { air: [18, 33], coil: [25, 40] }, lr0: [2.4, 3.4], arSag: [45, 85], kick: [10, 20] },
    trail: { name: 'Trail MTB', asSag: [95, 125], prog: { air: [12, 28], coil: [20, 35] }, lr0: [2.3, 3.2], arSag: [50, 95], kick: [10, 18] },
    enduro: { name: 'Enduro MTB', asSag: [90, 120], prog: { air: [15, 30], coil: [22, 38] }, lr0: [2.3, 3.3], arSag: [45, 90], kick: [12, 20] }
  };
  const TIP = {
    prog: { dual: '調整驅動避震器那支連桿的三角形（夾角或邊長），讓行程後段避震器力臂變短；或移動避震器車架端 E。', lsp: '加大 rocker 上 D 點相對 J2 的夾角，或移動車架端 E，讓行程末段避震器軸線更靠近 rocker pivot Q。', horst: '加大 rocker 上 D 點相對 J2 的夾角，或移動車架端 E，讓行程末段避震器軸線更靠近 rocker pivot Q。', sp: '直推單樞紐的漸進率主要由 D、E 與主樞紐的相對位置決定；把 D 往主樞紐方向移、或讓避震器在 top-out 時更垂直於擺臂，可增加漸進率。' },
    as: { dual: 'Anti-squat 由後三角瞬心（上下連桿延長線交點）高度決定：提高瞬心會增加 anti-squat，可調整下連桿角度或長度。', lsp: '單樞紐的 anti-squat 主要由主樞紐 P 的高度決定：P 每提高 10 mm，sag 時 anti-squat 約增加 15–25%（36/21，視軸距與重心而定）。', horst: 'Horst 四連桿的 anti-squat 由 chainstay 瞬心決定，主要看主樞紐 P 與 Horst pivot H 的位置；提高 P 會增加 anti-squat。', sp: '單樞紐的 anti-squat 完全由主樞紐 P 的高度決定：P 每提高 10 mm，sag 時 anti-squat 約增加 15–25%（36/21，視軸距與重心而定）。' },
    ar: { dual: 'Anti-rise 由後三角瞬心與後輪接地點連線決定；瞬心往前、往下移會降低 anti-rise。', lsp: '煞車在 seatstay 時，anti-rise 由 seatstay 與 rocker 延長線的交點決定，可調整 J2、Q；煞車在 chainstay 時由主樞紐決定。', horst: '煞車在 seatstay 時，anti-rise 由 seatstay 與 rocker 延長線的交點決定，可調整 J2、Q。', sp: '單樞紐的 anti-rise 與主樞紐 P 綁在一起，無法獨立調整；若需要更低可考慮浮動煞車座或改用四連桿。' }
  };
  const lvl = (v, [a, b], soft = 0.15) => v >= a && v <= b ? 'ok' : (v >= a - (b - a) * soft - 5 && v <= b + (b - a) * soft + 5 ? 'note' : 'warn');
  function evaluate(d) {
    const U = USES[d.use] || USES.etrail, P = d.pts, n = P.length - 1, p0 = P[0], pe = P[n], ps = P[Math.min(n, d.sagX)] || p0, out = [];
    const prog = (p0.lr - pe.lr) / p0.lr * 100, pr = U.prog[d.spring] || U.prog.air;
    const push = (group, title, value, target, level, text, tip) => out.push({ group, title, value, target, level, text, tip });
    // --- leverage ---
    let l = lvl(prog, pr, 0.2);
    push('避震手感', 'LR 漸進率', prog.toFixed(1) + '%', `${pr[0]}–${pr[1]}%（${U.name}・${d.spring === 'coil' ? '彈簧' : '氣壓'}避震器）`, l,
      prog < pr[0] ? '漸進不足，行程後段支撐偏弱、較容易觸底；氣壓避震器需要較多 token 補償，彈簧避震器尤其不適合。' : prog > pr[1] ? '漸進偏多，後段會很硬、不容易用完行程；氣壓避震器 token 要減少，前段可能顯得太軟。' : '漸進率落在目標範圍，搭配一般氣室設定即可兼顧前段靈敏與後段支撐。',
      l === 'ok' ? '' : TIP.prog[d.type]);
    l = lvl(p0.lr, U.lr0, 0.25);
    push('避震手感', 'LR 起點', p0.lr.toFixed(2), `${U.lr0[0]}–${U.lr0[1]}`, l,
      p0.lr > U.lr0[1] ? 'LR 起點偏高，避震器需要較高氣壓，密封摩擦與起始阻力對小震動的影響會被放大。' : p0.lr < U.lr0[0] ? 'LR 起點偏低，同樣行程需要較長 stroke 的避震器。' : 'LR 起點適中，避震器工作壓力在常見範圍。', l === 'ok' ? '' : TIP.prog[d.type]);
    let reg = 0; for (let i = 1; i <= n; i++) if (P[i].lr > P[i - 1].lr + 1e-4) reg++;
    const mid = Math.round(n * .6), endDrop = (P[mid].lr - pe.lr) / P[mid].lr * 100, early = (p0.lr - P[Math.round(n * .4)].lr) / p0.lr * 100;
    l = reg > n * 0.1 ? 'warn' : reg > 2 ? 'note' : (endDrop < early * 0.35 && d.spring === 'coil') ? 'note' : 'ok';
    push('避震手感', 'LR 曲線形狀', reg ? `${reg} mm 區段 LR 上升` : (endDrop < early * 0.35 ? '後段趨平' : '持續下降'), '全行程單調下降', l,
      reg ? '有 LR 上升（退化）區段，避震器在該段會變軟，可能出現中段塌陷或觸底。' : endDrop < early * 0.35 ? `前 40% 行程 LR 下降 ${early.toFixed(1)}%，最後 40% 只下降 ${endDrop.toFixed(1)}%，後段支撐要靠避震器氣室；搭配氣壓避震器沒問題，搭配彈簧避震器需留意觸底。` : '曲線平順單調下降，沒有退化區段。', l === 'ok' ? '' : TIP.prog[d.type]);
    // --- shock usage ---
    if (isFinite(d.strokeN) && d.strokeN > 0) {
      const ds = d.stroke - d.strokeN;
      l = ds > 0.5 ? 'warn' : ds < -3 ? 'note' : 'ok';
      push('避震器搭配', 'Stroke 使用量', `${d.stroke.toFixed(1)} / ${d.strokeN} mm`, '≤ 規格，差距 3 mm 內', l,
        ds > 0.5 ? `需要的 stroke 比規格多 ${ds.toFixed(1)} mm，避震器會在達到設計行程前觸底（實際行程約 ${(d.T * d.strokeN / d.stroke).toFixed(0)} mm）。` : ds < -3 ? `還有 ${(-ds).toFixed(1)} mm stroke 沒用到，可以增加行程或改用較短 stroke 的避震器。` : '避震器 stroke 與設計行程吻合。',
        ds > 0.5 ? '降低整體 LR（D 點離 rocker pivot 遠一些）或縮小設計行程。' : '');
    }
    if (isFinite(d.e2eN) && d.e2eN > 0) {
      const de = d.e2e - d.e2eN; l = Math.abs(de) > 2 ? 'warn' : Math.abs(de) > 0.5 ? 'note' : 'ok';
      push('避震器搭配', 'Eye-to-eye', `${d.e2e.toFixed(1)} / ${d.e2eN} mm`, '與規格差 0.5 mm 內', l,
        Math.abs(de) > 0.5 ? `座標算出的全長與避震器規格差 ${de.toFixed(1)} mm，實車 top-out 姿態會不同，所有曲線都會偏移。` : '座標與避震器規格一致。', Math.abs(de) > 0.5 ? '微調 D 或 E 的位置，讓 top-out 時兩點距離等於避震器全長。' : '');
    }
    // --- pedalling ---
    l = lvl(ps.as, U.asSag, 0.2);
    push('踩踏', `Anti-squat @sag（${d.gear}）`, ps.as.toFixed(0) + '%', `${U.asSag[0]}–${U.asSag[1]}%`, l,
      ps.as < U.asSag[0] ? '踩踏時懸吊下沉（pedal bob）會比較明顯；eMTB 有電機輔助較能接受，但站立衝刺會感覺軟。' : ps.as > U.asSag[1] ? '踩踏時懸吊會被拉伸、變硬，坐姿爬坡效率好，但顛簸路面循跡與小震動吸收會變差。' : '踩踏支撐適中，兼顧效率與循跡。', l === 'ok' ? '' : TIP.as[d.type]);
    const dAS = pe.as - ps.as; l = dAS > 25 ? 'note' : 'ok';
    push('踩踏', 'Anti-squat 走勢（sag → 全行程）', `${ps.as.toFixed(0)}% → ${pe.as.toFixed(0)}%`, 'sag 後持平或下降', l,
      dAS > 25 ? '深行程 anti-squat 回升，大衝擊時鏈條拉力會抵抗壓縮、增加 pedal kickback。' : dAS < -30 ? '深行程 anti-squat 明顯下降，大衝擊時懸吊更自由、kickback 較小，但深行程踩踏會較軟。' : 'sag 之後 anti-squat 變化不大。', l === 'ok' ? '' : TIP.as[d.type]);
    l = pe.kick <= U.kick[0] ? 'ok' : pe.kick <= U.kick[1] ? 'note' : 'warn';
    push('踩踏', `Pedal kickback（全行程，${d.gear}）`, `${pe.kick.toFixed(1)}°`, `≤ ${U.kick[0]}° 良好、≤ ${U.kick[1]}° 可接受`, l,
      `全行程 chain growth ${pe.growth.toFixed(1)} mm。` + (l === 'ok' ? 'kickback 小，大衝擊時踏板回踢感不明顯。' : l === 'note' ? 'kickback 中等，連續大衝擊時會感覺到踏板回踢；eMTB 若有花鼓棘輪延遲或電機 freewheel 可部分吸收。' : 'kickback 偏大，大落差時踏板回踢明顯，也會影響懸吊動作。'), l === 'ok' ? '' : '降低深行程的 anti-squat（瞬心或主樞紐往鏈條上鏈段靠近）可減少 chain growth。');
    // --- braking ---
    l = lvl(ps.ar, U.arSag, 0.2);
    push('煞車', 'Anti-rise @sag', ps.ar.toFixed(0) + '%', `${U.arSag[0]}–${U.arSag[1]}%`, l,
      ps.ar < U.arSag[0] ? '煞車時後懸吊會伸展（車尾抬起），重心前移、前叉下沉較多。' : ps.ar > U.arSag[1] ? '煞車時後懸吊被壓縮變硬，煞車中的循跡與顛簸吸收會變差。' : '煞車時懸吊仍能自由動作，車身姿態穩定。', l === 'ok' ? '' : TIP.ar[d.type]);
    const ars = P.map(p => p.ar), arR = Math.max(...ars) - Math.min(...ars); l = arR > 25 ? 'note' : 'ok';
    push('煞車', 'Anti-rise 變化量', arR.toFixed(1) + '%', '≤ 25%', l, l === 'ok' ? '全行程 anti-rise 變化小，煞車手感一致。' : '全行程 anti-rise 變化大，不同壓縮深度下煞車手感會不一致。', l === 'ok' ? '' : TIP.ar[d.type]);
    // --- axle path ---
    const minPath = Math.min(...P.map(p => p.path));
    l = ps.path > 5 ? 'note' : 'ok';
    push('後輪軌跡', '後軸水平位移', `sag ${ps.path.toFixed(1)}／全程 ${pe.path.toFixed(1)} mm`, 'sag 前略向後', l,
      ps.path <= 0 ? `到 sag 前後軸往後移 ${(-ps.path).toFixed(1)} mm，遇到方形衝擊時較容易越過。` : '到 sag 前後軸已往前移，方形衝擊時較容易被頂住。', l === 'ok' ? '' : '提高主樞紐或瞬心可讓前段軌跡更向後，但會同時增加 anti-squat 與 kickback。');
    // --- linkage health ---
    if (d.ta && isFinite(d.ta)) {
      l = d.ta >= 35 ? 'ok' : d.ta >= 25 ? 'note' : 'warn';
      push('連桿健康度', '最小傳動角', `${d.ta.toFixed(0)}°（${d.taWhere || ''}${isFinite(d.taAt) ? `，${d.taAt} mm 行程` : ''}）`, '≥ 35° 良好、≥ 25° 可接受', l,
        l === 'ok' ? '連桿全行程傳動角足夠，pivot 受力與軸承負荷合理。' : '傳動角偏小，接近死點（toggle），該段 pivot 受力與軸承負荷會急遽增加，對製造公差與連桿彈性變形也很敏感。', l === 'ok' ? '' : '調整連桿長度或 pivot 位置，讓該處兩支桿件在全行程中保持接近垂直；短連桿設計在觸底附近常見 25–35°，需在 FEA 中確認 pivot 負荷。');
    }
    const sr = sram(d); sr.items.forEach(i => out.push(i));
    const cnt = { ok: 0, note: 0, warn: 0 }; out.forEach(o => cnt[o.level]++);
    return { items: out, cnt, use: U.name, sram: sr };
  }
  // SRAM / RockShox frame leverage check (from SRAM 計算表.xlsx)
  function sram(d) {
    const P = d.pts, T = d.T, at = f => P[Math.min(P.length - 1, Math.round(f * T))].lr;
    const stroke = isFinite(d.strokeN) && d.strokeN > 0 ? d.strokeN : d.stroke, avg = T / stroke;
    const l0 = at(0), l30 = at(.3), l95 = at(.95), c1 = (l0 - l30) / l0 * 100, c2 = (l30 - l95) / l30 * 100, G = 'SRAM 檢核（附件計算表）', items = [];
    const f = v => (v >= 0 ? '+' : '') + v.toFixed(1) + '%';
    items.push({ group: G, title: '平均槓桿比（行程 ÷ stroke）', value: `${avg.toFixed(2)}（${T} ÷ ${stroke.toFixed(1)}）`, target: '2.1–3.0', level: avg > 3 || avg < 2.1 ? 'warn' : 'ok',
      text: avg > 3 ? '平均 LR > 3.0：避震器可能無法提供足夠的阻尼。' : avg < 2.1 ? '平均 LR < 2.1：彈簧系統的摩擦問題會比較難避免。' : '平均 LR 在 SRAM 建議的 2.1–3.0 之間。', tip: avg > 3 ? '改用較長 stroke 的避震器，或降低整體 LR。' : avg < 2.1 ? '改用較短 stroke 的避震器，或提高整體 LR。' : '' });
    items.push({ group: G, title: '0% → 30% 行程 LR 變化', value: `${f(c1)}（${l0.toFixed(3)} → ${l30.toFixed(3)}）`, target: '−10% ～ +20%', level: c1 > 20 || c1 < -10 ? 'warn' : 'ok',
      text: c1 > 20 ? '變化 > 20%：行程開頭會感覺失控；有些設計刻意這樣做，讓車子感覺柔軟（plush）。' : c1 < -10 ? '變化 < −10%：行程開頭會感覺不必要地硬；有些設計刻意這樣做，營造「有效率」的踩踏感。' : '行程前段 LR 變化在 SRAM 建議範圍內。', tip: c1 > 20 || c1 < -10 ? '調整前 30% 行程的 LR 斜率（驅動避震器那支連桿的起始角度）。' : '' });
    const lv2 = c2 > 15 || c2 < -3 ? 'warn' : c2 < 0 ? 'note' : 'ok';
    items.push({ group: G, title: '30% → 95% 行程 LR 變化', value: `${f(c2)}（${l30.toFixed(3)} → ${l95.toFixed(3)}）`, target: '0% ～ +15%（圖表下限 −3%）', level: lv2,
      text: c2 > 15 ? '變化 > 15%：必須使用 SRAM 最大容積的空氣彈簧，仍可能難以用完行程；有些設計刻意這樣做，營造「無底感」。' : c2 < 0 ? '變化 < 0%：只能使用最小容積的空氣彈簧，可能難以抵抗觸底。' : '行程中後段 LR 變化在 SRAM 建議範圍內，可使用一般容積的空氣彈簧。', tip: lv2 === 'ok' ? '' : '調整行程後段的 LR 斜率（rocker 或驅動連桿在末段的力臂）。' });
    // envelope (SRAM sheet: bounds anchored at the 30 % LR, linear 0–30 % and 30–95 %)
    const most = [[0, l30 * 1.2], [30, l30], [95, l30 * 0.85]], least = [[0, l30 * 0.9], [30, l30], [95, l30 * 1.03]];
    return { items, avg, l0, l30, l95, c1, c2, most, least, curve: P.map(p => [p.x / T * 100, p.lr]) };
  }
  function sramSvg(s) {
    const W = 640, H = 280, ml = 44, mr = 14, mt = 14, mb = 34, ys = [...s.most, ...s.least, ...s.curve].map(p => p[1]);
    let lo = Math.min(...ys), hi = Math.max(...ys); const pad = (hi - lo) * .08; lo -= pad; hi += pad;
    const X = v => ml + v / 100 * (W - ml - mr), Y = v => mt + (hi - v) / (hi - lo) * (H - mt - mb), pl = a => a.map(p => X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join(' ');
    const st = Math.pow(10, Math.floor(Math.log10((hi - lo) / 5))), stp = [1, 2, 2.5, 5, 10].find(k => (hi - lo) / (st * k) <= 6) * st;
    let g = '';
    for (let y = Math.ceil(lo / stp) * stp; y <= hi; y += stp) g += `<line x1="${ml}" x2="${W - mr}" y1="${Y(y)}" y2="${Y(y)}" stroke="var(--rule)"/><text x="${ml - 6}" y="${Y(y) + 4}" text-anchor="end" font-size="11" fill="var(--mut)">${+y.toFixed(2)}</text>`;
    for (let x = 0; x <= 100; x += 10) g += `<line x1="${X(x)}" x2="${X(x)}" y1="${mt}" y2="${H - mb}" stroke="var(--rule)"/><text x="${X(x)}" y="${H - mb + 15}" text-anchor="middle" font-size="11" fill="var(--mut)">${x}%</text>`;
    g += `<polygon points="${pl(s.most)} ${pl(s.least.slice().reverse())}" fill="#1b9e77" opacity=".12"/>`;
    g += `<polyline points="${pl(s.most)}" fill="none" stroke="#1b9e77" stroke-width="1.6" stroke-dasharray="6 4"/><polyline points="${pl(s.least)}" fill="none" stroke="#d98e04" stroke-width="1.6" stroke-dasharray="6 4"/>`;
    g += `<polyline points="${pl(s.curve)}" fill="none" stroke="#2f6fe0" stroke-width="2.6"/>`;
    g += [[0, s.l0], [30, s.l30], [95, s.l95]].map(([x, y]) => `<circle cx="${X(x)}" cy="${Y(y)}" r="4.5" fill="#2f6fe0" stroke="var(--bg)" stroke-width="1.5"/>`).join('');
    g += `<text x="${W - mr}" y="${H - 3}" text-anchor="end" font-size="11" fill="var(--mut)">wheel travel [%]</text>`;
    return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;max-width:760px;display:block" role="img" aria-label="SRAM 槓桿比包絡線">${g}</svg>
<div class="legend" style="margin:6px 0 0"><span><i style="border-color:#2f6fe0"></i>本車 LR</span><span><i style="border-color:#1b9e77;border-top-style:dashed"></i>最漸進界線（0–30%：+20%、30–95%：+15%）</span><span><i style="border-color:#d98e04;border-top-style:dashed"></i>最不漸進界線（0–30%：−10%、30–95%：−3%）</span></div>`;
  }
  const C = { ok: ['#1b9e77', '良好'], note: ['#d98e04', '注意'], warn: ['#d6336c', '警告'] };
  function html(res) {
    const groups = [...new Set(res.items.map(i => i.group))];
    const head = `<div class="evsum"><span><i style="background:${C.ok[0]}"></i>良好 ${res.cnt.ok}</span><span><i style="background:${C.note[0]}"></i>注意 ${res.cnt.note}</span><span><i style="background:${C.warn[0]}"></i>警告 ${res.cnt.warn}</span><span class="mut">判準：${res.use}</span></div>`;
    return head + groups.map(g => `<h4 class="evg">${g}</h4>${g.startsWith('SRAM') && res.sram ? `<div class="mut" style="font-size:13px;margin:-4px 0 8px">依 SRAM 車架槓桿比計算表：以 30% 行程的 LR 為基準，0–30% 與 30–95% 兩段的變化需落在綠色包絡範圍內；平均 LR = 行程 ÷ 避震器 stroke。</div>${sramSvg(res.sram)}<div style="height:12px"></div>` : ''}<div class="evl">` + res.items.filter(i => i.group === g).map(i => `<div class="evi ev-${i.level}"><div class="evh"><b>${i.title}</b><span class="evb" style="background:${C[i.level][0]}">${C[i.level][1]}</span></div><div class="evv">${i.value}<span>目標 ${i.target}</span></div><p>${i.text}</p>${i.tip ? `<p class="evt">調整方向：${i.tip}</p>` : ''}</div>`).join('') + '</div>').join('');
  }
  return { evaluate, USES, html, sram };
})();
if (typeof module !== 'undefined') module.exports = EV;
