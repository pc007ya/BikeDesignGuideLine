window.BIKE_GUIDE_VIEWS = window.BIKE_GUIDE_VIEWS || {};

window.BIKE_GUIDE_VIEWS.calculators = (function () {
  // Official Gates CDX CenterTrack 11 mm pitch belt catalog (Gates Technical Manual p.47)
  const GATES_BELTS = [
    108, 111, 113, 115, 118, 120, 122, 125, 128, 130, 132, 137, 143, 151, 158, 166, 168, 174
  ];

  // Official Gates CDX catalog standard tooth counts (p.32-45)
  const STD_FRONT_CDX = [32, 39, 42, 46, 48, 50, 55, 60, 63];
  const HUB_SPECS = {
    rohloff: {
      name: 'Rohloff Speedhub 500/14',
      minMult: 0.279,
      maxMult: 1.467,
      rangePct: '526%',
      maxInputNm: 130,
      minRatio: 1.9,
      heavyRatio: 2.5,
      beltline: '54.7 mm (135/142) / 51.7 mm (148)',
      stdRear: [19, 20, 22, 24],
      snubberRequired: true,
      note: '原廠強制要求加裝 Snubber（1.0–1.5 mm 間隙）；Splined 飛輪最大 22T，螺牙式可至 24T。'
    },
    enviolo: {
      name: 'Enviolo HD / Heavy Duty (380%)',
      minMult: 0.5,
      maxMult: 1.9,
      rangePct: '380%',
      maxInputNm: 100,
      minRatio: 1.8,
      heavyRatio: 2.1,
      beltline: '45.5 mm (135/142) / 48.7 mm (Boost 148)',
      stdRear: [22, 24, 26, 28],
      snubberRequired: false,
      note: '峰值輸入扭力上限 100 Nm（Extreme 可至 100 Nm 連續）；高扭中置馬達強烈建議加裝 Snubber。'
    },
    alfine11: {
      name: 'Shimano Alfine 11 (SG-S700)',
      minMult: 0.527,
      maxMult: 2.153,
      rangePct: '409%',
      maxInputNm: 50,
      minRatio: 1.8,
      heavyRatio: 2.0,
      beltline: '45.5 mm (XMN-U) / 41.7 mm (Di2)',
      stdRear: [22, 24, 26, 28],
      snubberRequired: false,
      note: '油浴式輕量內變，僅適用人力車或輕量電輔（≤ 50 Nm），嚴禁搭配 85–120 Nm 高扭馬達！'
    },
    alfine8: {
      name: 'Shimano Alfine / Nexus 8',
      minMult: 0.527,
      maxMult: 1.615,
      rangePct: '307%',
      maxInputNm: 60,
      minRatio: 2.0,
      heavyRatio: 2.1,
      beltline: '45.5 mm (XMN-U) / 41.7 mm (Di2)',
      stdRear: [22, 24, 26, 28],
      snubberRequired: false,
      note: '適用都會/輕量電輔（≤ 60 Nm）；搭配 85+ Nm 馬達有內部棘爪斷裂風險。'
    },
    inter5e: {
      name: 'Shimano Nexus Inter-5E (E-Bike 專用)',
      minMult: 1.0,
      maxMult: 2.63,
      rangePct: '263%',
      maxInputNm: 85,
      minRatio: 1.4,
      heavyRatio: 1.6,
      beltline: '45.5 mm (YMN-U) / 41.7 mm (Di2)',
      stdRear: [28, 32],
      snubberRequired: false,
      note: 'E-Bike 專用加強內變，僅支援 6-Lobe YMN 28T/32T 後皮帶輪（1 檔即為 1:1 直驅）。'
    },
    singlespeed: {
      name: '單速花鼓 / 9-Spline (1:1 直驅)',
      minMult: 1.0,
      maxMult: 1.0,
      rangePct: '100%',
      maxInputNm: 250,
      minRatio: 1.0,
      heavyRatio: 1.0,
      beltline: '45–55 mm (依墊片微調)',
      stdRear: [19, 20, 21, 22, 23, 24, 26, 28, 30, 32, 34, 39],
      snubberRequired: false,
      note: '單速棘輪結構最耐衝擊；透過墊片可輕鬆對齊 DJI Avinox 55 mm Chainline。'
    }
  };

  const WHEEL_PRESETS = [
    { label: '700 × 28c (Road · Ø678 mm)', dia: 678, width: 28, bsd: 622 },
    { label: '700 × 38c (Urban · Ø698 mm)', dia: 698, width: 38, bsd: 622 },
    { label: '700 × 45c (Gravel · Ø712 mm)', dia: 712, width: 45, bsd: 622 },
    { label: '700 × 50c / 28" Trekking (Ø722 mm)', dia: 722, width: 50, bsd: 622 },
    { label: '27.5 × 2.4" (650B MTB · Ø706 mm)', dia: 706, width: 61, bsd: 584 },
    { label: '29 × 2.25" (XC / E-SUV · Ø736 mm)', dia: 736, width: 57, bsd: 622 },
    { label: '29 × 2.4" (MTB / E-MTB · Ø744 mm)', dia: 744, width: 61, bsd: 622 },
    { label: '29 × 2.6" (Enduro / E-MTB · Ø754 mm)', dia: 754, width: 66, bsd: 622 }
  ];

  const DROPOUT_TYPES = {
    sliding: {
      name: 'Sliding Dropout（垂直滑動勾爪）',
      minInstallRetract: 10.0,
      minTensionExtend: 2.0,
      axleDia: 12,
      brakeIntegrated: true,
      snubberMovesWithAxle: true,
      note: '推薦首選！煞車座與勾爪一體滑動、免重調碟煞、拆輪免重調皮帶張力；Snubber 直接鎖在滑動塊即可隨軸連動。'
    },
    horizontal: {
      name: 'Horizontal Dropout（水平勾爪 / 後開槽）',
      minInstallRetract: 10.0,
      minTensionExtend: 2.0,
      axleDia: 10,
      brakeIntegrated: false,
      snubberMovesWithAxle: false,
      note: 'Gates 第 8 頁標註非理想方案：每次拆後輪須重新對正輪組與張力、碟煞卡鉗須開長槽或重調、且高扭 E-Bike 強制加裝雙側止退張力頂絲（Chain Tug），禁止單靠 5 mm 快拆！'
    },
    ebb: {
      name: 'EBB（偏心五通 Eccentric BB）',
      minInstallRetract: 10.0,
      minTensionExtend: 2.0,
      axleDia: 0,
      brakeIntegrated: true,
      snubberMovesWithAxle: true,
      note: '後三角可維持高剛性垂直固定勾爪；但常見 EBB 偏心距 ±6–8 mm（最大行程約 12–16 mm），須精準挑選皮帶齒數，幾乎無法跨齒比共用，且會微調座高與五通下沉量（BB Drop）。'
    }
  };

  function calcTrail(diaMm, htaDeg, offsetMm) {
    const r = diaMm / 2;
    const rad = (htaDeg * Math.PI) / 180;
    const trail = (r * Math.cos(rad) - offsetMm) / Math.sin(rad);
    const mechTrail = trail * Math.sin(rad);
    const wheelFlop = trail * Math.sin(rad) * Math.cos(rad);
    return { trail, mechTrail, wheelFlop };
  }

  function trailFeel(t) {
    if (t < 54) return '極敏捷 / 偏神經質（低速靈活，高速需專注控車）';
    if (t < 66) return '標準公路/競速靈敏區間 (Road / Fast Gravel)';
    if (t < 90) return '穩健平衡區間 (Gravel / Urban / E-Trekking)';
    if (t < 115) return '高穩定越野區間 (XC / Trail MTB)';
    return '極高穩定下坡區間 (Enduro / E-MTB，陡降信心極強)';
  }

  function gatesCenterDistance(beltTeeth, frontT, rearT) {
    // Exact 11 mm pitch belt center-to-center distance formula
    const P = 11;
    const b = beltTeeth - (frontT + rearT) / 2;
    const diff = frontT - rearT;
    const disc = b * b - (2 * diff * diff) / (Math.PI * Math.PI);
    if (disc <= 0) return null;
    return (P / 4) * (b + Math.sqrt(disc));
  }

  function sprocketPitchDia(t) {
    return (11 * t) / Math.PI;
  }

  function sprocketToothOD(t) {
    // Verified across Gates Technical Manual p.36-45 (matches 19T-63T within ±0.1 mm)
    return (11 * t) / Math.PI - 1.8;
  }

  function rearWrapInfo(frontT, rearT, rcMm) {
    const rF = sprocketPitchDia(frontT) / 2;
    const rR = sprocketPitchDia(rearT) / 2;
    const sinArg = Math.min(0.999, Math.max(-0.999, (rF - rR) / rcMm));
    const wrapDeg = 180 - (2 * Math.asin(sinArg) * 180) / Math.PI;
    const teethInMesh = (rearT * wrapDeg) / 360;
    return { wrapDeg, teethInMesh };
  }

  function buildBeltGeometrySvg(params) {
    const {
      frontT, rearT, beltT, rcNominal, rcMin, rcMax,
      dropoutType, tireDia, seatTubeDia, snubberGap, snubberRollerDia,
      dualRearT, dualRcMin, dualRcMax, tireClearAtMin
    } = params;

    // SVG coordinate system: Rear axle (nominal) on left, BB/Front sprocket on right
    const W = 780;
    const H = 282;
    const scale = 0.62; // px per mm
    const bbX = 560;
    const bbY = 148;
    const rearNomX = bbX - rcNominal * scale;
    const rearMinX = bbX - rcMin * scale;
    const rearMaxX = bbX - rcMax * scale;
    const rF = (sprocketPitchDia(frontT) / 2) * scale;
    const rR = (sprocketPitchDia(rearT) / 2) * scale;
    const rF_od = (sprocketToothOD(frontT) / 2) * scale;
    const rR_od = (sprocketToothOD(rearT) / 2) * scale;

    // Belt tangent lines
    const dx = bbX - rearNomX;
    const sinA = Math.min(0.9, Math.max(-0.9, (rF - rR) / dx));
    const cosA = Math.sqrt(1 - sinA * sinA);
    const topX1 = rearNomX - rR * sinA;
    const topY1 = bbY - rR * cosA;
    const topX2 = bbX - rF * sinA;
    const topY2 = bbY - rF * cosA;
    const botX1 = rearNomX - rR * sinA;
    const botY1 = bbY + rR * cosA;
    const botX2 = bbX - rF * sinA;
    const botY2 = bbY + rF * cosA;

    // Snubber roller position (under slack side)
    const beltBackingPx = 1.5 * scale;
    const gapPx = snubberGap * scale;
    const snubR = Math.max(6.5, (snubberRollerDia / 2) * scale);
    const snubDist = rR + beltBackingPx + gapPx + snubR + 1.5;
    const snubAng = (78 * Math.PI) / 180;
    const snubX = rearNomX + Math.cos(snubAng) * snubDist;
    const snubY = bbY + Math.sin(snubAng) * snubDist;

    // Seat tube / BB vertical reference and retracted tire edge
    const tireR = (tireDia / 2) * scale;
    const seatTubeEdgeX = bbX - (seatTubeDia / 2) * scale;
    const effectiveMinX = dualRcMin ? Math.max(rearMinX, bbX - dualRcMin * scale) : rearMinX;
    const tireEdgeAtMinX = effectiveMinX + tireR;
    const tireConflict = tireClearAtMin < 6;

    // Slot visual rectangle
    const slotLeftX = Math.min(rearMaxX, dualRcMax ? bbX - dualRcMax * scale : rearMaxX) - 7;
    const slotRightX = Math.max(rearMinX, dualRcMin ? bbX - dualRcMin * scale : rearMinX) + 7;
    const slotLabel = dropoutType === 'horizontal'
      ? '水平勾爪槽 (Horizontal Slot)'
      : dropoutType === 'ebb'
        ? 'EBB 偏心圓調整量'
        : '滑動勾爪行程 (Sliding Dropout)';
    const dualStrokeTxt = dualRearT
      ? ` ｜ 雙齒比(${rearT}/${dualRearT}T)行程 ${(Math.max(rcMax, dualRcMax) - Math.min(rcMin, dualRcMin)).toFixed(1)}mm`
      : '';

    return `
      <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;border-radius:10px;background:var(--bg-subtle);border:1px solid var(--border-subtle);" role="img" aria-label="Gates 皮帶傳動與勾爪收縮量即時工程圖">
        <defs>
          <marker id="calc-arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-primary)"></path>
          </marker>
          <clipPath id="svg-clip"><rect x="0" y="0" width="${W}" height="${H}" rx="10"/></clipPath>
        </defs>

        <g clip-path="url(#svg-clip)">
          <!-- Tire outer contour at FULL RETRACTION -->
          <circle cx="${effectiveMinX.toFixed(1)}" cy="${bbY}" r="${tireR.toFixed(1)}" fill="none"
            stroke="${tireConflict ? '#dc2626' : '#0284c7'}" stroke-width="2" stroke-dasharray="6 4" opacity="0.72"/>
          <!-- Seat tube centerline & front edge -->
          <line x1="${bbX - 18}" y1="18" x2="${bbX + 10}" y2="${bbY}" stroke="var(--text-muted)" stroke-width="14" opacity="0.16"/>
          <line x1="${seatTubeEdgeX.toFixed(1)}" y1="58" x2="${seatTubeEdgeX.toFixed(1)}" y2="232" stroke="${tireConflict ? '#dc2626' : 'var(--text-muted)'}" stroke-width="1.3" stroke-dasharray="3 3" opacity="0.7"/>

          <!-- Retracted tire clearance callout -->
          <line x1="${Math.min(tireEdgeAtMinX, seatTubeEdgeX).toFixed(1)}" y1="226" x2="${Math.max(tireEdgeAtMinX, seatTubeEdgeX).toFixed(1)}" y2="226"
            stroke="${tireConflict ? '#dc2626' : '#16a34a'}" stroke-width="2"/>
          <text x="${((tireEdgeAtMinX + seatTubeEdgeX) / 2).toFixed(1)}" y="242" text-anchor="middle"
            font-size="11" font-family="JetBrains Mono, monospace" font-weight="700"
            fill="${tireConflict ? '#dc2626' : '#16a34a'}">
            最前縮胎隙 ${tireClearAtMin.toFixed(1)} mm ${tireConflict ? '(干涉!)' : '(OK)'}
          </text>

          <!-- Belt upper & lower spans -->
          <line x1="${topX1.toFixed(1)}" y1="${topY1.toFixed(1)}" x2="${topX2.toFixed(1)}" y2="${topY2.toFixed(1)}"
            stroke="var(--text-primary)" stroke-width="3.6" stroke-linecap="round"/>
          <line x1="${botX1.toFixed(1)}" y1="${botY1.toFixed(1)}" x2="${botX2.toFixed(1)}" y2="${botY2.toFixed(1)}"
            stroke="var(--text-primary)" stroke-width="3.6" stroke-linecap="round"/>

          <!-- Rear sprocket -->
          <circle cx="${rearNomX.toFixed(1)}" cy="${bbY}" r="${rR_od.toFixed(1)}" fill="var(--bg-surface)" stroke="var(--accent-primary)" stroke-width="2.2"/>
          <circle cx="${rearNomX.toFixed(1)}" cy="${bbY}" r="${rR.toFixed(1)}" fill="none" stroke="var(--accent-primary)" stroke-width="1" stroke-dasharray="3 2" opacity="0.55"/>

          <!-- Dropout / Slider Slot Envelope (drawn above sprocket fill for clarity) -->
          <rect x="${slotLeftX.toFixed(1)}" y="${bbY - 8}" width="${Math.max(16, slotRightX - slotLeftX).toFixed(1)}" height="16" rx="8"
            fill="rgba(27,77,137,0.16)" stroke="var(--accent-primary)" stroke-width="1.6"/>
          <!-- Retracted axle ghost (-10 mm) -->
          <circle cx="${effectiveMinX.toFixed(1)}" cy="${bbY}" r="4.5" fill="none" stroke="var(--accent-signal)" stroke-width="1.8" stroke-dasharray="2 1.5"/>
          <!-- Tensioned axle ghost (+2 mm) -->
          <circle cx="${rearMaxX.toFixed(1)}" cy="${bbY}" r="4" fill="none" stroke="#16a34a" stroke-width="1.6" stroke-dasharray="2 1.5"/>
          <!-- Nominal rear axle -->
          <circle cx="${rearNomX.toFixed(1)}" cy="${bbY}" r="4.5" fill="var(--accent-primary)"/>

          <!-- Front sprocket -->
          <circle cx="${bbX}" cy="${bbY}" r="${rF_od.toFixed(1)}" fill="var(--bg-surface)" stroke="var(--accent-signal)" stroke-width="2.4"/>
          <circle cx="${bbX}" cy="${bbY}" r="${rF.toFixed(1)}" fill="none" stroke="var(--accent-signal)" stroke-width="1" stroke-dasharray="3 2" opacity="0.6"/>
          <!-- Chainstay 2.0 mm clearance halo -->
          <circle cx="${bbX}" cy="${bbY}" r="${(rF + 3.5 * scale).toFixed(1)}" fill="none" stroke="#f59e0b" stroke-width="1.3" stroke-dasharray="4 3" opacity="0.8"/>
          <circle cx="${bbX}" cy="${bbY}" r="7" fill="var(--accent-signal)"/>

          <!-- Snubber Roller (callout routed cleanly below lower belt span) -->
          <circle cx="${snubX.toFixed(1)}" cy="${snubY.toFixed(1)}" r="${snubR.toFixed(1)}" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
          <circle cx="${snubX.toFixed(1)}" cy="${snubY.toFixed(1)}" r="2.2" fill="#ea580c"/>
          <polyline points="${snubX.toFixed(1)},${(snubY + snubR + 1).toFixed(1)} ${(snubX + 18).toFixed(1)},${(snubY + snubR + 26).toFixed(1)} ${(snubX + 46).toFixed(1)},${(snubY + snubR + 26).toFixed(1)}"
            fill="none" stroke="#ea580c" stroke-width="1.3"/>
          <text x="${(snubX + 50).toFixed(1)}" y="${(snubY + snubR + 30).toFixed(1)}" font-size="11" font-family="JetBrains Mono, monospace" font-weight="700" fill="#ea580c">
            Snubber 間隙 ${snubberGap.toFixed(1)} mm (非接觸)
          </text>

          <!-- Dimension line: Nominal RC -->
          <line x1="${rearNomX.toFixed(1)}" y1="40" x2="${bbX}" y2="40" stroke="var(--accent-primary)" stroke-width="1.6" marker-start="url(#calc-arr)" marker-end="url(#calc-arr)"/>
          <line x1="${rearNomX.toFixed(1)}" y1="34" x2="${rearNomX.toFixed(1)}" y2="${bbY - rR - 4}" stroke="var(--accent-primary)" stroke-width="1" stroke-dasharray="2 2" opacity="0.55"/>
          <line x1="${bbX}" y1="34" x2="${bbX}" y2="${bbY - rF - 6}" stroke="var(--accent-primary)" stroke-width="1" stroke-dasharray="2 2" opacity="0.55"/>
          <rect x="${((rearNomX + bbX) / 2 - 96).toFixed(1)}" y="27" width="192" height="24" rx="6" fill="var(--bg-surface)" stroke="var(--border-subtle)"/>
          <text x="${((rearNomX + bbX) / 2).toFixed(1)}" y="43" text-anchor="middle" font-size="11.5" font-family="JetBrains Mono, monospace" font-weight="700" fill="var(--accent-primary)">
            ${beltT}T 名義 RC = ${rcNominal.toFixed(1)} mm
          </text>

          <!-- Labels -->
          <text x="${rearNomX.toFixed(1)}" y="72" text-anchor="middle" font-size="11" font-family="JetBrains Mono, monospace" font-weight="700" fill="var(--text-primary)">
            後輪 ${rearT}T (OD ${sprocketToothOD(rearT).toFixed(1)} mm)
          </text>
          <text x="${rearNomX.toFixed(1)}" y="87" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono, monospace" fill="var(--accent-signal)">
            收縮 -10 (${rcMin.toFixed(1)}) / 張緊 +2 (${rcMax.toFixed(1)})
          </text>
          <text x="${bbX}" y="${Math.max(70, bbY - rF - 14).toFixed(1)}" text-anchor="middle" font-size="11" font-family="JetBrains Mono, monospace" font-weight="700" fill="var(--accent-signal)">
            前盤 ${frontT}T (OD ${sprocketToothOD(frontT).toFixed(1)} mm)
          </text>
          <text x="16" y="24" font-size="11" font-family="JetBrains Mono, monospace" font-weight="700" fill="var(--text-secondary)">
            ${slotLabel}
          </text>
          <text x="16" y="268" font-size="10.5" font-family="JetBrains Mono, monospace" fill="var(--text-muted)">
            藍虛線＝最前縮位(${(dualRcMin ? Math.min(rcMin, dualRcMin) : rcMin).toFixed(1)}mm)胎徑Ø${tireDia}mm ｜ 橘虛線＝前盤+2mm避讓${dualStrokeTxt}
          </text>
        </g>
      </svg>
    `;
  }

  const LINKAGE_SIM_URL = 'tools/linkage-simulator/index.html';

  const LINKAGE_METRICS = [
    ['Leverage Ratio', '槓桿比 = d(後輪垂直行程) / d(避震器長度)；搭配 SRAM 計算表檢核 30–95% 行程遞減率。'],
    ['Anti-squat', '上鏈段與後軸瞬心線交點高度 ÷ 重心高；決定踩踏時避震下沉程度。'],
    ['Anti-rise', '後輪接地點經煞車構件瞬心連線高度 ÷ 重心高；決定煞車時後避震伸展或下壓。'],
    ['Chain Growth / Axle Path', '鏈條伸長量與後軸軌跡；影響 pedal kickback 與齒數選擇。']
  ];

  function syncLinkageTheme(frame) {
    try {
      const doc = frame.contentDocument;
      if (!doc) return;
      const dark = document.documentElement.getAttribute('data-theme') === 'dark';
      doc.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    } catch (e) { /* ignore cross-origin */ }
  }

  function render(container, _category, focusId) {
    const wheelOptions = WHEEL_PRESETS.map((w, i) =>
      `<option value="${w.dia}" ${i === 3 ? 'selected' : ''}>${w.label}</option>`
    ).join('');
    const trailWheelOptions = WHEEL_PRESETS.map((w, i) =>
      `<option value="${w.dia}" ${i === 6 ? 'selected' : ''}>${w.label}</option>`
    ).join('');
    const hubOptions = Object.entries(HUB_SPECS).map(([k, h]) =>
      `<option value="${k}" ${k === 'rohloff' ? 'selected' : ''}>${h.name} (${h.rangePct})</option>`
    ).join('');
    const dropoutOptions = Object.entries(DROPOUT_TYPES).map(([k, d]) =>
      `<option value="${k}" ${k === 'sliding' ? 'selected' : ''}>${d.name}</option>`
    ).join('');

    container.innerHTML = `
      <div class="section-header">
        <div>
          <div class="section-kicker">MODULE 06 · ENGINEERING CALCULATORS</div>
          <h2>自行車工程試算小工具 (Engineering Calculators)</h2>
          <p class="section-desc">整合拖曳距 (Trail)、齒比與車速、Gates Carbon Drive 皮帶驅動工程計算機，以及 MTB 後避震連桿性能曲線模擬器。</p>
        </div>
        <a id="calc-linkage-ext" class="btn-secondary" href="${LINKAGE_SIM_URL}" target="_blank" rel="noopener" style="text-decoration:none;display:none;">↗ 新分頁全螢幕開啟</a>
      </div>

      <div class="tabs-bar" role="tablist" aria-label="工程試算分頁">
        <button type="button" class="tab-btn active" role="tab" aria-selected="true" data-calc-tab="core" id="tab-calc-core">幾何 / 齒比 / Gates 皮帶計算機</button>
        <button type="button" class="tab-btn" role="tab" aria-selected="false" data-calc-tab="linkage" id="tab-calc-linkage">MTB 連桿性能曲線模擬器</button>
      </div>

      <div id="calc-panel-core">
      <div class="calc-grid">
        <!-- Calculator 3 FIRST / FULL-WIDTH: Gates Belt Drive Full Engineering Calculator -->
        <section class="surface calc-card full-span" id="gates-belt-calculator">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;">
            <div>
              <span class="badge badge-signal mono">CALC 03 · FULL BELT DRIVE SUITE</span>
              <h3 class="sub-heading" style="margin-top:6px;margin-bottom:2px;">Gates 皮帶驅動全功能工程計算機（前後齒輪 · RC · 齒比/輪徑 · 勾爪收縮量 · Snubber）</h3>
              <div style="font-size:0.8rem;color:var(--text-secondary);">一次試算前後齒盤外徑與避讓、18 種 Gates 官方 CDX 11 mm 皮帶中心距、水平/滑動勾爪安裝收縮量 (-10 mm / +2 mm)、雙齒比共用槽長、最前縮胎隙防干涉、Snubber 間隙與定位距，以及高扭力 E-Bike 起步拉力與花鼓承載。</div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              <button type="button" class="cat-pill" data-belt-preset="55,22,24,470,225,706,rohloff,sliding">Amflow TL 實車 RC 470 (125T)</button>
              <button type="button" class="cat-pill" data-belt-preset="55,22,25,456,220,722,rohloff,sliding">DJI Avinox 55T/22T+25T (122T)</button>
              <button type="button" class="cat-pill" data-belt-preset="55,25,0,448,220,722,rohloff,horizontal">Avinox 55T/25T 水平勾爪</button>
              <button type="button" class="cat-pill" data-belt-preset="55,24,22,450,220,744,rohloff,sliding">Avinox 現貨 55T/24T+22T</button>
              <button type="button" class="cat-pill" data-belt-preset="50,22,0,450,185,722,enviolo,sliding">Bosch CX E-Trekking 50T/22T</button>
              <button type="button" class="cat-pill" data-belt-preset="46,22,0,430,110,698,singlespeed,horizontal">Urban 單速 46T/22T 水平勾爪</button>
            </div>
          </div>

          <!-- Input Grid Row 1: Sprockets, RC, Dropout -->
          <div class="form-grid" style="grid-template-columns:repeat(5, minmax(0, 1fr));">
            <div class="field">
              <label for="calc-belt-front">前齒輪齒數 Front (T)</label>
              <input type="number" id="calc-belt-front" min="28" max="63" value="55" />
            </div>
            <div class="field">
              <label for="calc-belt-rear">主後齒輪齒數 Rear (T)</label>
              <input type="number" id="calc-belt-rear" min="16" max="52" value="22" />
            </div>
            <div class="field">
              <label for="calc-belt-rear2">選配第二後齒輪 (0=單齒比)</label>
              <input type="number" id="calc-belt-rear2" min="0" max="52" value="25" />
            </div>
            <div class="field">
              <label for="calc-target-rc">目標後下叉長 RC (mm)</label>
              <input type="number" id="calc-target-rc" min="380" max="540" value="456" />
            </div>
            <div class="field">
              <label for="calc-dropout-type">勾爪 / 張力機構型式</label>
              <select id="calc-dropout-type">${dropoutOptions}</select>
            </div>
          </div>

          <!-- Input Grid Row 2: Tire, Hub, Torque, Cadence, Snubber -->
          <div class="form-grid" style="grid-template-columns:repeat(5, minmax(0, 1fr));">
            <div class="field">
              <label for="calc-belt-tire">輪胎尺寸 Tire Size</label>
              <select id="calc-belt-tire">${wheelOptions}</select>
            </div>
            <div class="field">
              <label for="calc-belt-hub">後花鼓 / 內變系統</label>
              <select id="calc-belt-hub">${hubOptions}</select>
            </div>
            <div class="field">
              <label for="calc-peak-torque">起步峰值總扭力 (Nm)</label>
              <input type="number" id="calc-peak-torque" min="60" max="300" value="220" />
            </div>
            <div class="field">
              <label for="calc-belt-cadence">迴轉速 Cadence (RPM)</label>
              <input type="number" id="calc-belt-cadence" min="50" max="120" value="80" />
            </div>
            <div class="field">
              <label for="calc-snubber-gap">Snubber 間隙 (1.0–1.5 mm)</label>
              <input type="number" id="calc-snubber-gap" min="0.8" max="2.0" step="0.1" value="1.2" />
            </div>
          </div>

          <!-- Live Scaled Geometry SVG -->
          <div id="belt-live-svg-wrap" style="margin:6px 0 4px;"></div>

          <!-- 6 Key Engineering Metrics Strip -->
          <div class="calc-results" style="grid-template-columns:repeat(6, minmax(0, 1fr));">
            <div class="calc-res-item">
              <span class="calc-res-lbl">初級齒比 Gear Ratio</span>
              <span class="calc-res-val" id="res-belt-ratio-main">—</span>
              <span class="calc-res-sub" id="res-belt-ratio-sub">—</span>
            </div>
            <div class="calc-res-item">
              <span class="calc-res-lbl">巡航時速 @ RPM</span>
              <span class="calc-res-val" id="res-belt-speed">—</span>
              <span class="calc-res-sub" id="res-belt-speed-range">—</span>
            </div>
            <div class="calc-res-item">
              <span class="calc-res-lbl">勾爪最小收縮/行程</span>
              <span class="calc-res-val" id="res-slot-travel">—</span>
              <span class="calc-res-sub" id="res-slot-envelope">—</span>
            </div>
            <div class="calc-res-item">
              <span class="calc-res-lbl">最前縮位胎隙</span>
              <span class="calc-res-val" id="res-tire-clear">—</span>
              <span class="calc-res-sub" id="res-tire-clear-sub">—</span>
            </div>
            <div class="calc-res-item">
              <span class="calc-res-lbl">起步瞬間皮帶拉力</span>
              <span class="calc-res-val" id="res-belt-force">—</span>
              <span class="calc-res-sub" id="res-belt-force-kg">—</span>
            </div>
            <div class="calc-res-item">
              <span class="calc-res-lbl">後花鼓輸入扭力</span>
              <span class="calc-res-val" id="res-hub-torque">—</span>
              <span class="calc-res-sub" id="res-belt-ratio">—</span>
            </div>
          </div>

          <!-- Bottom Two-Column Engineering Breakdown -->
          <div class="grid-2" style="margin-top:8px;">
            <!-- Left: Belt Selector Table + Sprocket Physical Size -->
            <div class="stack-md" style="gap:12px;">
              <div>
                <div class="sub-heading" style="font-size:0.88rem;margin-bottom:6px;">1. Gates 11 mm 官方 CDX 皮帶與 RC 中心距（點選列可鎖定皮帶）</div>
                <div class="table-scroll">
                  <table class="spec-table">
                    <thead>
                      <tr>
                        <th>皮帶規格</th>
                        <th>總長</th>
                        <th>名義 RC</th>
                        <th>單齒比勾爪 (-10/+2)</th>
                      </tr>
                    </thead>
                    <tbody id="res-gates-rows"></tbody>
                  </table>
                </div>
              </div>

              <div>
                <div class="sub-heading" style="font-size:0.88rem;margin-bottom:6px;">2. 前後齒輪尺寸、包角與車架避讓 (Sprocket Size &amp; Clearance)</div>
                <div class="table-scroll">
                  <table class="spec-table">
                    <thead>
                      <tr>
                        <th>項目</th>
                        <th>前齒盤 (Front)</th>
                        <th>後皮帶輪 (Rear)</th>
                      </tr>
                    </thead>
                    <tbody id="res-sprocket-rows"></tbody>
                  </table>
                </div>
              </div>
            </div>

            <!-- Right: Dropout Retraction, Snubber Design & Risk Diagnostics -->
            <div class="stack-md" style="gap:12px;">
              <div>
                <div class="sub-heading" style="font-size:0.88rem;margin-bottom:6px;">3. 水平/滑動勾爪收縮量、Snubber 與花鼓設計參數</div>
                <div class="table-scroll">
                  <table class="spec-table">
                    <thead>
                      <tr>
                        <th style="width:175px;">設計檢核項目</th>
                        <th>實算建議值與機構規範</th>
                      </tr>
                    </thead>
                    <tbody id="res-dropout-snubber-rows"></tbody>
                  </table>
                </div>
              </div>

              <div class="callout warn" id="res-belt-risk" style="padding:11px 13px;font-size:0.81rem;line-height:1.55;"></div>
              <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:var(--text-muted);padding:0 2px;">
                <span id="res-front-radius"></span>
                <span id="res-chain-links"></span>
              </div>
            </div>
          </div>
        </section>

        <!-- Calculator 1: Trail & Steering Geometry -->
        <section class="surface calc-card">
          <div>
            <span class="badge badge-blue mono">CALC 01</span>
            <h3 class="sub-heading" style="margin-top:6px;margin-bottom:2px;">拖曳距與轉向幾何計算機 (Trail &amp; Wheel Flop)</h3>
            <div style="font-size:0.8rem;color:var(--text-secondary);">驗證輪徑、頭管角度 (HTA) 與前叉偏移量 (Fork Offset) 的交互影響</div>
          </div>

          <div class="form-grid">
            <div class="field" style="grid-column:1/-1;">
              <label for="calc-wheel-dia">輪胎外徑預設 (Outer Diameter)</label>
              <select id="calc-wheel-dia">${trailWheelOptions}</select>
            </div>
            <div class="field">
              <label for="calc-hta">頭管角度 HTA (<span id="lbl-hta" class="mono">65.0°</span>)</label>
              <input type="range" id="calc-hta" min="62" max="75" step="0.5" value="65.0" />
            </div>
            <div class="field">
              <label for="calc-offset">前叉偏移量 Offset (<span id="lbl-offset" class="mono">44 mm</span>)</label>
              <input type="range" id="calc-offset" min="35" max="58" step="1" value="44" />
            </div>
          </div>

          <div class="calc-results">
            <div class="calc-res-item">
              <span class="calc-res-lbl">拖曳距 Trail</span>
              <span class="calc-res-val" id="res-trail">—</span>
              <span class="calc-res-sub">Ground Trail</span>
            </div>
            <div class="calc-res-item">
              <span class="calc-res-lbl">機械拖曳距</span>
              <span class="calc-res-val" id="res-mtrail">—</span>
              <span class="calc-res-sub">Mechanical Trail</span>
            </div>
            <div class="calc-res-item">
              <span class="calc-res-lbl">前輪傾倒量</span>
              <span class="calc-res-val" id="res-flop">—</span>
              <span class="calc-res-sub">Wheel Flop</span>
            </div>
          </div>

          <div class="callout" id="res-trail-feel" style="padding:10px 12px;font-size:0.82rem;"></div>
        </section>

        <!-- Calculator 2: Gear Ratio, Development & Speed -->
        <section class="surface calc-card">
          <div>
            <span class="badge badge-blue mono">CALC 02</span>
            <h3 class="sub-heading" style="margin-top:6px;margin-bottom:2px;">齒比、展開距與巡航時速試算 (Gear Ratio &amp; Speed)</h3>
            <div style="font-size:0.8rem;color:var(--text-secondary);">評估爬坡輕齒比與高速迴轉速（含歐盟 E-Bike 25 km/h 斷電點參考）</div>
          </div>

          <div class="form-grid">
            <div class="field">
              <label for="calc-front-t">前齒盤齒數 (Front T)</label>
              <input type="number" id="calc-front-t" min="24" max="60" value="36" />
            </div>
            <div class="field">
              <label for="calc-rear-t">後飛輪齒數 (Rear T)</label>
              <input type="number" id="calc-rear-t" min="9" max="54" value="10" />
            </div>
            <div class="field">
              <label for="calc-cadence">踩踏迴轉速 (Cadence RPM)</label>
              <input type="number" id="calc-cadence" min="40" max="130" value="80" />
            </div>
            <div class="field">
              <label for="calc-gear-dia">輪胎外徑 (mm)</label>
              <input type="number" id="calc-gear-dia" min="400" max="800" value="744" />
            </div>
          </div>

          <div class="calc-results">
            <div class="calc-res-item">
              <span class="calc-res-lbl">齒比 Ratio</span>
              <span class="calc-res-val" id="res-ratio">—</span>
              <span class="calc-res-sub">Front ÷ Rear</span>
            </div>
            <div class="calc-res-item">
              <span class="calc-res-lbl">展開距 (每圈前進)</span>
              <span class="calc-res-val" id="res-dev">—</span>
              <span class="calc-res-sub">Meters / Rev</span>
            </div>
            <div class="calc-res-item">
              <span class="calc-res-lbl">對應車速 Speed</span>
              <span class="calc-res-val" id="res-speed">—</span>
              <span class="calc-res-sub">km/h @ Cadence</span>
            </div>
          </div>

          <div class="callout" id="res-gear-note" style="padding:10px 12px;font-size:0.82rem;"></div>
        </section>
      </div>
      </div>

      <div id="calc-panel-linkage" hidden>
        <div class="linkage-frame-wrap surface">
          <iframe id="linkage-sim-frame" class="linkage-frame" data-src="${LINKAGE_SIM_URL}" title="MTB 連桿性能曲線模擬器"></iframe>
        </div>

        <div class="grid-2" style="margin-top:18px;">
          <div class="surface surface-pad">
            <div class="sub-heading">曲線定義 (Kinematic Metrics)</div>
            <ul class="dt-warnings">
              ${LINKAGE_METRICS.map(([k, v]) => `<li><strong>${k}</strong>：${v}</li>`).join('')}
            </ul>
          </div>
          <div class="callout warn">
            <div class="callout-title">模型限制 (Limitations)</div>
            <ul class="dt-warnings">
              <li>連桿受力只計後輪垂直荷重靜力平衡，不含鏈條力、煞車力與動態。</li>
              <li>Orbea Wild LT pivot 為依公開數值擬合的推估機構；Horst 與單樞紐範例為示範佈局。</li>
              <li>工程評價判準為一般設計參考範圍，非原廠內部規範。</li>
              <li>逆向分析的 AI 辨識需在 claude.ai 成品頁執行；本站離線版可用手動標點校正。</li>
              <li>6-bar（Specialized Horst 6-bar、Trek ABP）尚未支援。輸入參數存在瀏覽器 localStorage。</li>
            </ul>
          </div>
        </div>
      </div>
    `;

    let selectedBeltOverride = null;

    // Bind Calculator 1
    function updateTrail() {
      const dia = parseFloat(container.querySelector('#calc-wheel-dia').value);
      const hta = parseFloat(container.querySelector('#calc-hta').value);
      const off = parseFloat(container.querySelector('#calc-offset').value);
      container.querySelector('#lbl-hta').textContent = `${hta.toFixed(1)}°`;
      container.querySelector('#lbl-offset').textContent = `${off} mm`;
      const { trail, mechTrail, wheelFlop } = calcTrail(dia, hta, off);
      container.querySelector('#res-trail').textContent = `${trail.toFixed(1)} mm`;
      container.querySelector('#res-mtrail').textContent = `${mechTrail.toFixed(1)} mm`;
      container.querySelector('#res-flop').textContent = `${wheelFlop.toFixed(1)} mm`;
      container.querySelector('#res-trail-feel').innerHTML = `<strong>操控特性判定：</strong>${trailFeel(trail)}`;
    }

    // Bind Calculator 2
    function updateGear() {
      const f = Math.max(1, parseFloat(container.querySelector('#calc-front-t').value) || 36);
      const r = Math.max(1, parseFloat(container.querySelector('#calc-rear-t').value) || 10);
      const cad = Math.max(1, parseFloat(container.querySelector('#calc-cadence').value) || 80);
      const dia = Math.max(300, parseFloat(container.querySelector('#calc-gear-dia').value) || 744);
      const ratio = f / r;
      const circM = (Math.PI * dia) / 1000;
      const dev = ratio * circM;
      const speedKmh = (dev * cad * 60) / 1000;

      container.querySelector('#res-ratio').textContent = `${ratio.toFixed(2)} : 1`;
      container.querySelector('#res-dev').textContent = `${dev.toFixed(2)} m`;
      container.querySelector('#res-speed').textContent = `${speedKmh.toFixed(1)} km/h`;

      let note = '';
      if (ratio < 0.85) {
        note = '屬於超輕越野爬坡檔位（典型 MTB / E-MTB 34T÷51T ≈ 0.67，適合 15%–25% 陡坡）。';
      } else if (speedKmh >= 24 && speedKmh <= 28) {
        note = '正好落在歐盟/台灣電動輔助車 25 km/h 斷電巡航甜蜜區間，無需空轉即可銜接人力巡航。';
      } else if (speedKmh > 42) {
        note = '高速巡航/下坡檔位（接近 S-Pedelec 45 km/h 或公路車高速衝刺區間）。';
      } else {
        note = '中高速平路巡航齒比；若為 E-Bike 設計，建議高速檔在 80 RPM 時可達 30–35 km/h 以上避免踏空。';
      }
      container.querySelector('#res-gear-note').innerHTML = `<strong>應用評估：</strong>${note}`;
    }

    // Bind Calculator 3 (Full Belt Drive Engineering Suite)
    function updateBeltChain() {
      const f = Math.max(16, Math.round(parseFloat(container.querySelector('#calc-belt-front').value) || 55));
      const r = Math.max(12, Math.round(parseFloat(container.querySelector('#calc-belt-rear').value) || 22));
      const r2Raw = Math.round(parseFloat(container.querySelector('#calc-belt-rear2').value) || 0);
      const r2 = r2Raw >= 12 && r2Raw !== r ? r2Raw : 0;
      const targetRc = Math.max(350, parseFloat(container.querySelector('#calc-target-rc').value) || 456);
      const dropoutKey = container.querySelector('#calc-dropout-type').value;
      const tireDia = Math.max(400, parseFloat(container.querySelector('#calc-belt-tire').value) || 722);
      const hubKey = container.querySelector('#calc-belt-hub').value;
      const peakTorque = Math.max(40, parseFloat(container.querySelector('#calc-peak-torque').value) || 220);
      const cadence = Math.max(40, parseFloat(container.querySelector('#calc-belt-cadence').value) || 80);
      const snubberGap = Math.max(0.5, parseFloat(container.querySelector('#calc-snubber-gap').value) || 1.2);

      const hub = HUB_SPECS[hubKey] || HUB_SPECS.rohloff;
      const dropout = DROPOUT_TYPES[dropoutKey] || DROPOUT_TYPES.sliding;

      const candidates = GATES_BELTS.map(bt => {
        const rc = gatesCenterDistance(bt, f, r);
        return rc ? { bt, len: bt * 11, rc, diff: rc - targetRc } : null;
      }).filter(Boolean).sort((a, b) => Math.abs(a.diff) - Math.abs(b.diff)).slice(0, 5);

      let activeBelt = candidates[0];
      if (selectedBeltOverride) {
        const found = candidates.find(c => c.bt === selectedBeltOverride);
        if (found) activeBelt = found;
        else selectedBeltOverride = null;
      }

      const tbody = container.querySelector('#res-gates-rows');
      tbody.innerHTML = candidates.map((c, idx) => {
        const isActive = c.bt === activeBelt.bt;
        return `
          <tr data-pick-belt="${c.bt}" style="cursor:pointer;${isActive ? 'background:var(--accent-primary-soft);font-weight:700;' : ''}">
            <td class="mono">${c.bt}T ${idx === 0 ? '<span class="badge badge-signal">最近RC</span>' : ''}${isActive && idx !== 0 ? '<span class="badge badge-blue">已鎖定</span>' : ''}</td>
            <td class="mono">${c.len} mm</td>
            <td class="mono">${c.rc.toFixed(1)} mm</td>
            <td class="mono">${(c.rc - 10).toFixed(1)} ~ ${(c.rc + 2).toFixed(1)} mm</td>
          </tr>
        `;
      }).join('');

      tbody.querySelectorAll('[data-pick-belt]').forEach(tr => {
        tr.addEventListener('click', () => {
          selectedBeltOverride = parseInt(tr.dataset.pickBelt, 10);
          updateBeltChain();
        });
      });

      // Core calculations on active belt
      const rcNom = activeBelt.rc;
      const rcMin = rcNom - dropout.minInstallRetract; // -10 mm install retraction
      const rcMax = rcNom + dropout.minTensionExtend;  // +2 mm tension allowance

      // Dual-cog shared belt envelope (if r2 enabled)
      let dualRcNom = null;
      let dualRcMin = null;
      let dualRcMax = null;
      let sharedMin = rcMin;
      let sharedMax = rcMax;
      if (r2) {
        dualRcNom = gatesCenterDistance(activeBelt.bt, f, r2);
        if (dualRcNom) {
          dualRcMin = dualRcNom - dropout.minInstallRetract;
          dualRcMax = dualRcNom + dropout.minTensionExtend;
          sharedMin = Math.min(rcMin, dualRcMin);
          sharedMax = Math.max(rcMax, dualRcMax);
        }
      }
      const netTravel = sharedMax - sharedMin;
      const designTravel = Math.ceil((netTravel + 2) / 2) * 2; // round up with +2 mm fabrication margin
      const slotTotalWithAxle = dropout.axleDia > 0 ? netTravel + dropout.axleDia : netTravel;

      // Tire clearance at FULL RETRACTION (sharedMin)
      const seatTubeDia = 34.9; // standard 34.9 mm outer diameter seat tube
      const tireRadius = tireDia / 2;
      const tireClearAtMin = sharedMin - tireRadius - seatTubeDia / 2;

      // Sprocket physical sizes & clearance
      const frontPitchDia = sprocketPitchDia(f);
      const rearPitchDia = sprocketPitchDia(r);
      const frontOD = sprocketToothOD(f);
      const rearOD = sprocketToothOD(r);
      const rFrontMm = frontPitchDia / 2;
      const rRearMm = rearPitchDia / 2;
      const frontChainstayClear = frontOD / 2 + 2.0; // Gates p.21 min 2.0 mm clearance
      const frontBeltOuterClear = rFrontMm + 1.5 + 2.0;
      const wrap = rearWrapInfo(f, r, rcNom);

      // Snubber roller geometry (standard Ø24 mm Gates Snubber roller, 1.5 mm belt backing)
      const snubberRollerDia = 24.0;
      const snubberCenterOffset = rRearMm + 1.5 + snubberGap + snubberRollerDia / 2;

      // Gear ratio, Gear inches, Development & Speed
      const ratio = f / r;
      const circM = (Math.PI * tireDia) / 1000;
      const devDirect = ratio * circM;
      const speedDirect = (devDirect * cadence * 60) / 1000;
      const speedLow = speedDirect * hub.minMult;
      const speedHigh = speedDirect * hub.maxMult;
      const gearInches = (tireDia / 25.4) * ratio;

      // Force & hub input torque
      const forceN = peakTorque / (rFrontMm / 1000);
      const forceKgf = forceN / 9.80665;
      const hubTorque = peakTorque / ratio;

      // Update Live SVG
      container.querySelector('#belt-live-svg-wrap').innerHTML = buildBeltGeometrySvg({
        frontT: f,
        rearT: r,
        beltT: activeBelt.bt,
        rcNominal: rcNom,
        rcMin,
        rcMax,
        dropoutType: dropoutKey,
        tireDia,
        seatTubeDia,
        snubberGap,
        snubberRollerDia,
        dualRearT: dualRcNom ? r2 : 0,
        dualRcMin,
        dualRcMax,
        tireClearAtMin
      });

      // Update 6 KPI cards
      container.querySelector('#res-belt-ratio-main').textContent = `${ratio.toFixed(2)} : 1`;
      container.querySelector('#res-belt-ratio-sub').textContent = `${gearInches.toFixed(1)}" · ${devDirect.toFixed(2)} m/rev`;
      container.querySelector('#res-belt-speed').textContent = `${speedDirect.toFixed(1)} km/h`;
      container.querySelector('#res-belt-speed-range').textContent =
        hubKey === 'singlespeed'
          ? `單速直驅 @ ${cadence} RPM`
          : `${speedLow.toFixed(1)}–${speedHigh.toFixed(1)} km/h`;
      container.querySelector('#res-slot-travel').textContent = `${netTravel.toFixed(1)} mm`;
      container.querySelector('#res-slot-envelope').textContent = `${sharedMin.toFixed(1)}–${sharedMax.toFixed(1)} mm (建議 ≥${designTravel})`;
      container.querySelector('#res-tire-clear').textContent = `${tireClearAtMin.toFixed(1)} mm`;
      container.querySelector('#res-tire-clear').style.color = tireClearAtMin < 6 ? '#dc2626' : '';
      container.querySelector('#res-tire-clear-sub').textContent =
        tireClearAtMin < 6 ? '最前縮位胎距不足！' : tireClearAtMin < 15 ? '僅夠光胎，泥除偏緊' : '含擋泥板餘裕充足';
      container.querySelector('#res-belt-force').textContent = `${Math.round(forceN)} N`;
      container.querySelector('#res-belt-force-kg').textContent = `≈ ${forceKgf.toFixed(0)} kgf 拉力`;
      container.querySelector('#res-hub-torque').textContent = `${hubTorque.toFixed(1)} Nm`;
      container.querySelector('#res-belt-ratio').textContent = `花鼓上限 ${hub.maxInputNm} Nm`;

      // Sprocket Table
      const frontStdOk = STD_FRONT_CDX.includes(f);
      const rearStdOk = hub.stdRear.includes(r);
      container.querySelector('#res-sprocket-rows').innerHTML = `
        <tr>
          <td>節圓直徑 / 半徑 (Pitch)</td>
          <td class="mono">Ø${frontPitchDia.toFixed(1)} / R ${rFrontMm.toFixed(1)} mm</td>
          <td class="mono">Ø${rearPitchDia.toFixed(1)} / R ${rRearMm.toFixed(1)} mm</td>
        </tr>
        <tr>
          <td>齒頂外徑 Tooth O.D.</td>
          <td class="mono"><strong>${frontOD.toFixed(1)} mm</strong> (R ${(frontOD / 2).toFixed(1)})</td>
          <td class="mono"><strong>${rearOD.toFixed(1)} mm</strong> (R ${(rearOD / 2).toFixed(1)})</td>
        </tr>
        <tr>
          <td>車架避讓半徑 (Gates ≥2 mm)</td>
          <td class="mono">齒頂 ≥${frontChainstayClear.toFixed(1)} / 皮帶外緣 ≥${frontBeltOuterClear.toFixed(1)} mm</td>
          <td class="mono">後輪包角 ${wrap.wrapDeg.toFixed(1)}° · <strong>${wrap.teethInMesh.toFixed(1)} 齒嚙合</strong></td>
        </tr>
        <tr>
          <td>Gates CDX 型錄供應狀態</td>
          <td>${frontStdOk ? '<span class="badge badge-ok">標準量產件</span>' : '<span class="badge badge-warn">非型錄標準齒數</span>'}</td>
          <td>${rearStdOk ? `<span class="badge badge-ok">${hub.name.split(' ')[0]} 標準件</span>` : `<span class="badge badge-warn">非標準件（標準：${hub.stdRear.join('/')}T）</span>`}</td>
        </tr>
      `;

      // Dropout Retraction & Snubber Table
      const dualRow = dualRcNom
        ? `<tr>
            <td>雙齒比共用設計收縮量 (${r}T / ${r2}T)</td>
            <td>同用 <span class="mono">${activeBelt.bt}T</span> 皮帶：${r}T RC=${rcNom.toFixed(1)} mm、${r2}T RC=${dualRcNom.toFixed(1)} mm（差 ${Math.abs(rcNom - dualRcNom).toFixed(1)} mm）；總包絡線 <span class="mono">${sharedMin.toFixed(1)}–${sharedMax.toFixed(1)} mm</span>，淨行程 <span class="mono">${netTravel.toFixed(1)} mm</span>（開模建議 ≥ ${designTravel} mm）。</td>
          </tr>`
        : '';

      container.querySelector('#res-dropout-snubber-rows').innerHTML = `
        <tr>
          <td>安裝收縮量 / 張緊延伸量</td>
          <td>名義 RC <span class="mono">${rcNom.toFixed(1)} mm</span> 須往前收縮 <span class="mono">-10.0 mm</span>（至 <span class="mono">${rcMin.toFixed(1)} mm</span>）免撬裝皮帶，往後張緊 <span class="mono">+2.0 mm</span>（至 <span class="mono">${rcMax.toFixed(1)} mm</span>）；單齒比最低淨行程 <span class="mono">12.0 mm</span>。</td>
        </tr>
        ${dualRow}
        <tr>
          <td>${dropout.name.split('（')[0]} 機構細節</td>
          <td>${dropout.axleDia > 0 ? `軸心槽總長（含 Ø${dropout.axleDia} 軸徑）至少 <span class="mono">${slotTotalWithAxle.toFixed(1)} mm</span>；` : ''}${dropout.note}</td>
        </tr>
        <tr>
          <td>最前收縮位輪胎間隙</td>
          <td>當後輪前推至最前安裝位 <span class="mono">${sharedMin.toFixed(1)} mm</span>，搭配 Ø${tireDia} mm 輪胎（R=${tireRadius.toFixed(0)} mm）與 Ø34.9 立管，靜態胎隙剩 <span class="mono"><strong>${tireClearAtMin.toFixed(1)} mm</strong></span>（光胎建議 ≥ 8 mm；含泥除建議 ≥ 18 mm）。</td>
        </tr>
        <tr>
          <td>Snubber 設計間隙與定位</td>
          <td>非接觸徑向間隙 <span class="mono"><strong>${snubberGap.toFixed(1)} mm</strong></span>（Gates 規範 1.0–1.5 mm）；採標準 Ø24 mm 滾輪時，後軸至滾輪中心距約 <span class="mono">${snubberCenterOffset.toFixed(1)} mm</span>。${dropout.snubberMovesWithAxle ? '滑動勾爪可將 Snubber 鎖在滑動塊隨軸連動。' : '水平勾爪須設長圓調整槽或每次調張力後同步重校間隙，並留拆輪側向退讓定位！'}</td>
        </tr>
        <tr>
          <td>花鼓 Beltline 與齒比規範</td>
          <td>${hub.beltline} ｜ 最低允許齒比 <span class="mono">${hub.minRatio.toFixed(1)}</span>（重載 ≥ <span class="mono">${hub.heavyRatio.toFixed(1)}</span>）｜ ${hub.note}</td>
        </tr>
      `;

      // Traditional 1/2" (12.7 mm) chain reference
      const rawLinks = 2 * (rcNom / 12.7) + (f + r) / 2 + 2;
      const evenLinks = Math.ceil(rawLinks / 2) * 2;
      container.querySelector('#res-front-radius').textContent = `前輪節圓半徑 R = ${rFrontMm.toFixed(1)} mm ｜ 皮帶節距 11 mm`;
      container.querySelector('#res-chain-links').textContent = `同規格傳統鏈條參考目數：${evenLinks} Links`;

      // Risk Diagnostics Callout
      const warnings = [];
      if (forceKgf > 250) {
        warnings.push(`起步瞬間拉力達 ${forceKgf.toFixed(0)} kgf（偏高！建議放大前齒盤至 ≥ 50T–55T，並強制加裝 Snubber 與雙側止退頂絲）。`);
      } else {
        warnings.push(`起步拉力 ${forceKgf.toFixed(0)} kgf 處於可控區間；仍須確保後三角剛性 X ≥ 5.0 / Y ≥ 26.5 kg/mm 且僅用 CDX 等級。`);
      }
      if (hubTorque >= hub.maxInputNm - 0.05) {
        warnings.push(`後花鼓瞬間輸入扭力達 ${hubTorque.toFixed(1)} Nm（已達/超過 ${hub.name.split(' ')[0]} 上限 ${hub.maxInputNm} Nm！請改選更高耐扭花鼓或加大前齒比）。`);
      } else if (hubTorque >= 99.95 && hubKey !== 'rohloff' && hubKey !== 'singlespeed') {
        warnings.push(`後花鼓輸入扭力 ${hubTorque.toFixed(1)} Nm 已達 Enviolo HD 100 Nm 上限。`);
      }
      if (ratio < hub.minRatio) {
        warnings.push(`初級齒比 ${ratio.toFixed(2)} 低於 ${hub.name.split(' ')[0]} 最低許可值 ${hub.minRatio}。`);
      }
      if (tireClearAtMin < 6) {
        warnings.push(`【干涉警訊】安裝皮帶將後輪往前收縮 10 mm 至 ${sharedMin.toFixed(1)} mm 時，輪胎會撞到立管（餘隙僅 ${tireClearAtMin.toFixed(1)} mm）！請換長一階皮帶或縮小胎徑。`);
      }
      if (dropoutKey === 'horizontal' && peakTorque >= 140) {
        warnings.push('【水平勾爪高扭警告】E-Bike 採水平勾爪極易起步拉歪後軸，務必設計實心螺桿止退頂絲（Chain Tug）與防轉墊片，並確認碟煞座隨動行程。');
      }
      if (dropoutKey === 'ebb' && netTravel > 15) {
        warnings.push(`【EBB 行程不足】目前需求淨行程 ${netTravel.toFixed(1)} mm 已超過一般 EBB（12–15 mm）可調上限，請改用 Sliding Dropout 或取消雙齒比共用。`);
      }
      if (snubberGap < 1.0 || snubberGap > 1.5) {
        warnings.push(`Snubber 間隙 ${snubberGap.toFixed(1)} mm 超出 Gates 官方建議 1.0–1.5 mm（過小會磨耗皮帶背層，過大無法抑制跳齒）。`);
      }
      if (r === 25 || !rearStdOk) {
        warnings.push(`BOM 提醒：Gates CDX ${hub.name.split(' ')[0]} 型錄無標準 ${r}T 後皮帶輪（>23T 採偶數跳號，現貨為 ${hub.stdRear.join('/')}T）。`);
      }

      const riskBox = container.querySelector('#res-belt-risk');
      riskBox.innerHTML = `<strong>工程設計與風險總檢核：</strong>${warnings.join(' ')}`;
    }

    ['#calc-wheel-dia', '#calc-hta', '#calc-offset'].forEach(sel => {
      container.querySelector(sel).addEventListener('input', updateTrail);
    });
    ['#calc-front-t', '#calc-rear-t', '#calc-cadence', '#calc-gear-dia'].forEach(sel => {
      container.querySelector(sel).addEventListener('input', updateGear);
    });
    [
      '#calc-belt-front', '#calc-belt-rear', '#calc-belt-rear2',
      '#calc-target-rc', '#calc-dropout-type', '#calc-belt-tire',
      '#calc-belt-hub', '#calc-peak-torque', '#calc-belt-cadence', '#calc-snubber-gap'
    ].forEach(sel => {
      const el = container.querySelector(sel);
      el.addEventListener('input', () => {
        selectedBeltOverride = null;
        updateBeltChain();
      });
      el.addEventListener('change', () => {
        selectedBeltOverride = null;
        updateBeltChain();
      });
    });

    container.querySelectorAll('[data-belt-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [f, r, r2, rc, tq, tire, hub, drop] = btn.dataset.beltPreset.split(',');
        container.querySelector('#calc-belt-front').value = f;
        container.querySelector('#calc-belt-rear').value = r;
        container.querySelector('#calc-belt-rear2').value = r2;
        container.querySelector('#calc-target-rc').value = rc;
        container.querySelector('#calc-peak-torque').value = tq;
        container.querySelector('#calc-belt-tire').value = tire;
        container.querySelector('#calc-belt-hub').value = hub;
        container.querySelector('#calc-dropout-type').value = drop;
        selectedBeltOverride = null;
        updateBeltChain();
      });
    });

    updateTrail();
    updateGear();
    updateBeltChain();

    const corePanel = container.querySelector('#calc-panel-core');
    const linkagePanel = container.querySelector('#calc-panel-linkage');
    const linkageFrame = container.querySelector('#linkage-sim-frame');
    const linkageExtBtn = container.querySelector('#calc-linkage-ext');

    linkageFrame.addEventListener('load', () => syncLinkageTheme(linkageFrame));

    function setCalcTab(tabId) {
      const isLinkage = tabId === 'linkage';
      container.querySelectorAll('[data-calc-tab]').forEach(btn => {
        const active = btn.dataset.calcTab === tabId;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      corePanel.hidden = isLinkage;
      linkagePanel.hidden = !isLinkage;
      if (linkageExtBtn) linkageExtBtn.style.display = isLinkage ? '' : 'none';
      if (isLinkage && !linkageFrame.getAttribute('src')) {
        linkageFrame.setAttribute('src', linkageFrame.dataset.src);
      } else if (isLinkage) {
        syncLinkageTheme(linkageFrame);
      }
    }

    container.querySelectorAll('[data-calc-tab]').forEach(btn => {
      btn.addEventListener('click', () => setCalcTab(btn.dataset.calcTab));
    });

    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn && !themeBtn.dataset.linkageBound) {
      themeBtn.dataset.linkageBound = '1';
      themeBtn.addEventListener('click', () => {
        const f = document.getElementById('linkage-sim-frame');
        if (f && f.getAttribute('src')) syncLinkageTheme(f);
      });
    }

    if (focusId === 'linkage') {
      setCalcTab('linkage');
    }
  }

  return { render };
})();
