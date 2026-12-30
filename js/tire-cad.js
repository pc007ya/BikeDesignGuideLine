// Interactive 3D Tire & Frame Clearance Envelope CAD Preview + ISO 10303-21 STEP (.stp) / STL Exporter
// Coordinate System (mm): Origin (0,0,0) = Wheel Axle Center | X-Y = Wheel Rotation Plane | Z = Axle Axis (Z=0 Frame Centerline)
window.BIKE_GUIDE_TIRE_CAD = (function () {
  const BSD_OPTIONS = [
    { bsd: 622, label: '622 mm (700C / 28" / 29")' },
    { bsd: 584, label: '584 mm (650B / 27.5")' },
    { bsd: 559, label: '559 mm (26" MTB)' },
    { bsd: 571, label: '571 mm (650C 三鐵/公路)' },
    { bsd: 507, label: '507 mm (24" MTB/童車)' },
    { bsd: 451, label: '451 mm (20" 跑車小徑 1-1/8)' },
    { bsd: 406, label: '406 mm (20" 折疊/BMX/童車)' },
    { bsd: 349, label: '349 mm (16" Brompton)' },
    { bsd: 305, label: '305 mm (16" 童車/折疊)' }
  ];

  const FRENCH_PRESETS = [
    { id: '700x25c', label: '700×25C (公路)', w: 25, bsd: 622, rim: 19, pattern: 'slick', knobH: 0.6 },
    { id: '700x28c', label: '700×28C (現代公路)', w: 28, bsd: 622, rim: 21, pattern: 'slick', knobH: 0.8 },
    { id: '700x32c', label: '700×32C (耐力公路)', w: 32, bsd: 622, rim: 23, pattern: 'slick', knobH: 1.0 },
    { id: '700x38c', label: '700×38C (輕礫石/都會)', w: 38, bsd: 622, rim: 23, pattern: 'gravel', knobH: 1.8 },
    { id: '700x45c', label: '700×45C (Gravel 礫石)', w: 45, bsd: 622, rim: 25, pattern: 'gravel', knobH: 2.4 },
    { id: '700x50c', label: '700×50C (重度礫石)', w: 50, bsd: 622, rim: 25, pattern: 'gravel', knobH: 2.8 },
    { id: '650x42b', label: '650×42B (650B 礫石)', w: 42, bsd: 584, rim: 23, pattern: 'gravel', knobH: 2.2 },
    { id: '650x47b', label: '650×47B (Road Plus)', w: 47, bsd: 584, rim: 23, pattern: 'gravel', knobH: 2.4 },
    { id: '650x23c', label: '650×23C (571 三鐵)', w: 23, bsd: 571, rim: 17, pattern: 'slick', knobH: 0.6 }
  ];

  const IMPERIAL_PRESETS = [
    { id: '29x2.25', label: '29×2.25" (XC)', w: 57, bsd: 622, rim: 30, pattern: 'rekon', knobH: 4.6 },
    { id: '29x2.40', label: '29×2.40" (Trail)', w: 61, bsd: 622, rim: 30, pattern: 'rekon', knobH: 5.5 },
    { id: '29x2.50', label: '29×2.50" (Enduro/DH)', w: 63, bsd: 622, rim: 35, pattern: 'assegai', knobH: 6.5 },
    { id: '29x2.60', label: '29×2.60" (E-MTB)', w: 66, bsd: 622, rim: 35, pattern: 'assegai', knobH: 6.6 },
    { id: '27.5x2.40', label: '27.5×2.40" (Mullet 後輪)', w: 61, bsd: 584, rim: 35, pattern: 'dissector', knobH: 5.6 },
    { id: '27.5x2.60', label: '27.5×2.60" (E-MTB 650B)', w: 66, bsd: 584, rim: 35, pattern: 'assegai', knobH: 6.5 },
    { id: '26x2.10', label: '26×2.10" (經典 26 吋 MTB)', w: 54, bsd: 559, rim: 23, pattern: 'rekon', knobH: 4.5 },
    { id: '24x2.00', label: '24×2.00" (青少年車)', w: 50, bsd: 507, rim: 21, pattern: 'rekon', knobH: 3.8 },
    { id: '20x1.75', label: '20×1.75" (406 折疊/童車)', w: 47, bsd: 406, rim: 19, pattern: 'urban', knobH: 2.0 },
    { id: '20x1-1/8', label: '20×1-1/8" (451 跑車小徑)', w: 28, bsd: 451, rim: 17, pattern: 'slick', knobH: 0.8 },
    { id: '16x1.75', label: '16×1.75" (305 童車/折疊)', w: 47, bsd: 305, rim: 19, pattern: 'urban', knobH: 1.8 }
  ];

  // Known tire models: 5 verified Maxxis engineering drawing profiles + 5 cross-category standards
  const TIRE_PRESETS = [
    {
      id: 'maxxis_assegai_29x25_wt',
      group: 'Maxxis 原廠圖面實測',
      name: 'Maxxis Assegai 29×2.50 WT',
      etrtoW: 63, bsd: 622,
      french: '— (同 700C 框徑)', imperial: '29×2.50',
      refRimW: 35, baseOD: 757, baseTreadW: 64, baseCasingW: 63, shoulderDia: 734,
      knobH: 6.5, tolW: 2.0, tolOD: 5.0, rimDepth: 22,
      pattern: 'assegai', pressure: '35–50 psi (2.5–3.4 bar)',
      note: '原廠圖面實測 (UST 35mm 內寬, 50 psi)：胎面寬 64±2 mm、胎體寬 63±2 mm、外徑 Ø757±5 mm、胎肩外徑 Ø734±5 mm。胎塊外緣比胎體寬 1 mm，校核前叉橋拱與後叉間隙請以胎塊外緣為準。'
    },
    {
      id: 'maxxis_rekon_29x24_wt',
      group: 'Maxxis 原廠圖面實測',
      name: 'Maxxis Rekon 29×2.40 WT',
      etrtoW: 61, bsd: 622,
      french: '— (同 700C 框徑)', imperial: '29×2.40',
      refRimW: 35, baseOD: 753, baseTreadW: 61, baseCasingW: 61, shoulderDia: 726,
      knobH: 5.5, tolW: 2.0, tolOD: 5.0, rimDepth: 22,
      pattern: 'rekon', pressure: '35–50 psi (2.5–3.4 bar)',
      note: '原廠圖面實測 (UST 35mm 內寬)：胎寬 61±2 mm、外徑 Ø753±5 mm、胎肩外徑 Ø726±5 mm。WT 寬框優化胎型，建議搭配 30–35 mm 內寬輪框。'
    },
    {
      id: 'maxxis_rekon_29x24_tt',
      group: 'Maxxis 原廠圖面實測',
      name: 'Maxxis Rekon 29×2.40 Tube Type (25mm框)',
      etrtoW: 61, bsd: 622,
      french: '— (同 700C 框徑)', imperial: '29×2.40',
      refRimW: 25, baseOD: 752, baseTreadW: 61, baseCasingW: 61, shoulderDia: 724,
      knobH: 5.8, tolW: 2.0, tolOD: 5.0, rimDepth: 21,
      pattern: 'rekon', pressure: '35–65 psi (2.5–4.5 bar)',
      note: '原廠圖面實測 (25±1 mm 內寬內胎框)：胎寬 61±2 mm、外徑 Ø752±5 mm、中央胎齒高度 5.8 mm。相較 35 mm 寬框版，胎型略圓且肩部外徑略小。'
    },
    {
      id: 'maxxis_dissector_29x24_2025',
      group: 'Maxxis 原廠圖面實測',
      name: 'Maxxis Dissector 29×2.40 (2025 TLR)',
      etrtoW: 61, bsd: 622,
      french: '— (同 700C 框徑)', imperial: '29×2.40',
      refRimW: 30, baseOD: 753, baseTreadW: 61, baseCasingW: 61, shoulderDia: 730,
      knobH: 5.6, tolW: 2.0, tolOD: 5.0, rimDepth: 22,
      pattern: 'dissector25', pressure: '35–50 psi (2.5–3.4 bar)',
      note: '原廠圖面實測 (TLR 30mm 內寬, 50 psi)：胎寬 61±2 mm、外徑 Ø753±5 mm、胎肩外徑 Ø730±5 mm。新世代分離式過渡胎塊，兼顧低滾阻與側傾咬地。'
    },
    {
      id: 'maxxis_dissector_275x24_wt',
      group: 'Maxxis 原廠圖面實測',
      name: 'Maxxis Dissector 27.5×2.40 WT (650B)',
      etrtoW: 61, bsd: 584,
      french: '650B', imperial: '27.5×2.40',
      refRimW: 35, baseOD: 713, baseTreadW: 61, baseCasingW: 61, shoulderDia: 688,
      knobH: 5.6, tolW: 2.0, tolOD: 5.0, rimDepth: 22,
      pattern: 'dissector', pressure: '35–50 psi (2.5–3.4 bar)',
      note: '原廠圖面實測 (UST 35mm 內寬)：ETRTO 61-584，胎寬 61±2 mm、外徑 Ø713±5 mm。適合 Mullet 前 29 / 後 27.5 設計與後三角避震壓縮行程校核。'
    },
    {
      id: 'road_700x28c',
      group: '跨車種 ETRTO 標準參考',
      name: 'Road 700×28C (28-622 公路光頭胎)',
      etrtoW: 28, bsd: 622,
      french: '700×28C', imperial: '28×1.10',
      refRimW: 21, baseOD: 678, baseTreadW: 28.5, baseCasingW: 28.5, shoulderDia: 668,
      knobH: 0.8, tolW: 1.5, tolOD: 3.0, rimDepth: 35,
      pattern: 'slick', pressure: '65–95 psi (4.5–6.5 bar)',
      note: '現代寬框公路車基準 (21 mm 內寬)：28C 裝在 21 mm 內寬框上實測約 28.5–29.5 mm；ISO 4210 公路車最小間隙規範為 4 mm。'
    },
    {
      id: 'gravel_700x45c',
      group: '跨車種 ETRTO 標準參考',
      name: 'Gravel 700×45C (45-622 礫石胎)',
      etrtoW: 45, bsd: 622,
      french: '700×45C', imperial: '28×1.75',
      refRimW: 25, baseOD: 714, baseTreadW: 45.5, baseCasingW: 45.0, shoulderDia: 698,
      knobH: 2.4, tolW: 1.5, tolOD: 3.5, rimDepth: 26,
      pattern: 'gravel', pressure: '30–50 psi (2.0–3.5 bar)',
      note: '主流 Gravel 700×45C：外徑已接近傳統 29×1.95"，設計前叉與後下叉時建議預留 6 mm 以上泥濘間隙。'
    },
    {
      id: 'gravel_650bx47',
      group: '跨車種 ETRTO 標準參考',
      name: 'Gravel 650B×47 (47-584 Road Plus)',
      etrtoW: 47, bsd: 584,
      french: '650×47B', imperial: '27.5×1.85',
      refRimW: 23, baseOD: 680, baseTreadW: 47.0, baseCasingW: 47.0, shoulderDia: 664,
      knobH: 2.4, tolW: 1.5, tolOD: 3.5, rimDepth: 24,
      pattern: 'gravel', pressure: '30–45 psi (2.0–3.1 bar)',
      note: '650B×47 外徑 Ø680 mm 與 700×28C (Ø678 mm) 幾乎相同，可在不改變五通高度與 Trail 的前提下大幅增加胎寬。'
    },
    {
      id: 'mtb_26x210',
      group: '跨車種 ETRTO 標準參考',
      name: 'MTB 26×2.10 (54-559 經典登山車)',
      etrtoW: 54, bsd: 559,
      french: '—', imperial: '26×2.10',
      refRimW: 23, baseOD: 668, baseTreadW: 54.0, baseCasingW: 53.5, shoulderDia: 646,
      knobH: 4.5, tolW: 2.0, tolOD: 4.0, rimDepth: 20,
      pattern: 'rekon', pressure: '35–55 psi (2.4–3.8 bar)',
      note: '注意：英制「26 吋」依分數或小數對應不同內徑！26×2.10 小數標示為 BSD 559 mm，與 26×1-3/8 (590 mm) 不可互換。'
    },
    {
      id: 'urban_20x175',
      group: '跨車種 ETRTO 標準參考',
      name: '折疊 / 童車 20×1.75 (47-406)',
      etrtoW: 47, bsd: 406,
      french: '—', imperial: '20×1.75',
      refRimW: 19, baseOD: 500, baseTreadW: 47.0, baseCasingW: 47.0, shoulderDia: 486,
      knobH: 2.0, tolW: 1.5, tolOD: 3.0, rimDepth: 20,
      pattern: 'urban', pressure: '40–65 psi (2.8–4.5 bar)',
      note: '注意：20 吋分 406 (折疊/童車/BMX) 與 451 (跑車小徑)，兩者輪框直徑相差 45 mm，務必以 ISO/ETRTO (47-406) 為準！'
    }
  ];

  const PATTERN_LABELS = {
    assegai: 'Assegai 重度 DH / Enduro 塊狀紋',
    rekon: 'Rekon 斜坡塊狀 Trail 紋',
    dissector: 'Dissector 高速 C 型肩齒紋',
    dissector25: 'Dissector 2025 分離過渡塊紋',
    gravel: 'Gravel 密集菱形礫石紋',
    urban: 'Urban 都會排水溝槽紋',
    slick: 'Road 光頭 / 細排水紋'
  };

  const state = {
    presetId: 'maxxis_assegai_29x25_wt',
    etrtoW: 63,
    bsd: 622,
    rimInnerW: 35,
    rimDepth: 22,
    knobH: 6.5,
    pattern: 'assegai',
    viewMode: 'clearance', // 'clearance' | 'assembly'
    radialClearance: 6.0,
    lateralClearance: 6.0,
    includeTolerance: true,
    exportKnobsInStep: false,
    // 3D camera
    yaw: -38,
    pitch: 20,
    zoom: 1.0,
    panY: 0
  };

  function getPreset() {
    return TIRE_PRESETS.find(p => p.id === state.presetId) || null;
  }

  function applyPreset(id) {
    const p = TIRE_PRESETS.find(x => x.id === id);
    if (!p) return;
    state.presetId = p.id;
    state.etrtoW = p.etrtoW;
    state.bsd = p.bsd;
    state.rimInnerW = p.refRimW;
    state.rimDepth = p.rimDepth;
    state.knobH = p.knobH;
    state.pattern = p.pattern;
  }

  function computeModel() {
    const p = getPreset();
    const bsd = Math.max(200, Math.min(700, +state.bsd || 622));
    const etrtoW = Math.max(18, Math.min(130, +state.etrtoW || 61));
    const rimW = Math.max(13, Math.min(60, +state.rimInnerW || 30));
    const rimDepth = Math.max(14, Math.min(65, +state.rimDepth || 22));
    const knobH = Math.max(0.2, Math.min(10, +state.knobH || 0.8));

    let casingW, treadW, nominalOD, shoulderDia, tolW, tolOD, refRimW;
    if (p && p.etrtoW === etrtoW && p.bsd === bsd) {
      refRimW = p.refRimW;
      const dRim = rimW - refRimW;
      casingW = p.baseCasingW + 0.36 * dRim;
      treadW = p.baseTreadW + 0.32 * dRim;
      nominalOD = p.baseOD - 0.16 * dRim + (knobH - p.knobH) * 2;
      shoulderDia = p.shoulderDia - 0.12 * dRim + (knobH - p.knobH) * 1.4;
      tolW = p.tolW;
      tolOD = p.tolOD;
    } else {
      refRimW = Math.max(15, Math.min(40, Math.round(etrtoW * 0.48)));
      const dRim = rimW - refRimW;
      casingW = etrtoW + 0.36 * dRim;
      treadW = casingW + (knobH >= 5.0 ? 1.0 : 0);
      const aspect = state.pattern === 'slick' ? 0.93 : (etrtoW >= 55 ? 0.96 : 0.95);
      const sectionH = etrtoW * aspect + knobH * 0.85 - 0.08 * dRim;
      nominalOD = bsd + 2 * sectionH;
      shoulderDia = nominalOD - Math.max(10, etrtoW * 0.36);
      tolW = etrtoW >= 50 ? 2.0 : 1.5;
      tolOD = etrtoW >= 50 ? 5.0 : 3.0;
    }

    const radC = Math.max(0, Math.min(25, +state.radialClearance || 0));
    const latC = Math.max(0, Math.min(25, +state.lateralClearance || 0));
    const useTol = !!state.includeTolerance;

    const nominalW = Math.max(casingW, treadW);
    const designW = nominalW + (useTol ? tolW : 0);
    const designOD = nominalOD + (useTol ? tolOD : 0);

    const envW = designW + 2 * latC;
    const envOD = designOD + 2 * radC;

    // ETRTO rim-to-tire compatibility check
    const minRim = Math.max(13, Math.round(etrtoW * 0.35));
    const maxRim = Math.min(55, Math.round(etrtoW * 0.72));
    let rimStatus = { level: 'ok', text: `✓ 輪框內寬匹配良好 (建議 ${minRim}–${maxRim} mm)` };
    if (rimW < minRim) {
      rimStatus = { level: 'warn', text: `⚠ 輪框內寬偏窄 (建議 ≥ ${minRim} mm)，胎型燈泡化易過彎折胎` };
    } else if (rimW > maxRim) {
      rimStatus = { level: 'warn', text: `⚠ 輪框內寬偏寬 (建議 ≤ ${maxRim} mm)，胎型方化易暴露胎壁` };
    }

    // Equivalent labels
    const inchDia = bsd === 622 ? (etrtoW >= 48 ? '29"' : '28"') :
                    bsd === 584 ? '27.5"' :
                    bsd === 559 ? '26"' :
                    bsd === 507 ? '24"' :
                    bsd === 451 ? '20" (451)' :
                    bsd === 406 ? '20" (406)' :
                    bsd === 349 ? '16" (349)' :
                    bsd === 305 ? '16" (305)' : `${(bsd / 25.4).toFixed(1)}"`;
    const frenchLabel = bsd === 622 ? `700×${Math.round(etrtoW)}C` :
                        bsd === 584 ? `650×${Math.round(etrtoW)}B` :
                        bsd === 571 ? `650×${Math.round(etrtoW)}C` : '無對應法制';
    const imperialLabel = `${inchDia}×${(etrtoW / 25.4).toFixed(2)}`;

    return {
      preset: p,
      etrtoW, bsd, rimW, rimDepth, knobH,
      refRimW,
      casingW, treadW, nominalW, nominalOD, shoulderDia,
      tolW, tolOD, useTol,
      designW, designOD,
      radC, latC,
      envW, envOD,
      rBead: bsd / 2,
      rRimInner: bsd / 2 - rimDepth,
      rCasingOuter: nominalOD / 2 - knobH,
      rTireOuter: nominalOD / 2,
      rEnvOuter: envOD / 2,
      rimOuterW: rimW + 5.6,
      rimStatus,
      frenchLabel,
      imperialLabel,
      etrtoLabel: `${Math.round(etrtoW)}-${Math.round(bsd)}`,
      circumference: Math.PI * nominalOD
    };
  }

  // =========================================================================
  // 3D SOLID GEOMETRY BUILDERS (Watertight Outward-Oriented B-Rep Primitives)
  // =========================================================================
  function ensureOutward(verts, tris) {
    let vol6 = 0;
    for (let i = 0; i < tris.length; i++) {
      const [a, b, c] = tris[i];
      const v0 = verts[a], v1 = verts[b], v2 = verts[c];
      vol6 += v0[0] * (v1[1] * v2[2] - v1[2] * v2[1])
            + v0[1] * (v1[2] * v2[0] - v1[0] * v2[2])
            + v0[2] * (v1[0] * v2[1] - v1[1] * v2[0]);
    }
    if (vol6 < 0) {
      for (let i = 0; i < tris.length; i++) {
        const t = tris[i];
        tris[i] = [t[0], t[2], t[1]];
      }
    }
  }

  // Revolve a closed 2D profile [(r, z), ...] around Z axis (wheel axle)
  function makeRevolvedSolid(name, profileRZ, nCirc, color, alpha) {
    const m = profileRZ.length;
    const verts = [];
    for (let i = 0; i < nCirc; i++) {
      const ang = (i / nCirc) * Math.PI * 2;
      const ca = Math.cos(ang), sa = Math.sin(ang);
      for (let j = 0; j < m; j++) {
        const [r, z] = profileRZ[j];
        verts.push([r * ca, r * sa, z]);
      }
    }
    const tris = [];
    for (let i = 0; i < nCirc; i++) {
      const iNext = (i + 1) % nCirc;
      for (let j = 0; j < m; j++) {
        const jNext = (j + 1) % m;
        const a = i * m + j;
        const b = iNext * m + j;
        const c = iNext * m + jNext;
        const d = i * m + jNext;
        tris.push([a, b, c], [a, c, d]);
      }
    }
    ensureOutward(verts, tris);
    return { name, verts, tris, color, alpha: alpha ?? 1 };
  }

  // Parametric tire casing point at angle phi in [-pi/2, +pi/2] (0 = top crown, ±pi/2 = max sidewall)
  // Returns { r, z, nr, nz } (position + outward unit normal in R-Z plane)
  function sampleCasingArch(m, phi, rOuterOverride, wOverride) {
    const rBead = m.rBead;
    const rTop = rOuterOverride ?? m.rCasingOuter;
    const halfW = (wOverride ?? m.casingW) / 2;
    const halfRim = m.rimW / 2;
    const hTotal = Math.max(12, rTop - rBead);
    // Elliptical bulb sitting on rim bead seat
    const rCenter = rBead + hTotal * 0.42;
    const rRad = rTop - rCenter;
    const s = Math.sin(phi);
    const c = Math.cos(phi);
    const r = rCenter + rRad * c;
    const z = halfW * s;
    // Outward normal in (r, z)
    const dr = -rRad * s;
    const dz = halfW * c;
    // tangent as phi increases: (dr, dz). Rotate -90 deg for outward: (dz, -dr)
    const len = Math.hypot(dz, -dr) || 1;
    return { r, z, nr: dz / len, nz: -dr / len, rCenter, rRad, halfRim };
  }

  function buildCasingProfileRZ(m) {
    const pts = [];
    const rBead = m.rBead;
    const halfRim = m.rimW / 2;
    const steps = 16;
    // Outer arch from -phiMax to +phiMax
    const phiMax = Math.PI * 0.62;
    pts.push([rBead, -halfRim]);
    for (let i = 0; i <= steps; i++) {
      const phi = -phiMax + (2 * phiMax * i) / steps;
      const pt = sampleCasingArch(m, phi);
      if (pt.r > rBead + 1) pts.push([pt.r, pt.z]);
    }
    pts.push([rBead, halfRim]);
    // Close smoothly along rim bead bed
    pts.push([rBead - 2.0, halfRim * 0.6]);
    pts.push([rBead - 2.0, -halfRim * 0.6]);
    return pts;
  }

  function buildRimProfileRZ(m) {
    const rBead = m.rBead;
    const rIn = m.rRimInner;
    const hwIn = m.rimW / 2;
    const hwOut = m.rimOuterW / 2;
    const rFlange = rBead + 4.5;
    return [
      [rIn, -hwOut * 0.62],
      [rBead - 4, -hwOut],
      [rFlange, -hwOut],
      [rFlange, -hwIn],
      [rBead - 2.5, -hwIn],
      [rBead - 5.5, -hwIn * 0.45],
      [rBead - 5.5, hwIn * 0.45],
      [rBead - 2.5, hwIn],
      [rFlange, hwIn],
      [rFlange, hwOut],
      [rBead - 4, hwOut],
      [rIn, hwOut * 0.62]
    ];
  }

  function buildClearanceEnvelopeProfileRZ(m) {
    const pts = [];
    const rBead = m.rBead;
    const rTop = m.rEnvOuter;
    const halfW = m.envW / 2;
    const halfRim = Math.min(halfW - 2, m.rimOuterW / 2 + m.latC * 0.65);
    const hTotal = Math.max(18, rTop - rBead);
    const rCenter = rBead + hTotal * 0.40;
    const rRad = rTop - rCenter;
    const phiMax = Math.PI * 0.64;
    const steps = 20;

    pts.push([rBead - 2, -halfRim]);
    for (let i = 0; i <= steps; i++) {
      const phi = -phiMax + (2 * phiMax * i) / steps;
      const r = rCenter + rRad * Math.cos(phi);
      const z = halfW * Math.sin(phi);
      if (r > rBead) pts.push([r, z]);
    }
    pts.push([rBead - 2, halfRim]);
    pts.push([rBead - 6, halfRim * 0.7]);
    pts.push([rBead - 6, -halfRim * 0.7]);
    return pts;
  }

  // Build one closed 8-vertex tapered 3D tread knob block placed on casing at (theta, phi)
  // lenTheta = circumferential length (mm), widthPhi = lateral width (mm), h = radial height (mm), skewDeg = rotation in tangent plane
  function makeTreadKnobSolid(name, m, theta, phi, lenTheta, widthPhi, h, skewDeg, color) {
    const base = sampleCasingArch(m, phi);
    const r0 = base.r - 0.6; // embed 0.6mm into casing for clean visual contact
    const z0 = base.z;
    const ct = Math.cos(theta), st = Math.sin(theta);

    // Local orthonormal frame on tire surface:
    // N = outward normal = (nr*ct, nr*st, nz)
    // T = circumferential tangent = (-st, ct, 0)
    // B = lateral tangent = N x T
    const N = [base.nr * ct, base.nr * st, base.nz];
    const T = [-st, ct, 0];
    const B = [
      N[1] * T[2] - N[2] * T[1],
      N[2] * T[0] - N[0] * T[2],
      N[0] * T[1] - N[1] * T[0]
    ];
    const bLen = Math.hypot(B[0], B[1], B[2]) || 1;
    B[0] /= bLen; B[1] /= bLen; B[2] /= bLen;

    const sk = (skewDeg || 0) * Math.PI / 180;
    const cs = Math.cos(sk), ss = Math.sin(sk);
    const U = [T[0] * cs + B[0] * ss, T[1] * cs + B[1] * ss, T[2] * cs + B[2] * ss];
    const V = [-T[0] * ss + B[0] * cs, -T[1] * ss + B[1] * cs, -T[2] * ss + B[2] * cs];

    const center = [r0 * ct, r0 * st, z0];
    const hl = lenTheta / 2, hw = widthPhi / 2;
    const taper = 0.78;
    const corners = [
      [-hl, -hw], [hl, -hw], [hl, hw], [-hl, hw]
    ];

    const verts = [];
    // Bottom 4 vertices (at base)
    for (const [u, v] of corners) {
      verts.push([
        center[0] + U[0] * u + V[0] * v,
        center[1] + U[1] * u + V[1] * v,
        center[2] + U[2] * u + V[2] * v
      ]);
    }
    // Top 4 vertices (tapered + extruded along N by h + 0.6)
    const hTot = h + 0.6;
    for (const [u, v] of corners) {
      const ut = u * taper, vt = v * taper;
      verts.push([
        center[0] + U[0] * ut + V[0] * vt + N[0] * hTot,
        center[1] + U[1] * ut + V[1] * vt + N[1] * hTot,
        center[2] + U[2] * ut + V[2] * vt + N[2] * hTot
      ]);
    }
    const tris = [
      [0, 3, 2], [0, 2, 1], // bottom
      [4, 5, 6], [4, 6, 7], // top
      [0, 1, 5], [0, 5, 4],
      [1, 2, 6], [1, 6, 5],
      [2, 3, 7], [2, 7, 6],
      [3, 0, 4], [3, 4, 7]
    ];
    ensureOutward(verts, tris);
    return { name, verts, tris, color, alpha: 1.0, isKnob: true };
  }

  // Pattern-specific 3D tread lug generator matching the 5 Maxxis OEM drawings & standard categories
  function buildTreadKnobSolids(m, nPitches) {
    const pat = state.pattern;
    if (pat === 'slick' || m.knobH < 1.0) return [];
    const solids = [];
    const h = m.knobH;
    const scaleW = Math.max(0.55, m.casingW / 61);
    const dTh = (Math.PI * 2) / nPitches;

    for (let i = 0; i < nPitches; i++) {
      const th0 = i * dTh;
      const thMid = th0 + dTh * 0.5;
      const even = (i % 2 === 0);

      if (pat === 'assegai') {
        // M356RU Assegai: Alternating 2-block / 3-block center + square transition + massive tall shoulder lugs
        if (even) {
          solids.push(makeTreadKnobSolid(`Knob_C_${i}a`, m, th0, -0.14, 10.5 * scaleW, 8.2 * scaleW, h, -8, '#475569'));
          solids.push(makeTreadKnobSolid(`Knob_C_${i}b`, m, th0, 0.14, 10.5 * scaleW, 8.2 * scaleW, h, 8, '#475569'));
        } else {
          solids.push(makeTreadKnobSolid(`Knob_C_${i}a`, m, th0, -0.19, 9.5 * scaleW, 6.2 * scaleW, h * 0.96, -12, '#475569'));
          solids.push(makeTreadKnobSolid(`Knob_C_${i}m`, m, th0, 0.0, 9.5 * scaleW, 6.2 * scaleW, h, 0, '#475569'));
          solids.push(makeTreadKnobSolid(`Knob_C_${i}b`, m, th0, 0.19, 9.5 * scaleW, 6.2 * scaleW, h * 0.96, 12, '#475569'));
        }
        // Transition blocks
        solids.push(makeTreadKnobSolid(`Knob_T_${i}L`, m, thMid, -0.42, 8.5 * scaleW, 7.2 * scaleW, h * 0.95, 16, '#52627a'));
        solids.push(makeTreadKnobSolid(`Knob_T_${i}R`, m, thMid, 0.42, 8.5 * scaleW, 7.2 * scaleW, h * 0.95, -16, '#52627a'));
        // Tall aggressive shoulder lugs
        solids.push(makeTreadKnobSolid(`Knob_S_${i}L`, m, th0 + dTh * 0.25, -0.74, 13.5 * scaleW, 7.6 * scaleW, h * 1.08, 6, '#64748b'));
        solids.push(makeTreadKnobSolid(`Knob_S_${i}R`, m, th0 + dTh * 0.25, 0.74, 13.5 * scaleW, 7.6 * scaleW, h * 1.08, -6, '#64748b'));
      } else if (pat === 'rekon') {
        // M349RU / M349P Rekon: Ramped wide twin center + split center + angled intermediate + L-shaped shoulder lugs
        if (even) {
          solids.push(makeTreadKnobSolid(`Knob_C_${i}a`, m, th0, -0.13, 11.5 * scaleW, 7.5 * scaleW, h, -18, '#475569'));
          solids.push(makeTreadKnobSolid(`Knob_C_${i}b`, m, th0, 0.13, 11.5 * scaleW, 7.5 * scaleW, h, 18, '#475569'));
        } else {
          solids.push(makeTreadKnobSolid(`Knob_C_${i}a`, m, th0, -0.11, 8.5 * scaleW, 6.8 * scaleW, h * 0.94, 0, '#475569'));
          solids.push(makeTreadKnobSolid(`Knob_C_${i}b`, m, th0, 0.11, 8.5 * scaleW, 6.8 * scaleW, h * 0.94, 0, '#475569'));
        }
        // Staggered angled intermediate blocks
        solids.push(makeTreadKnobSolid(`Knob_T_${i}L`, m, thMid, -0.44, 7.5 * scaleW, 6.0 * scaleW, h * 0.9, 28, '#52627a'));
        solids.push(makeTreadKnobSolid(`Knob_T_${i}R`, m, thMid, 0.44, 7.5 * scaleW, 6.0 * scaleW, h * 0.9, -28, '#52627a'));
        // L-shaped shoulder lugs
        solids.push(makeTreadKnobSolid(`Knob_S_${i}L`, m, th0 + dTh * 0.2, -0.76, 13.0 * scaleW, 6.8 * scaleW, h * 1.05, 8, '#64748b'));
        solids.push(makeTreadKnobSolid(`Knob_S_${i}R`, m, th0 + dTh * 0.2, 0.76, 13.0 * scaleW, 6.8 * scaleW, h * 1.05, -8, '#64748b'));
      } else if (pat === 'dissector25') {
        // M368RU Dissector 2025: 2-block / split-3-block center + distinct angled transition + alternating shoulder
        if (even) {
          solids.push(makeTreadKnobSolid(`Knob_C_${i}a`, m, th0, -0.12, 10.0 * scaleW, 7.4 * scaleW, h, 0, '#475569'));
          solids.push(makeTreadKnobSolid(`Knob_C_${i}b`, m, th0, 0.12, 10.0 * scaleW, 7.4 * scaleW, h, 0, '#475569'));
        } else {
          solids.push(makeTreadKnobSolid(`Knob_C_${i}m`, m, th0, 0.0, 9.2 * scaleW, 11.5 * scaleW, h * 0.95, 0, '#475569'));
        }
        solids.push(makeTreadKnobSolid(`Knob_T_${i}L`, m, thMid, -0.43, 8.2 * scaleW, 6.4 * scaleW, h * 0.92, -22, '#52627a'));
        solids.push(makeTreadKnobSolid(`Knob_T_${i}R`, m, thMid, 0.43, 8.2 * scaleW, 6.4 * scaleW, h * 0.92, 22, '#52627a'));
        solids.push(makeTreadKnobSolid(`Knob_S_${i}L`, m, th0 + dTh * 0.3, -0.75, 14.0 * scaleW, 7.2 * scaleW, h * 1.06, 4, '#64748b'));
        solids.push(makeTreadKnobSolid(`Knob_S_${i}R`, m, th0 + dTh * 0.3, 0.75, 14.0 * scaleW, 7.2 * scaleW, h * 1.06, -4, '#64748b'));
      } else if (pat === 'dissector') {
        // M357RU Dissector Gen 1: Fast-rolling 2/3 center + open channel + aggressive C-shaped side lugs
        if (even) {
          solids.push(makeTreadKnobSolid(`Knob_C_${i}a`, m, th0, -0.15, 10.5 * scaleW, 7.2 * scaleW, h, -10, '#475569'));
          solids.push(makeTreadKnobSolid(`Knob_C_${i}b`, m, th0, 0.15, 10.5 * scaleW, 7.2 * scaleW, h, 10, '#475569'));
        } else {
          solids.push(makeTreadKnobSolid(`Knob_C_${i}a`, m, th0, -0.22, 9.0 * scaleW, 5.8 * scaleW, h * 0.95, -16, '#475569'));
          solids.push(makeTreadKnobSolid(`Knob_C_${i}m`, m, th0, 0.0, 9.0 * scaleW, 6.2 * scaleW, h, 0, '#475569'));
          solids.push(makeTreadKnobSolid(`Knob_C_${i}b`, m, th0, 0.22, 9.0 * scaleW, 5.8 * scaleW, h * 0.95, 16, '#475569'));
        }
        solids.push(makeTreadKnobSolid(`Knob_S_${i}L`, m, thMid, -0.73, 14.5 * scaleW, 7.6 * scaleW, h * 1.08, 6, '#64748b'));
        solids.push(makeTreadKnobSolid(`Knob_S_${i}R`, m, thMid, 0.73, 14.5 * scaleW, 7.6 * scaleW, h * 1.08, -6, '#64748b'));
      } else if (pat === 'gravel') {
        // Dense micro-chevron center + tight shoulder blocks
        solids.push(makeTreadKnobSolid(`Knob_G_${i}c`, m, th0, 0.0, 6.5 * scaleW, 7.0 * scaleW, h, even ? 35 : -35, '#475569'));
        solids.push(makeTreadKnobSolid(`Knob_G_${i}L`, m, thMid, -0.58, 7.0 * scaleW, 5.2 * scaleW, h * 1.05, 18, '#64748b'));
        solids.push(makeTreadKnobSolid(`Knob_G_${i}R`, m, thMid, 0.58, 7.0 * scaleW, 5.2 * scaleW, h * 1.05, -18, '#64748b'));
      } else if (pat === 'urban') {
        // Directional rain-channel blocks
        solids.push(makeTreadKnobSolid(`Knob_U_${i}L`, m, th0, -0.26, 13.0 * scaleW, 9.0 * scaleW, h, -24, '#475569'));
        solids.push(makeTreadKnobSolid(`Knob_U_${i}R`, m, th0, 0.26, 13.0 * scaleW, 9.0 * scaleW, h, 24, '#475569'));
      }
    }
    return solids;
  }

  function buildSolidsForPreview(m) {
    const solids = [];
    // Rim solid (silver/anodized alloy)
    solids.push(makeRevolvedSolid('Rim_Profile', buildRimProfileRZ(m), 36, '#94a3b8', 0.96));
    // Tire casing solid (dark rubber)
    solids.push(makeRevolvedSolid('Tire_Casing', buildCasingProfileRZ(m), 36, '#1e2533', 0.96));
    // 3D tread knobs
    const knobSolids = buildTreadKnobSolids(m, 32);
    for (const k of knobSolids) solids.push(k);
    // Clearance envelope translucent shell
    if (state.viewMode === 'clearance') {
      solids.push(makeRevolvedSolid('Tire_Clearance_Envelope', buildClearanceEnvelopeProfileRZ(m), 36, '#22d3ee', 0.26));
    }
    return solids;
  }

  function buildSolidsForExport(m, mode) {
    const solids = [];
    const nCirc = 48; // smooth 7.5-degree faceted revolution for CAD
    if (mode === 'clearance') {
      solids.push(makeRevolvedSolid('Tire_Clearance_Envelope', buildClearanceEnvelopeProfileRZ(m), nCirc, '#22d3ee', 0.3));
      solids.push(makeRevolvedSolid('Tire_Casing_Nominal', buildCasingProfileRZ(m), nCirc, '#1e2533', 1.0));
      solids.push(makeRevolvedSolid('Rim_Profile', buildRimProfileRZ(m), nCirc, '#94a3b8', 1.0));
    } else {
      solids.push(makeRevolvedSolid('Rim_Profile', buildRimProfileRZ(m), nCirc, '#94a3b8', 1.0));
      solids.push(makeRevolvedSolid('Tire_Casing', buildCasingProfileRZ(m), nCirc, '#1e2533', 1.0));
      if (state.exportKnobsInStep) {
        const knobSolids = buildTreadKnobSolids(m, 28);
        for (const k of knobSolids) solids.push(k);
      }
    }
    return solids;
  }

  // =========================================================================
  // ISO 10303-21 STEP AP214 (.stp) ANALYTIC SMOOTH B-REP EXPORTER
  // Zero triangle facets: uses SURFACE_OF_REVOLUTION (ELLIPSE), CYLINDRICAL_SURFACE,
  // CONICAL_SURFACE, PLANE & true CIRCLE edges (OpenCASCADE / SolidWorks / Creo verified)
  // =========================================================================
  function fmt(n) {
    const v = Math.abs(n) < 1e-9 ? 0 : n;
    const s = v.toFixed(6).replace(/0+$/, '');
    return s.endsWith('.') ? s + '0' : s;
  }

  function addAnalyticRevolvedSolid(add, name, segments) {
    // Guarantee CCW winding in (R, Z) plane so all surface normals point strictly outward
    const poly = [];
    for (const seg of segments) {
      if (seg.type === 'line') {
        poly.push([seg.r0, seg.z0]);
      } else {
        for (let k = 0; k < 16; k++) {
          const phi = seg.phi0 + (seg.phi1 - seg.phi0) * (k / 16);
          poly.push([seg.rCenter + seg.rRad * Math.cos(phi), seg.halfW * Math.sin(phi)]);
        }
      }
    }
    let area2 = 0;
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length];
      area2 += a[0] * b[1] - b[0] * a[1];
    }
    if (area2 < 0) {
      segments = segments.slice().reverse().map(seg => {
        if (seg.type === 'line') return { type: 'line', r0: seg.r1, z0: seg.z1, r1: seg.r0, z1: seg.z0 };
        return { ...seg, phi0: seg.phi1, phi1: seg.phi0 };
      });
    }

    const N = segments.length;
    const vPos = [], vNeg = [], corners = [];
    for (let i = 0; i < N; i++) {
      const seg = segments[i];
      const r = seg.type === 'line' ? seg.r0 : seg.rCenter + seg.rRad * Math.cos(seg.phi0);
      const z = seg.type === 'line' ? seg.z0 : seg.halfW * Math.sin(seg.phi0);
      corners.push([r, z]);
      const cpP = add(`CARTESIAN_POINT('',(${fmt(r)},0.0,${fmt(z)}))`);
      vPos.push(add(`VERTEX_POINT('',#${cpP})`));
      const cpN = add(`CARTESIAN_POINT('',(${fmt(-r)},0.0,${fmt(z)}))`);
      vNeg.push(add(`VERTEX_POINT('',#${cpN})`));
    }

    const zAxisDir = add(`DIRECTION('',(0.0,0.0,1.0))`);
    const negZDir = add(`DIRECTION('',(0.0,0.0,-1.0))`);
    const xAxisDir = add(`DIRECTION('',(1.0,0.0,0.0))`);
    const negXDir = add(`DIRECTION('',(-1.0,0.0,0.0))`);
    const yAxisDir = add(`DIRECTION('',(0.0,1.0,0.0))`);
    const negYDir = add(`DIRECTION('',(0.0,-1.0,0.0))`);
    const originPt = add(`CARTESIAN_POINT('',(0.0,0.0,0.0))`);
    const revAxis = add(`AXIS1_PLACEMENT('',#${originPt},#${zAxisDir})`);

    const cTop = [], cBot = [];
    for (let i = 0; i < N; i++) {
      const [r, z] = corners[i];
      const ctr = add(`CARTESIAN_POINT('',(0.0,0.0,${fmt(z)}))`);
      const ax = add(`AXIS2_PLACEMENT_3D('',#${ctr},#${zAxisDir},#${xAxisDir})`);
      const circ = add(`CIRCLE('',#${ax},${fmt(r)})`);
      cTop.push(add(`EDGE_CURVE('',#${vPos[i]},#${vNeg[i]},#${circ},.T.)`));
      cBot.push(add(`EDGE_CURVE('',#${vNeg[i]},#${vPos[i]},#${circ},.T.)`));
    }

    const makeMeridianCurve = (seg, s) => {
      if (seg.type === 'line') {
        const p0 = [s * seg.r0, 0, seg.z0];
        const p1 = [s * seg.r1, 0, seg.z1];
        const dx = p1[0] - p0[0], dz = p1[2] - p0[2];
        const d = Math.hypot(dx, dz) || 1;
        const lp = add(`CARTESIAN_POINT('',(${fmt(p0[0])},0.0,${fmt(p0[2])}))`);
        const dir = add(`DIRECTION('',(${fmt(dx / d)},0.0,${fmt(dz / d)}))`);
        const vec = add(`VECTOR('',#${dir},1.0)`);
        return { curve: add(`LINE('',#${lp},#${vec})`), sameSense: true };
      }
      const ctr = add(`CARTESIAN_POINT('',(${fmt(s * seg.rCenter)},0.0,0.0))`);
      let refDir, normDir, a1, a2, sameSense;
      if (seg.rRad >= seg.halfW) {
        refDir = s > 0 ? xAxisDir : negXDir;
        normDir = s > 0 ? negYDir : yAxisDir;
        a1 = seg.rRad; a2 = seg.halfW;
        sameSense = (seg.phi1 > seg.phi0);
      } else {
        refDir = zAxisDir;
        normDir = s > 0 ? yAxisDir : negYDir;
        a1 = seg.halfW; a2 = seg.rRad;
        sameSense = (seg.phi1 < seg.phi0);
      }
      const ax = add(`AXIS2_PLACEMENT_3D('',#${ctr},#${normDir},#${refDir})`);
      const ell = add(`ELLIPSE('',#${ax},${fmt(a1)},${fmt(a2)})`);
      return { curve: ell, sameSense };
    };

    const mPos = [], mNeg = [], mPosCurves = [];
    for (let i = 0; i < N; i++) {
      const iNext = (i + 1) % N;
      const mp = makeMeridianCurve(segments[i], +1);
      const mn = makeMeridianCurve(segments[i], -1);
      mPosCurves.push(mp.curve);
      mPos.push(add(`EDGE_CURVE('',#${vPos[i]},#${vPos[iNext]},#${mp.curve},${mp.sameSense ? '.T.' : '.F.'})`));
      mNeg.push(add(`EDGE_CURVE('',#${vNeg[i]},#${vNeg[iNext]},#${mn.curve},${mn.sameSense ? '.T.' : '.F.'})`));
    }

    const faceIds = [];
    for (let i = 0; i < N; i++) {
      const iNext = (i + 1) % N;
      const seg = segments[i];
      const [r0, z0] = corners[i];
      const [r1, z1] = corners[iNext];

      let surfId, surfSameSense;
      if (seg.type === 'line') {
        const dr = r1 - r0, dz = z1 - z0;
        if (Math.abs(dz) < 1e-6) {
          const pPt = add(`CARTESIAN_POINT('',(0.0,0.0,${fmt(z0)}))`);
          const pNorm = dr < 0 ? zAxisDir : negZDir;
          const pAx = add(`AXIS2_PLACEMENT_3D('',#${pPt},#${pNorm},#${xAxisDir})`);
          surfId = add(`PLANE('',#${pAx})`);
          surfSameSense = true;
        } else if (Math.abs(dr) < 1e-6) {
          const cPt = add(`CARTESIAN_POINT('',(0.0,0.0,${fmt(z0)}))`);
          const cAx = add(`AXIS2_PLACEMENT_3D('',#${cPt},#${zAxisDir},#${xAxisDir})`);
          surfId = add(`CYLINDRICAL_SURFACE('',#${cAx},${fmt(r0)})`);
          surfSameSense = (dz > 0);
        } else {
          const semiAngle = Math.atan2(Math.abs(dr), Math.abs(dz));
          const cPt = add(`CARTESIAN_POINT('',(0.0,0.0,${fmt(z0)}))`);
          const cDir = (dr * dz > 0) ? zAxisDir : negZDir;
          const cAx = add(`AXIS2_PLACEMENT_3D('',#${cPt},#${cDir},#${xAxisDir})`);
          surfId = add(`CONICAL_SURFACE('',#${cAx},${fmt(r0)},${fmt(semiAngle)})`);
          surfSameSense = (dz > 0);
        }
      } else {
        surfId = add(`SURFACE_OF_REVOLUTION('',#${mPosCurves[i]},#${revAxis})`);
        const mpSame = (seg.rRad >= seg.halfW) ? (seg.phi1 > seg.phi0) : (seg.phi1 < seg.phi0);
        surfSameSense = !mpSame;
      }

      const oeT1 = add(`ORIENTED_EDGE('',*,*,#${cTop[i]},.T.)`);
      const oeT2 = add(`ORIENTED_EDGE('',*,*,#${mNeg[i]},.T.)`);
      const oeT3 = add(`ORIENTED_EDGE('',*,*,#${cTop[iNext]},.F.)`);
      const oeT4 = add(`ORIENTED_EDGE('',*,*,#${mPos[i]},.F.)`);
      const loopT = add(`EDGE_LOOP('',(#${oeT1},#${oeT2},#${oeT3},#${oeT4}))`);
      const bndT = add(`FACE_OUTER_BOUND('',#${loopT},.T.)`);
      faceIds.push(add(`ADVANCED_FACE('',(#${bndT}),#${surfId},${surfSameSense ? '.T.' : '.F.'})`));

      const oeB1 = add(`ORIENTED_EDGE('',*,*,#${cBot[i]},.T.)`);
      const oeB2 = add(`ORIENTED_EDGE('',*,*,#${mPos[i]},.T.)`);
      const oeB3 = add(`ORIENTED_EDGE('',*,*,#${cBot[iNext]},.F.)`);
      const oeB4 = add(`ORIENTED_EDGE('',*,*,#${mNeg[i]},.F.)`);
      const loopB = add(`EDGE_LOOP('',(#${oeB1},#${oeB2},#${oeB3},#${oeB4}))`);
      const bndB = add(`FACE_OUTER_BOUND('',#${loopB},.T.)`);
      faceIds.push(add(`ADVANCED_FACE('',(#${bndB}),#${surfId},${surfSameSense ? '.T.' : '.F.'})`));
    }

    const shell = add(`CLOSED_SHELL('${name}',(${faceIds.map(f => '#' + f).join(',')}))`);
    return add(`MANIFOLD_SOLID_BREP('${name}',#${shell})`);
  }

  // Build closed 6-quad-face hexahedron (zero diagonal triangle splits) for optional 3D tread knobs
  function addQuadHexSolid(add, s) {
    const vIds = s.verts.map(v => {
      const cp = add(`CARTESIAN_POINT('',(${fmt(v[0])},${fmt(v[1])},${fmt(v[2])}))`);
      return add(`VERTEX_POINT('',#${cp})`);
    });
    const edgeMap = new Map();
    const getOE = (i1, i2) => {
      const forward = i1 < i2;
      const key = forward ? `${i1}_${i2}` : `${i2}_${i1}`;
      let ecId = edgeMap.get(key);
      if (!ecId) {
        const a = forward ? i1 : i2, b = forward ? i2 : i1;
        const pA = s.verts[a], pB = s.verts[b];
        const dx = pB[0] - pA[0], dy = pB[1] - pA[1], dz = pB[2] - pA[2];
        const d = Math.hypot(dx, dy, dz) || 1;
        const dir = add(`DIRECTION('',(${fmt(dx / d)},${fmt(dy / d)},${fmt(dz / d)}))`);
        const vec = add(`VECTOR('',#${dir},1.0)`);
        const lp = add(`CARTESIAN_POINT('',(${fmt(pA[0])},${fmt(pA[1])},${fmt(pA[2])}))`);
        const line = add(`LINE('',#${lp},#${vec})`);
        ecId = add(`EDGE_CURVE('',#${vIds[a]},#${vIds[b]},#${line},.T.)`);
        edgeMap.set(key, ecId);
      }
      return add(`ORIENTED_EDGE('',*,*,#${ecId},${forward ? '.T.' : '.F.'})`);
    };
    // 6 quad faces of the 8-vertex tapered frustum
    const quads = [
      [0, 3, 2, 1], [4, 5, 6, 7],
      [0, 1, 5, 4], [1, 2, 6, 5],
      [2, 3, 7, 6], [3, 0, 4, 7]
    ];
    // Verify outward winding using center-to-face dot product
    const cx = s.verts.reduce((a, v) => a + v[0], 0) / 8;
    const cy = s.verts.reduce((a, v) => a + v[1], 0) / 8;
    const cz = s.verts.reduce((a, v) => a + v[2], 0) / 8;
    const faceIds = [];
    for (let q of quads) {
      const p0 = s.verts[q[0]], p1 = s.verts[q[1]], p2 = s.verts[q[2]];
      let ux = p1[0] - p0[0], uy = p1[1] - p0[1], uz = p1[2] - p0[2];
      let vx = p2[0] - p0[0], vy = p2[1] - p0[1], vz = p2[2] - p0[2];
      let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      const mx = (p0[0] + p1[0] + p2[0] + s.verts[q[3]][0]) / 4 - cx;
      const my = (p0[1] + p1[1] + p2[1] + s.verts[q[3]][1]) / 4 - cy;
      const mz = (p0[2] + p1[2] + p2[2] + s.verts[q[3]][2]) / 4 - cz;
      if (nx * mx + ny * my + nz * mz < 0) {
        q = [q[0], q[3], q[2], q[1]];
        nx = -nx; ny = -ny; nz = -nz;
        const p1n = s.verts[q[1]];
        ux = p1n[0] - p0[0]; uy = p1n[1] - p0[1]; uz = p1n[2] - p0[2];
      }
      const nLen = Math.hypot(nx, ny, nz) || 1;
      const uLen = Math.hypot(ux, uy, uz) || 1;
      const fp = add(`CARTESIAN_POINT('',(${fmt(p0[0])},${fmt(p0[1])},${fmt(p0[2])}))`);
      const fNorm = add(`DIRECTION('',(${fmt(nx / nLen)},${fmt(ny / nLen)},${fmt(nz / nLen)}))`);
      const fRef = add(`DIRECTION('',(${fmt(ux / uLen)},${fmt(uy / uLen)},${fmt(uz / uLen)}))`);
      const fAxis = add(`AXIS2_PLACEMENT_3D('',#${fp},#${fNorm},#${fRef})`);
      const plane = add(`PLANE('',#${fAxis})`);
      const loop = add(`EDGE_LOOP('',(#${getOE(q[0], q[1])},#${getOE(q[1], q[2])},#${getOE(q[2], q[3])},#${getOE(q[3], q[0])}))`);
      const bound = add(`FACE_OUTER_BOUND('',#${loop},.T.)`);
      faceIds.push(add(`ADVANCED_FACE('',(#${bound}),#${plane},.T.)`));
    }
    const shell = add(`CLOSED_SHELL('${s.name}',(${faceIds.map(f => '#' + f).join(',')}))`);
    return add(`MANIFOLD_SOLID_BREP('${s.name}',#${shell})`);
  }

  function buildAnalyticEnvelopeSegments(m) {
    const rBead = m.rBead;
    const rTop = m.rEnvOuter;
    const halfW = m.envW / 2;
    const halfRim = Math.min(halfW - 2, m.rimOuterW / 2 + m.latC * 0.65);
    const hTotal = Math.max(18, rTop - rBead);
    const rCenter = rBead + hTotal * 0.40;
    const rRad = rTop - rCenter;
    const phiMax = Math.PI * 0.64;
    const rEnd = rCenter + rRad * Math.cos(phiMax);
    const zEnd = halfW * Math.sin(phiMax);
    return [
      { type: 'ellipse', rCenter, rRad, halfW, phi0: -phiMax, phi1: phiMax },
      { type: 'line', r0: rEnd, z0: zEnd, r1: rBead - 4, z1: halfRim },
      { type: 'line', r0: rBead - 4, z0: halfRim, r1: rBead - 4, z1: -halfRim },
      { type: 'line', r0: rBead - 4, z0: -halfRim, r1: rEnd, z1: -zEnd }
    ];
  }

  function buildAnalyticCasingSegments(m) {
    const rBead = m.rBead;
    const rTop = m.rCasingOuter;
    const halfW = m.casingW / 2;
    const halfRim = m.rimW / 2;
    const hTotal = Math.max(12, rTop - rBead);
    const rCenter = rBead + hTotal * 0.42;
    const rRad = rTop - rCenter;
    const phiMax = Math.PI * 0.62;
    const rEnd = rCenter + rRad * Math.cos(phiMax);
    const zEnd = halfW * Math.sin(phiMax);
    return [
      { type: 'ellipse', rCenter, rRad, halfW, phi0: -phiMax, phi1: phiMax },
      { type: 'line', r0: rEnd, z0: zEnd, r1: rBead - 2, z1: halfRim },
      { type: 'line', r0: rBead - 2, z0: halfRim, r1: rBead - 2, z1: -halfRim },
      { type: 'line', r0: rBead - 2, z0: -halfRim, r1: rEnd, z1: -zEnd }
    ];
  }

  function buildAnalyticRimSegments(m) {
    const pts = buildRimProfileRZ(m);
    const segs = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      segs.push({ type: 'line', r0: a[0], z0: a[1], r1: b[0], z1: b[1] });
    }
    return segs;
  }

  function generateSTEP(m, mode) {
    let id = 1;
    const lines = [];
    const add = str => { const cur = id++; lines.push(`#${cur}=${str};`); return cur; };

    const now = new Date().toISOString().slice(0, 19);
    const safeTag = `${Math.round(m.etrtoW)}-${Math.round(m.bsd)}_Rim${Math.round(m.rimW)}_Env${Math.round(m.envW)}x${Math.round(m.envOD)}`;
    const fname = `BikeTire_${safeTag}_${mode}.stp`;

    const appCtx = add(`APPLICATION_CONTEXT('automotive_design')`);
    add(`APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,#${appCtx})`);
    const prodCtx = add(`PRODUCT_CONTEXT('',#${appCtx},'mechanical')`);
    const prod = add(`PRODUCT('${fname}','${fname}','Generated by BikeDesignGuideLine Analytic Smooth Tire CAD',(#${prodCtx}))`);
    add(`PRODUCT_RELATED_PRODUCT_CATEGORY('part','',(#${prod}))`);
    const pdf = add(`PRODUCT_DEFINITION_FORMATION('','',#${prod})`);
    const pdCtx = add(`PRODUCT_DEFINITION_CONTEXT('part definition',#${appCtx},'design')`);
    const pd = add(`PRODUCT_DEFINITION('design','',#${pdf},#${pdCtx})`);
    const pds = add(`PRODUCT_DEFINITION_SHAPE('','',#${pd})`);

    const uLen = add(`(LENGTH_UNIT()NAMED_UNIT(*)SI_UNIT(.MILLI.,.METRE.))`);
    const uAng = add(`(NAMED_UNIT(*)PLANE_ANGLE_UNIT()SI_UNIT($,.RADIAN.))`);
    const uSol = add(`(NAMED_UNIT(*)SI_UNIT($,.STERADIAN.)SOLID_ANGLE_UNIT())`);
    const unc = add(`UNCERTAINTY_MEASURE_WITH_UNIT(LENGTH_MEASURE(0.01),#${uLen},'distance_accuracy_value','confusion accuracy')`);
    const geomCtx = add(`(GEOMETRIC_REPRESENTATION_CONTEXT(3)GLOBAL_UNCERTAINTY_ASSIGNED_CONTEXT((#${unc}))GLOBAL_UNIT_ASSIGNED_CONTEXT((#${uLen},#${uAng},#${uSol}))REPRESENTATION_CONTEXT('Context3D','3D Context with UNIT and UNCERTAINTY'))`);

    const originPt = add(`CARTESIAN_POINT('',(0.0,0.0,0.0))`);
    const zDir = add(`DIRECTION('',(0.0,0.0,1.0))`);
    const xDir = add(`DIRECTION('',(1.0,0.0,0.0))`);
    const rootPlacement = add(`AXIS2_PLACEMENT_3D('',#${originPt},#${zDir},#${xDir})`);

    const brepIds = [];
    if (mode === 'clearance') {
      brepIds.push(addAnalyticRevolvedSolid(add, 'Tire_Clearance_Envelope', buildAnalyticEnvelopeSegments(m)));
      brepIds.push(addAnalyticRevolvedSolid(add, 'Tire_Casing_Nominal', buildAnalyticCasingSegments(m)));
      brepIds.push(addAnalyticRevolvedSolid(add, 'Rim_Profile', buildAnalyticRimSegments(m)));
    } else {
      brepIds.push(addAnalyticRevolvedSolid(add, 'Rim_Profile', buildAnalyticRimSegments(m)));
      brepIds.push(addAnalyticRevolvedSolid(add, 'Tire_Casing', buildAnalyticCasingSegments(m)));
      if (state.exportKnobsInStep) {
        const knobSolids = buildTreadKnobSolids(m, 28);
        for (const k of knobSolids) brepIds.push(addQuadHexSolid(add, k));
      }
    }

    const shapeRep = add(`ADVANCED_BREP_SHAPE_REPRESENTATION('${fname}',(#${rootPlacement},${brepIds.map(b => '#' + b).join(',')}),#${geomCtx})`);
    add(`SHAPE_DEFINITION_REPRESENTATION(#${pds},#${shapeRep})`);

    return {
      filename: fname,
      content: [
        'ISO-10303-21;',
        'HEADER;',
        `FILE_DESCRIPTION(('BikeDesignGuideLine Analytic Smooth Tire 3D CAD (${mode})'),'2;1');`,
        `FILE_NAME('${fname}','${now}',('BikeDesignGuideLine'),('R&D Spec Manual'),'Pure-JS Analytic STEP AP214 Generator','BikeDesignGuideLine','');`,
        `FILE_SCHEMA(('AUTOMOTIVE_DESIGN { 1 0 10303 214 1 1 1 1 }'));`,
        'ENDSEC;',
        'DATA;',
        ...lines,
        'ENDSEC;',
        'END-ISO-10303-21;',
        ''
      ].join('\n')
    };
  }

  function generateSTL(m, mode) {
    const solids = buildSolidsForExport(m, mode);
    const safeTag = `${Math.round(m.etrtoW)}-${Math.round(m.bsd)}_Rim${Math.round(m.rimW)}_Env${Math.round(m.envW)}x${Math.round(m.envOD)}`;
    const fname = `BikeTire_${safeTag}_${mode}.stl`;
    const out = ['solid BikeTireClearance'];
    for (const s of solids) {
      for (const [i0, i1, i2] of s.tris) {
        const p0 = s.verts[i0], p1 = s.verts[i1], p2 = s.verts[i2];
        const ux = p1[0] - p0[0], uy = p1[1] - p0[1], uz = p1[2] - p0[2];
        const vx = p2[0] - p0[0], vy = p2[1] - p0[1], vz = p2[2] - p0[2];
        const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
        const nLen = Math.hypot(nx, ny, nz) || 1;
        out.push(`  facet normal ${fmt(nx / nLen)} ${fmt(ny / nLen)} ${fmt(nz / nLen)}`);
        out.push('    outer loop');
        out.push(`      vertex ${fmt(p0[0])} ${fmt(p0[1])} ${fmt(p0[2])}`);
        out.push(`      vertex ${fmt(p1[0])} ${fmt(p1[1])} ${fmt(p1[2])}`);
        out.push(`      vertex ${fmt(p2[0])} ${fmt(p2[1])} ${fmt(p2[2])}`);
        out.push('    endloop');
        out.push('  endfacet');
      }
    }
    out.push('endsolid BikeTireClearance');
    return { filename: fname, content: out.join('\n') };
  }

  function triggerDownload(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  // =========================================================================
  // 3D INTERACTIVE CANVAS RENDERER + 2D ENGINEERING CROSS-SECTION VIEW
  // =========================================================================
  function hexToRgb(hex) {
    const n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function draw3D(canvas, m) {
    if (!canvas) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = canvas.clientWidth || 700;
    const H = canvas.clientHeight || 420;
    if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Dark CAD viewport background
    ctx.fillStyle = '#0b1120';
    ctx.fillRect(0, 0, W, H);

    const cyaw = Math.cos(state.yaw * Math.PI / 180), syaw = Math.sin(state.yaw * Math.PI / 180);
    const cp = Math.cos(state.pitch * Math.PI / 180), sp = Math.sin(state.pitch * Math.PI / 180);
    const scale = (Math.min(W, H) * 0.84 / Math.max(460, m.envOD)) * state.zoom;

    const cy = (state.panY || 0) * m.rTireOuter;
    const proj = pt => {
      const x = pt[0], y = pt[1] - cy, z = pt[2];
      const x1 = x * cyaw + z * syaw;
      const z1 = -x * syaw + z * cyaw;
      const y2 = y * cp - z1 * sp;
      const z2 = y * sp + z1 * cp;
      return [W / 2 + x1 * scale, H / 2 - y2 * scale, z2];
    };

    const drawSeg = (a, b, col, width, dash) => {
      const pa = proj(a), pb = proj(b);
      ctx.save();
      ctx.strokeStyle = col;
      ctx.lineWidth = width;
      if (dash) ctx.setLineDash(dash);
      ctx.beginPath();
      ctx.moveTo(pa[0], pa[1]);
      ctx.lineTo(pb[0], pb[1]);
      ctx.stroke();
      ctx.restore();
    };

    // Reference axes: Axle (Z), Vertical (Y), Forward (X)
    const rRef = m.rEnvOuter + 28;
    drawSeg([-rRef, 0, 0], [rRef, 0, 0], '#334155', 1.1, [5, 4]);
    drawSeg([0, -rRef, 0], [0, rRef, 0], '#334155', 1.1, [5, 4]);
    drawSeg([0, 0, -m.envW * 1.1], [0, 0, m.envW * 1.1], '#94a3b8', 2.0, null);

    // Subtle hub & spokes schematic so wheel orientation is unmistakable
    const rHub = 26;
    for (let s = 0; s < 16; s++) {
      const a = (s / 16) * Math.PI * 2;
      const zSide = (s % 2 === 0 ? 1 : -1) * 26;
      drawSeg([rHub * Math.cos(a), rHub * Math.sin(a), zSide],
              [m.rRimInner * Math.cos(a + 0.14), m.rRimInner * Math.sin(a + 0.14), 0],
              'rgba(148,163,184,0.22)', 1.0, null);
    }

    const solids = buildSolidsForPreview(m);
    const faces = [];
    const lightDir = [0.42, 0.72, 0.55];
    const lLen = Math.hypot(...lightDir);
    lightDir[0] /= lLen; lightDir[1] /= lLen; lightDir[2] /= lLen;

    for (const s of solids) {
      const rgb = hexToRgb(s.color);
      const pv = s.verts.map(proj);
      for (const [i0, i1, i2] of s.tris) {
        const a = pv[i0], b = pv[i1], c = pv[i2];
        // Back-face cull in screen space for opaque solids (keeps rendering snappy)
        const cross2d = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
        if (s.alpha > 0.9 && cross2d > 0) continue;

        const v0 = s.verts[i0], v1 = s.verts[i1], v2 = s.verts[i2];
        const ux = v1[0] - v0[0], uy = v1[1] - v0[1], uz = v1[2] - v0[2];
        const vx = v2[0] - v0[0], vy = v2[1] - v0[1], vz = v2[2] - v0[2];
        const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
        const nLen = Math.hypot(nx, ny, nz) || 1;
        const ndl = Math.abs((nx * lightDir[0] + ny * lightDir[1] + nz * lightDir[2]) / nLen);
        const shade = 0.42 + 0.58 * ndl;
        const depth = (a[2] + b[2] + c[2]) / 3;
        faces.push({
          a, b, c, depth,
          alpha: s.alpha,
          isKnob: !!s.isKnob,
          fill: `rgba(${Math.round(rgb[0] * shade)},${Math.round(rgb[1] * shade)},${Math.round(rgb[2] * shade)},${s.alpha})`,
          stroke: s.alpha < 0.5 ? 'rgba(34,211,238,0.22)' : (s.isKnob ? 'rgba(148,163,184,0.28)' : null)
        });
      }
    }

    faces.sort((f1, f2) => f1.depth - f2.depth);
    for (const f of faces) {
      ctx.beginPath();
      ctx.moveTo(f.a[0], f.a[1]);
      ctx.lineTo(f.b[0], f.b[1]);
      ctx.lineTo(f.c[0], f.c[1]);
      ctx.closePath();
      ctx.fillStyle = f.fill;
      ctx.fill();
      if (f.stroke) {
        ctx.strokeStyle = f.stroke;
        ctx.lineWidth = f.isKnob ? 0.65 : 0.55;
        ctx.stroke();
      }
    }

    // HUD Overlay
    ctx.fillStyle = 'rgba(15,23,42,0.78)';
    ctx.fillRect(10, 10, 278, 56);
    ctx.strokeStyle = 'rgba(56,189,248,0.35)';
    ctx.lineWidth = 1;
    ctx.strokeRect(10, 10, 278, 56);
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '600 11.5px "JetBrains Mono", monospace';
    ctx.fillText(`ETRTO ${m.etrtoLabel} · Rim ${m.rimW.toFixed(0)}mm`, 18, 28);
    ctx.fillStyle = '#38bdf8';
    ctx.fillText(`包絡外徑 Ø${m.envOD.toFixed(1)} × 寬 ${m.envW.toFixed(1)} mm`, 18, 45);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '10.5px "Inter", sans-serif';
    ctx.fillText('滑鼠拖曳旋轉 · 滾輪縮放 · 原點 = 輪軸中心 (0,0,0)', 18, 60);
  }

  // 2D Engineering Cross-Section Inspector (Rim + Tire Casing + Knobs + Clearance Envelope)
  function drawCrossSection(canvas, m) {
    if (!canvas) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = canvas.clientWidth || 320;
    const H = canvas.clientHeight || 420;
    if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, W, H);

    // Map cross-section (Z horizontal, R vertical) to canvas
    const rMin = m.rRimInner - 8;
    const rMax = m.rEnvOuter + 14;
    const zMax = Math.max(48, m.envW / 2 + 22);
    const spanR = rMax - rMin;
    const spanZ = zMax * 2;
    const sc = Math.min((W - 44) / spanZ, (H - 72) / spanR);
    const ox = W / 2;
    const oy = H - 34;
    const px = z => ox + z * sc;
    const py = r => oy - (r - rMin) * sc;

    // Centerline Z=0
    ctx.save();
    ctx.strokeStyle = 'rgba(148,163,184,0.35)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(ox, 26);
    ctx.lineTo(ox, H - 16);
    ctx.stroke();
    ctx.restore();

    const drawPoly = (pts, fill, stroke, lw, dash) => {
      ctx.save();
      ctx.beginPath();
      pts.forEach(([r, z], idx) => {
        if (idx === 0) ctx.moveTo(px(z), py(r));
        else ctx.lineTo(px(z), py(r));
      });
      ctx.closePath();
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lw || 1.5;
        if (dash) ctx.setLineDash(dash);
        ctx.stroke();
      }
      ctx.restore();
    };

    // 1. Clearance Envelope
    drawPoly(buildClearanceEnvelopeProfileRZ(m), 'rgba(34,211,238,0.14)', '#22d3ee', 1.8, [6, 4]);
    // 2. Tire Casing
    drawPoly(buildCasingProfileRZ(m), 'rgba(51,65,85,0.85)', '#cbd5e1', 1.6, null);
    // 3. Profile Knobs in cross-section
    if (m.knobH >= 1.0 && state.pattern !== 'slick') {
      const phis = [-0.74, -0.43, -0.14, 0.14, 0.43, 0.74];
      ctx.fillStyle = '#475569';
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1;
      for (const phi of phis) {
        const pt = sampleCasingArch(m, phi);
        const kh = m.knobH * (Math.abs(phi) > 0.6 ? 1.06 : 1.0);
        const kw = Math.max(4, m.casingW * 0.11);
        const tr = -pt.nz, tz = pt.nr; // tangent
        const p1 = [pt.r - tr * kw / 2, pt.z - tz * kw / 2];
        const p2 = [pt.r + tr * kw / 2, pt.z + tz * kw / 2];
        const p3 = [pt.r + pt.nr * kh + tr * kw * 0.38, pt.z + pt.nz * kh + tz * kw * 0.38];
        const p4 = [pt.r + pt.nr * kh - tr * kw * 0.38, pt.z + pt.nz * kh - tz * kw * 0.38];
        drawPoly([p1, p2, p3, p4], '#334155', '#94a3b8', 1, null);
      }
    }
    // 4. Rim Cross-Section
    drawPoly(buildRimProfileRZ(m), 'rgba(148,163,184,0.85)', '#f8fafc', 1.5, null);

    // Dimension Callouts
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.fillText('2D 剖面尺寸 (Cross-Section)', 12, 20);

    // Rim Inner Width arrow
    const yRim = py(m.rBead - 3);
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(px(-m.rimW / 2), yRim);
    ctx.lineTo(px(m.rimW / 2), yRim);
    ctx.stroke();
    ctx.fillStyle = '#facc15';
    ctx.font = '600 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`框內寬 ${m.rimW.toFixed(0)}`, ox, yRim + 13);

    // Tire Width line
    const yMid = py(m.rBead + (m.rCasingOuter - m.rBead) * 0.45);
    ctx.strokeStyle = '#f8fafc';
    ctx.beginPath();
    ctx.moveTo(px(-m.nominalW / 2), yMid);
    ctx.lineTo(px(m.nominalW / 2), yMid);
    ctx.stroke();
    ctx.fillStyle = '#f8fafc';
    ctx.fillText(`胎寬 ${m.nominalW.toFixed(1)}`, ox, yMid - 5);

    // Clearance Envelope Width top bar
    const yEnvTop = py(m.rEnvOuter) - 10;
    ctx.strokeStyle = '#22d3ee';
    ctx.beginPath();
    ctx.moveTo(px(-m.envW / 2), yEnvTop);
    ctx.lineTo(px(m.envW / 2), yEnvTop);
    ctx.stroke();
    ctx.fillStyle = '#22d3ee';
    ctx.fillText(`包絡寬 ${m.envW.toFixed(1)} mm`, ox, yEnvTop - 5);

    // Right side OD callout
    ctx.textAlign = 'left';
    ctx.fillStyle = '#94a3b8';
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.fillText(`胎外徑 Ø${m.nominalOD.toFixed(1)}`, 12, H - 20);
    ctx.fillStyle = '#22d3ee';
    ctx.fillText(`包絡 Ø${m.envOD.toFixed(1)}`, 12, H - 7);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText(`BSD ${m.bsd} · 齒高 ${m.knobH.toFixed(1)}`, W - 12, H - 7);
    ctx.textAlign = 'left';
  }

  // =========================================================================
  // UI RENDERING & INTERACTION BINDING
  // =========================================================================
  function buildHTML() {
    const m = computeModel();
    const groups = [...new Set(TIRE_PRESETS.map(p => p.group))];
    const presetOpts = groups.map(g => `
      <optgroup label="${g}">
        ${TIRE_PRESETS.filter(p => p.group === g).map(p =>
          `<option value="${p.id}" ${state.presetId === p.id ? 'selected' : ''}>${p.name} (${p.etrtoW}-${p.bsd})</option>`
        ).join('')}
      </optgroup>
    `).join('') + `<option value="custom" ${state.presetId === 'custom' ? 'selected' : ''}>自訂輪胎參數 (Custom ETRTO)</option>`;

    const bsdOpts = BSD_OPTIONS.map(o =>
      `<option value="${o.bsd}" ${Number(state.bsd) === o.bsd ? 'selected' : ''}>${o.label}</option>`
    ).join('');

    const frenchOpts = `<option value="">快速套用法制尺寸...</option>` + FRENCH_PRESETS.map(f =>
      `<option value="${f.id}">${f.label} → ${f.w}-${f.bsd}</option>`
    ).join('');

    const imperialOpts = `<option value="">快速套用英制尺寸...</option>` + IMPERIAL_PRESETS.map(im =>
      `<option value="${im.id}">${im.label} → ${im.w}-${im.bsd}</option>`
    ).join('');

    const patternOpts = Object.entries(PATTERN_LABELS).map(([k, v]) =>
      `<option value="${k}" ${state.pattern === k ? 'selected' : ''}>${v}</option>`
    ).join('');

    return `
      <section class="surface surface-pad" id="tire-clearance-cad-section" style="margin-top:16px;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
          <div>
            <div class="section-kicker" style="margin-bottom:4px;">3D CAD · TIRE CLEARANCE ENVELOPE (ISO 4210)</div>
            <h3 class="sub-heading" style="margin:0;">輪胎空間包絡體 3D 預覽與 STEP (.stp) 下載工具（Clearance Mode）</h3>
            <p style="margin:4px 0 0;font-size:0.84rem;color:var(--text-secondary);">
              內建 Maxxis 原廠圖面實測胎型與 3D 立體花紋，支援 ISO/ETRTO、法制、英制三系統即時換算與輪框內寬膨脹修正，直接輸出 SolidWorks / Creo / NX 可開的實體 STEP (.stp) 與 STL。
            </p>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="tab-btn ${state.viewMode === 'clearance' ? 'active' : ''}" data-tc-mode="clearance">★ 空間包絡體 (Clearance Mode)</button>
            <button type="button" class="tab-btn ${state.viewMode === 'assembly' ? 'active' : ''}" data-tc-mode="assembly">實體輪胎 + 3D 花紋</button>
          </div>
        </div>

        <!-- 3-System Sizing Pitfall Quick Guide -->
        <div class="callout" style="margin-bottom:14px;padding:10px 14px;font-size:0.81rem;">
          <strong>三種輪胎標示系統重點：</strong>
          <span class="mono">ISO / ETRTO</span>（最準，如 <code>25-622</code>、<code>57-584</code>，直接標示胎寬-輪框內徑 BSD）；
          <span class="mono">法制</span>（公路/礫石如 <code>700×25C</code>、<code>650B</code>，700C 與 28/29 吋其實都是 <strong>622 mm</strong> 輪框）；
          <span class="mono">英制</span>（登山/童車/折疊如 <code>26×2.10</code>、<code>20×1.75</code>，同為 20 吋卻有 406 與 451 兩種內徑，不能光靠幾吋互套）。
        </div>

        <!-- Controls Grid -->
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin-bottom:14px;">
          <div class="card" style="padding:10px 12px;">
            <label style="display:block;font-size:0.75rem;color:var(--text-muted);margin-bottom:4px;">1. 選擇已知輪胎模型 (含 Maxxis 原廠圖面)</label>
            <select id="tc-preset" class="input-select" style="width:100%;">${presetOpts}</select>
          </div>

          <div class="card" style="padding:10px 12px;">
            <label style="display:block;font-size:0.75rem;color:var(--text-muted);margin-bottom:4px;">2. ISO / ETRTO 精準參數 (胎寬 - BSD mm)</label>
            <div style="display:flex;gap:6px;align-items:center;">
              <input id="tc-etrto-w" type="number" min="18" max="130" step="1" value="${state.etrtoW}" style="width:64px;flex-shrink:0;" class="input-field" title="標稱胎寬 (mm)" />
              <span class="mono">-</span>
              <select id="tc-bsd" class="input-select" style="flex:1;min-width:0;width:100%;">${bsdOpts}</select>
            </div>
          </div>

          <div class="card" style="padding:10px 12px;">
            <label style="display:block;font-size:0.75rem;color:var(--text-muted);margin-bottom:4px;">3. 法制 / 英制快速換算帶入</label>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <select id="tc-french" class="input-select" style="width:100%;font-size:0.78rem;">${frenchOpts}</select>
              <select id="tc-imperial" class="input-select" style="width:100%;font-size:0.78rem;">${imperialOpts}</select>
            </div>
          </div>

          <div class="card" style="padding:10px 12px;">
            <label style="display:block;font-size:0.75rem;color:var(--text-muted);margin-bottom:4px;">4. 輪框內寬 / 框高 / 胎紋樣式</label>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:6px;">
              <div>
                <span style="font-size:0.7rem;color:var(--text-muted);">內寬 Rim W (mm)</span>
                <input id="tc-rim-w" type="number" min="13" max="55" step="1" value="${state.rimInnerW}" class="input-field" style="width:100%;" />
              </div>
              <div>
                <span style="font-size:0.7rem;color:var(--text-muted);">胎齒高 Knob (mm)</span>
                <input id="tc-knob-h" type="number" min="0.5" max="9.5" step="0.1" value="${state.knobH}" class="input-field" style="width:100%;" />
              </div>
            </div>
            <select id="tc-pattern" class="input-select" style="width:100%;font-size:0.78rem;">${patternOpts}</select>
          </div>
        </div>

        <!-- Clearance Margin Controls -->
        <div class="card" style="padding:10px 12px;margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span style="font-size:0.78rem;font-weight:600;">間隙規範預設：</span>
            <button type="button" class="icon-btn" data-tc-cl="4,4">ISO 4210 公路 (+4mm)</button>
            <button type="button" class="icon-btn" data-tc-cl="6,6">Gravel / XC (+6mm)</button>
            <button type="button" class="icon-btn" data-tc-cl="8,7">E-MTB / Trail (+8/7mm)</button>
            <button type="button" class="icon-btn" data-tc-cl="10,8">DH 泥濘極限 (+10/8mm)</button>
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:0.79rem;">
            <label style="display:flex;align-items:center;gap:4px;">徑向間隙
              <input id="tc-rad-c" type="number" min="0" max="20" step="0.5" value="${state.radialClearance}" class="input-field" style="width:58px;" /> mm
            </label>
            <label style="display:flex;align-items:center;gap:4px;">側向單邊間隙
              <input id="tc-lat-c" type="number" min="0" max="20" step="0.5" value="${state.lateralClearance}" class="input-field" style="width:58px;" /> mm
            </label>
            <label style="display:flex;align-items:center;gap:4px;cursor:pointer;">
              <input id="tc-tol" type="checkbox" ${state.includeTolerance ? 'checked' : ''} /> 含製造公差最壞值 (+${m.tolW}W / +${m.tolOD}OD)
            </label>
          </div>
        </div>

        <!-- 3D Viewport + 2D Cross-Section Split -->
        <div style="display:grid;grid-template-columns:minmax(0,2.1fr) minmax(260px,1fr);gap:12px;margin-bottom:14px;">
          <div style="position:relative;border-radius:10px;overflow:hidden;border:1px solid var(--border-subtle);background:#0b1120;">
            <canvas id="tc-canvas-3d" style="width:100%;height:420px;display:block;cursor:grab;"></canvas>
            <div style="position:absolute;bottom:10px;left:10px;display:flex;gap:5px;flex-wrap:wrap;">
              <button type="button" class="icon-btn" data-tc-view="-38,20,1.0,0" style="background:rgba(15,23,42,0.85);color:#e2e8f0;font-size:0.72rem;">等角 3D</button>
              <button type="button" class="icon-btn" data-tc-view="0,0,1.0,0" style="background:rgba(15,23,42,0.85);color:#e2e8f0;font-size:0.72rem;">側視 Side</button>
              <button type="button" class="icon-btn" data-tc-view="-90,0,1.0,0" style="background:rgba(15,23,42,0.85);color:#e2e8f0;font-size:0.72rem;">正視 Front</button>
              <button type="button" class="icon-btn" data-tc-view="-62,24,2.9,0.86" style="background:rgba(15,23,42,0.85);color:#38bdf8;font-size:0.72rem;">🔍 放大看花紋</button>
            </div>
          </div>
          <div style="border-radius:10px;overflow:hidden;border:1px solid var(--border-subtle);background:#0f172a;">
            <canvas id="tc-canvas-2d" style="width:100%;height:420px;display:block;"></canvas>
          </div>
        </div>

        <!-- Live Engineering Readout & Export Bar -->
        <div id="tc-metrics" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;margin-bottom:12px;"></div>
        <div id="tc-notes" style="font-size:0.81rem;color:var(--text-secondary);margin-bottom:14px;"></div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding-top:10px;border-top:1px solid var(--border-subtle);">
          <label style="display:flex;align-items:center;gap:6px;font-size:0.8rem;color:var(--text-secondary);cursor:pointer;">
            <input id="tc-step-knobs" type="checkbox" ${state.exportKnobsInStep ? 'checked' : ''} />
            實體模式匯出時包含 3D 胎紋顆粒 (體積較大，Clearance Mode 預設輸出平滑旋轉包絡體供 CAD 干涉檢查)
          </label>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn-primary" id="tc-dl-step-cl">⬇ 下載包絡體 STEP (.stp) — Clearance Mode</button>
            <button type="button" class="icon-btn" id="tc-dl-step-asm">⬇ 下載實體 STEP (.stp)</button>
            <button type="button" class="icon-btn" id="tc-dl-stl">⬇ 下載 STL (.stl)</button>
          </div>
        </div>
      </section>
    `;
  }

  function updateReadoutsAndCanvas(root) {
    const m = computeModel();
    const metricsEl = root.querySelector('#tc-metrics');
    if (metricsEl) {
      const badgeCls = m.rimStatus.level === 'ok' ? 'badge-blue' : 'badge-warn';
      metricsEl.innerHTML = `
        <div class="card" style="padding:9px 11px;">
          <div style="font-size:0.71rem;color:var(--text-muted);">三制對照 (ISO / 法 / 英)</div>
          <div class="mono" style="font-weight:700;font-size:0.9rem;margin-top:2px;">${m.etrtoLabel}</div>
          <div style="font-size:0.73rem;color:var(--text-secondary);">${m.frenchLabel} · ${m.imperialLabel}</div>
        </div>
        <div class="card" style="padding:9px 11px;">
          <div style="font-size:0.71rem;color:var(--text-muted);">裝框實測胎寬 / 胎體寬</div>
          <div class="mono" style="font-weight:700;font-size:0.9rem;margin-top:2px;">${m.nominalW.toFixed(1)} / ${m.casingW.toFixed(1)} mm</div>
          <div style="font-size:0.73rem;color:var(--text-secondary);">最壞設計胎寬 ${m.designW.toFixed(1)} mm</div>
        </div>
        <div class="card" style="padding:9px 11px;">
          <div style="font-size:0.71rem;color:var(--text-muted);">輪胎外徑 OD / 周長</div>
          <div class="mono" style="font-weight:700;font-size:0.9rem;margin-top:2px;">Ø${m.nominalOD.toFixed(1)} mm</div>
          <div style="font-size:0.73rem;color:var(--text-secondary);">半徑 ${(m.nominalOD / 2).toFixed(1)} · 周長 ${Math.round(m.circumference)} mm</div>
        </div>
        <div class="card" style="padding:9px 11px;border-color:rgba(34,211,238,0.45);">
          <div style="font-size:0.71rem;color:#0891b2;">★ Clearance 包絡總寬 / 外徑</div>
          <div class="mono" style="font-weight:700;font-size:0.92rem;margin-top:2px;color:#06b6d4;">${m.envW.toFixed(1)} × Ø${m.envOD.toFixed(1)} mm</div>
          <div style="font-size:0.73rem;color:var(--text-secondary);">包絡半徑 ${(m.envOD / 2).toFixed(1)} mm (+${m.radC}R / +${m.latC}L)</div>
        </div>
        <div class="card" style="padding:9px 11px;">
          <div style="font-size:0.71rem;color:var(--text-muted);">輪框內寬相容性檢核</div>
          <div style="margin-top:4px;"><span class="badge ${badgeCls}" style="white-space:normal;line-height:1.3;">${m.rimStatus.text}</span></div>
        </div>
      `;
    }

    const notesEl = root.querySelector('#tc-notes');
    if (notesEl) {
      const pNote = m.preset ? `<strong>模型備註：</strong>${m.preset.note}（建議胎壓 ${m.preset.pressure}）` :
        `<strong>自訂 ETRTO 模式：</strong>已依輪框內寬 ${m.rimW} mm 與胎齒高 ${m.knobH.toFixed(1)} mm 推算裝框剖面與包絡體。`;
      notesEl.innerHTML = pNote;
    }

    draw3D(root.querySelector('#tc-canvas-3d'), m);
    drawCrossSection(root.querySelector('#tc-canvas-2d'), m);
  }

  function mount(container) {
    const root = container.querySelector('#tire-clearance-cad-section');
    if (!root) return;

    const syncInputsFromState = () => {
      const setVal = (sel, v) => { const el = root.querySelector(sel); if (el) el.value = v; };
      setVal('#tc-preset', state.presetId);
      setVal('#tc-etrto-w', state.etrtoW);
      setVal('#tc-bsd', state.bsd);
      setVal('#tc-rim-w', state.rimInnerW);
      setVal('#tc-knob-h', state.knobH);
      setVal('#tc-pattern', state.pattern);
      setVal('#tc-rad-c', state.radialClearance);
      setVal('#tc-lat-c', state.lateralClearance);
    };

    // Preset change
    root.querySelector('#tc-preset')?.addEventListener('change', e => {
      if (e.target.value === 'custom') {
        state.presetId = 'custom';
      } else {
        applyPreset(e.target.value);
      }
      syncInputsFromState();
      updateReadoutsAndCanvas(root);
    });

    // French quick pick
    root.querySelector('#tc-french')?.addEventListener('change', e => {
      const f = FRENCH_PRESETS.find(x => x.id === e.target.value);
      if (!f) return;
      state.presetId = 'custom';
      state.etrtoW = f.w;
      state.bsd = f.bsd;
      state.rimInnerW = f.rim;
      state.pattern = f.pattern;
      state.knobH = f.knobH;
      e.target.value = '';
      syncInputsFromState();
      updateReadoutsAndCanvas(root);
    });

    // Imperial quick pick
    root.querySelector('#tc-imperial')?.addEventListener('change', e => {
      const im = IMPERIAL_PRESETS.find(x => x.id === e.target.value);
      if (!im) return;
      state.presetId = 'custom';
      state.etrtoW = im.w;
      state.bsd = im.bsd;
      state.rimInnerW = im.rim;
      state.pattern = im.pattern;
      state.knobH = im.knobH;
      e.target.value = '';
      syncInputsFromState();
      updateReadoutsAndCanvas(root);
    });

    // Direct numeric / select edits
    const bindInput = (sel, key, isNum, breakPreset) => {
      root.querySelector(sel)?.addEventListener('input', e => {
        state[key] = isNum ? parseFloat(e.target.value) : e.target.value;
        if (breakPreset) {
          state.presetId = 'custom';
          const ps = root.querySelector('#tc-preset');
          if (ps) ps.value = 'custom';
        }
        updateReadoutsAndCanvas(root);
      });
    };
    bindInput('#tc-etrto-w', 'etrtoW', true, true);
    bindInput('#tc-bsd', 'bsd', true, true);
    bindInput('#tc-rim-w', 'rimInnerW', true, false);
    bindInput('#tc-knob-h', 'knobH', true, false);
    bindInput('#tc-pattern', 'pattern', false, false);
    bindInput('#tc-rad-c', 'radialClearance', true, false);
    bindInput('#tc-lat-c', 'lateralClearance', true, false);

    root.querySelector('#tc-tol')?.addEventListener('change', e => {
      state.includeTolerance = e.target.checked;
      updateReadoutsAndCanvas(root);
    });
    root.querySelector('#tc-step-knobs')?.addEventListener('change', e => {
      state.exportKnobsInStep = e.target.checked;
    });

    // Mode toggle buttons
    root.querySelectorAll('[data-tc-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.viewMode = btn.dataset.tcMode;
        root.querySelectorAll('[data-tc-mode]').forEach(b => b.classList.toggle('active', b === btn));
        updateReadoutsAndCanvas(root);
      });
    });

    // Clearance preset buttons
    root.querySelectorAll('[data-tc-cl]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [r, l] = btn.dataset.tcCl.split(',').map(Number);
        state.radialClearance = r;
        state.lateralClearance = l;
        syncInputsFromState();
        updateReadoutsAndCanvas(root);
      });
    });

    // Camera view preset buttons
    root.querySelectorAll('[data-tc-view]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [y, p, z, py] = btn.dataset.tcView.split(',').map(Number);
        state.yaw = y; state.pitch = p; state.zoom = z; state.panY = py || 0;
        updateReadoutsAndCanvas(root);
      });
    });

    // Orbit drag & wheel zoom on 3D canvas
    const c3d = root.querySelector('#tc-canvas-3d');
    if (c3d) {
      let dragging = false, lx = 0, ly = 0;
      c3d.addEventListener('pointerdown', e => {
        dragging = true; lx = e.clientX; ly = e.clientY;
        c3d.setPointerCapture(e.pointerId);
        c3d.style.cursor = 'grabbing';
      });
      c3d.addEventListener('pointermove', e => {
        if (!dragging) return;
        state.yaw += (e.clientX - lx) * 0.45;
        state.pitch = Math.max(-85, Math.min(85, state.pitch + (e.clientY - ly) * 0.45));
        lx = e.clientX; ly = e.clientY;
        draw3D(c3d, computeModel());
      });
      const endDrag = () => { dragging = false; c3d.style.cursor = 'grab'; };
      c3d.addEventListener('pointerup', endDrag);
      c3d.addEventListener('pointercancel', endDrag);
      c3d.addEventListener('wheel', e => {
        e.preventDefault();
        state.zoom = Math.max(0.55, Math.min(3.5, state.zoom * (e.deltaY > 0 ? 0.92 : 1.08)));
        draw3D(c3d, computeModel());
      }, { passive: false });
    }

    // Export buttons
    root.querySelector('#tc-dl-step-cl')?.addEventListener('click', () => {
      const res = generateSTEP(computeModel(), 'clearance');
      triggerDownload(res.filename, res.content, 'application/step');
    });
    root.querySelector('#tc-dl-step-asm')?.addEventListener('click', () => {
      const res = generateSTEP(computeModel(), 'assembly');
      triggerDownload(res.filename, res.content, 'application/step');
    });
    root.querySelector('#tc-dl-stl')?.addEventListener('click', () => {
      const res = generateSTL(computeModel(), state.viewMode);
      triggerDownload(res.filename, res.content, 'model/stl');
    });

    updateReadoutsAndCanvas(root);
  }

  return { buildHTML, mount, computeModel, generateSTEP, generateSTL, TIRE_PRESETS };
})();
