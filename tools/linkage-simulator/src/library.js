// Interactive 6-Architecture Rear Suspension Visual Gallery (inspired by That 2 Wheel Feel)
// Real rigid-body 2D kinematic solvers (circle-circle intersection) for 6 iconic MTB linkages:
// 1. Linkage-Driven Single Pivot  2. Floating-Link Single Pivot  3. Horst 4-Bar (FSR)
// 4. 6-Bar Hidden Shock (with live 25% / 30% Progression Flip-Chip)
// 5. Flexstay Single Pivot (hidden shock)  6. Dual Short-Link (VPP / Maestro)
(function () {
  const $ = id => document.getElementById(id);
  const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const rot = (p, c, ang) => {
    const dx = p[0] - c[0], dy = p[1] - c[1], ca = Math.cos(ang), sa = Math.sin(ang);
    return [c[0] + dx * ca - dy * sa, c[1] + dx * sa + dy * ca];
  };
  function circInt(A, r1, B, r2, side) {
    const dx = B[0] - A[0], dy = B[1] - A[1], d = Math.hypot(dx, dy);
    if (d < 1e-6 || d > r1 + r2 + 1e-4 || d < Math.abs(r1 - r2) - 1e-4) return null;
    const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d);
    const h = Math.sqrt(Math.max(0, r1 * r1 - a * a));
    const xm = A[0] + a * dx / d, ym = A[1] + a * dy / d;
    return [xm + side * h * (-dy / d), ym + side * h * (dx / d)];
  }
  function lineInt(p1, p2, p3, p4) {
    const x1 = p1[0], y1 = p1[1], x2 = p2[0], y2 = p2[1], x3 = p3[0], y3 = p3[1], x4 = p4[0], y4 = p4[1];
    const den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
    if (Math.abs(den) < 1e-5) return null;
    const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / den;
    return [x1 + t * (x2 - x1), y1 + t * (y2 - y1)];
  }
  function pickSide(A, B, P0) {
    const cross = (B[0] - A[0]) * (P0[1] - A[1]) - (B[1] - A[1]) * (P0[0] - A[0]);
    return cross >= 0 ? 1 : -1;
  }

  // Color palette matching dark engineering showcase
  const COL = {
    cs: '#f97316',   // Orange: Chainstay / Swingarm
    ss: '#34d399',   // Mint Green: Seatstay / Upper link
    rk: '#60a5fa',   // Sky Blue: Rocker link
    lk: '#a855f7',   // Purple: 6-bar control link / lower link
    sh: '#facc15',   // Gold: Rear shock
    ic: '#fde047',   // Instant Center
    piv: '#ffffff'
  };

  // Frame silhouette builder (shared clean dark-mode MTB/DH/XC frame outline in mm, origin = BB)
  function frameOutline(cfg) {
    const { frameCol, htT, htB, stT, bb, fa, rw, forkBot, hiddenShockBox } = cfg;
    return { frameCol, htT, htB, stT, bb, fa, rw, forkBot, hiddenShockBox };
  }

  // Generic kinematic curve evaluator (LR, Anti-Squat, Anti-Rise, Axle Path)
  function analyzeSweep(states, opts) {
    const { travel, rw, wb, hcg = 1140, crR = 72, cogR = 45 } = opts;
    const n = states.length;
    const fx = states[0].A[0] + wb;
    const gY = states[0].A[1] - rw;
    const pts = [];
    for (let i = 0; i < n; i++) {
      const s = states[i];
      const sl = dist(s.sh1, s.sh2);
      s.sl = sl;
      s.t = s.A[1] - states[0].A[1];
    }
    const stroke = Math.max(1, states[0].sl - states[n - 1].sl);
    for (let i = 0; i < n; i++) {
      const s = states[i];
      const i0 = Math.max(0, i - 1), i1 = Math.min(n - 1, i + 1);
      const dt = states[i1].t - states[i0].t;
      const dsl = states[i0].sl - states[i1].sl;
      const lr = dsl > 1e-4 ? dt / dsl : 2.5;
      // Instant center
      const ic = s.ic;
      let as = 85, ar = 65;
      if (ic && isFinite(ic[0]) && isFinite(ic[1]) && Math.abs(ic[0] - s.A[0]) > 5) {
        // Chain top run from cog (A + [0, cogR]) to chainring ([0, crR])
        const c1 = [s.A[0], s.A[1] + cogR], c2 = [0, crR];
        const q = lineInt(c1, c2, s.A, ic);
        if (q && Math.abs(q[0] - s.A[0]) > 5) {
          const yF = gY + (q[1] - gY) * (fx - s.A[0]) / (q[0] - s.A[0]);
          as = Math.max(0, Math.min(180, (yF - gY) / hcg * 100));
        }
        // Anti-rise from contact patch (A[0], gY) through brake IC (s.brakeIc || ic)
        const bic = s.brakeIc || ic;
        if (bic && Math.abs(bic[0] - s.A[0]) > 5) {
          const yAr = gY + (bic[1] - gY) * (fx - s.A[0]) / (bic[0] - s.A[0]);
          ar = Math.max(0, Math.min(150, (yAr - gY) / hcg * 100));
        }
      }
      pts.push({
        pct: i / (n - 1) * 100,
        t: s.t,
        lr,
        as,
        ar,
        pathX: s.A[0] - states[0].A[0],
        sl: s.sl,
        state: s
      });
    }
    const lr0 = pts[0].lr, lre = pts[pts.length - 1].lr;
    const prog = (lr0 - lre) / lr0 * 100;
    return { pts, stroke, lr0, lre, prog, travel };
  }

  // ---------------------------------------------------------------------------
  // 6 Architectures Definition & Real Closed-Loop Kinematic Solvers
  // ---------------------------------------------------------------------------
  const ARCHS = [
    {
      id: 'ldsp',
      fig: 'FIG. 1',
      name: '連桿驅動單樞紐',
      en: 'Linkage-Driven Single Pivot',
      example: '例：Gambler 2008 / Commencal Clash',
      tagline: '從後軸開始看：單一主轉點決定軌跡，連桿只負責驅動避震器。',
      frameCol: '#a3e635',
      travel: 200,
      rw: 356,
      wb: 1255,
      hiddenShock: false,
      bullets: [
        '橘色後下叉直接繞單一主轉點（MP）旋轉，後軸軌跡為單純圓弧。',
        '綠色撐桿＋藍色搖臂（Rocker）不改變後軸軌跡，專門用來調整槓桿比漸進率。',
        '結構剛性高、培林數量少好保養，但煞車 Anti-rise 通常偏高。'
      ],
      solve() {
        const MP = [-18, 66], RP = [-18, 210], SH_F = [190, 224];
        const A0 = [-442, 12], J0 = [-145, 134], RK1_0 = [-92, 194], RK2_0 = [-108, 256];
        const lPush = dist(J0, RK1_0), lRk1 = dist(RP, RK1_0), lRk2 = dist(RP, RK2_0);
        const sideRk = pickSide(RP, J0, RK1_0);
        const rkAng0 = Math.atan2(RK2_0[1] - RP[1], RK2_0[0] - RP[0]) - Math.atan2(RK1_0[1] - RP[1], RK1_0[0] - RP[0]);
        const maxPhi = -0.46;
        const states = [];
        for (let i = 0; i <= 60; i++) {
          const phi = maxPhi * (i / 60);
          const A = rot(A0, MP, phi);
          const J = rot(J0, MP, phi);
          const RK1 = circInt(RP, lRk1, J, lPush, sideRk) || RK1_0;
          const ang1 = Math.atan2(RK1[1] - RP[1], RK1[0] - RP[0]);
          const RK2 = [RP[0] + lRk2 * Math.cos(ang1 + rkAng0), RP[1] + lRk2 * Math.sin(ang1 + rkAng0)];
          states.push({
            A, ic: MP, brakeIc: MP, sh1: RK2, sh2: SH_F,
            links: [
              { pts: [MP, A], col: COL.cs, w: 16, cap: true },
              { pts: [A, J], col: COL.ss, w: 13 },
              { pts: [J, RK1], col: COL.ss, w: 11 },
              { pts: [RP, RK1, RK2], col: COL.rk, poly: true }
            ],
            pivots: [MP, A, J, RP, RK1, RK2, SH_F]
          });
        }
        return analyzeSweep(states, { travel: this.travel, rw: this.rw, wb: this.wb });
      }
    },
    {
      id: 'floating',
      fig: 'FIG. 2',
      name: '浮動連桿單樞紐',
      en: 'Floating-Link Single Pivot',
      example: '例：Gambler 2013',
      tagline: '主轉點拉高並將避震器置於浮動連桿之間，兩端同時壓縮。',
      frameCol: '#64748b',
      travel: 200,
      rw: 356,
      wb: 1260,
      hiddenShock: false,
      bullets: [
        '本質仍為單樞紐，但橘色一體式後三角繞較高的主轉點旋轉，初始後軸更偏後移。',
        '避震器下端鎖在藍色下浮動連桿上、上端接綠色上搖臂，雙向壓縮提供高漸進曲線。',
        '重心集中於五通附近，利於下坡高速穩定性。'
      ],
      solve() {
        const MP = [-25, 118], RP = [28, 224], LP = [62, 42];
        const A0 = [-444, 14], J1_0 = [-48, 66], J2_0 = [-92, 184];
        const RK1_0 = [-40, 214], RK2_0 = [19.1, 308.5], SH_B0 = [68, 72];
        const lPush1 = dist(J2_0, RK1_0), lRk1 = dist(RP, RK1_0), lRk2 = dist(RP, RK2_0) * 1.28;
        const sideRk = pickSide(RP, J2_0, RK1_0);
        const rkAng0 = Math.atan2(RK2_0[1] - RP[1], RK2_0[0] - RP[0]) - Math.atan2(RK1_0[1] - RP[1], RK1_0[0] - RP[0]);
        const maxPhi = -0.45;
        const states = [];
        for (let i = 0; i <= 60; i++) {
          const frac = i / 60, phi = maxPhi * frac;
          const A = rot(A0, MP, phi), J1 = rot(J1_0, MP, phi), J2 = rot(J2_0, MP, phi);
          const RK1 = circInt(RP, lRk1, J2, lPush1, sideRk) || RK1_0;
          const ang1 = Math.atan2(RK1[1] - RP[1], RK1[0] - RP[0]);
          const RK2 = [RP[0] + lRk2 * Math.cos(ang1 + rkAng0), RP[1] + lRk2 * Math.sin(ang1 + rkAng0)];
          const SH_B = [SH_B0[0] + 10 * frac, SH_B0[1] + 22 * frac];
          states.push({
            A, ic: MP, brakeIc: MP, sh1: RK2, sh2: SH_B,
            links: [
              { pts: [MP, A, J1], col: COL.cs, w: 14 },
              { pts: [A, J2, MP], col: COL.cs, w: 11 },
              { pts: [J2, RK1], col: COL.ss, w: 10 },
              { pts: [RP, RK1, RK2], col: COL.ss, poly: true },
              { pts: [J1, SH_B, LP], col: COL.rk, w: 11 }
            ],
            pivots: [MP, A, J1, J2, RP, RK1, RK2, LP, SH_B]
          });
        }
        return analyzeSweep(states, { travel: this.travel, rw: this.rw, wb: this.wb });
      }
    },
    {
      id: 'horst',
      fig: 'FIG. 3',
      name: 'Horst Link 四連桿',
      en: '4-Bar Horst / FSR',
      example: '例：Gambler 2020 / Specialized',
      tagline: '後下叉前方加入 Horst 轉點，後輪軸改由綠色後上叉承載。',
      frameCol: '#14b8a6',
      travel: 190,
      rw: 356,
      wb: 1265,
      hiddenShock: false,
      bullets: [
        '橘色後下叉在後軸前下方設有 Horst 轉點（HP），使煞車卡鉗所在的後上叉與後下叉解耦。',
        '瞬心 IC 為「MP–HP 延長線」與「RP–UP 延長線」交點，能將煞車 Anti-rise 壓低至 55–65%，重煞時後避震依然順暢。',
        '藍色搖臂直接驅動立管前方的金色避震器，調校空間大。'
      ],
      solve() {
        const MP = [-16, 46], RP = [-22, 224], SH_B = [70, 56];
        const HP0 = [-398, 2], A0 = [-442, 16], UP0 = [-104, 212], SH_T0 = [-17.2, 278.8];
        const lSS = dist(HP0, UP0), lRk1 = dist(RP, UP0), lRk2 = dist(RP, SH_T0);
        const sideUp = pickSide(RP, HP0, UP0);
        const rkAng0 = Math.atan2(SH_T0[1] - RP[1], SH_T0[0] - RP[0]) - Math.atan2(UP0[1] - RP[1], UP0[0] - RP[0]);
        const ssAxAng = Math.atan2(A0[1] - HP0[1], A0[0] - HP0[0]) - Math.atan2(UP0[1] - HP0[1], UP0[0] - HP0[0]);
        const lHpA = dist(HP0, A0);
        const maxPhi = -0.44;
        const states = [];
        for (let i = 0; i <= 60; i++) {
          const phi = maxPhi * (i / 60);
          const HP = rot(HP0, MP, phi);
          const UP = circInt(RP, lRk1, HP, lSS, sideUp) || UP0;
          const angSS = Math.atan2(UP[1] - HP[1], UP[0] - HP[0]);
          const A = [HP[0] + lHpA * Math.cos(angSS + ssAxAng), HP[1] + lHpA * Math.sin(angSS + ssAxAng)];
          const angRk = Math.atan2(UP[1] - RP[1], UP[0] - RP[0]);
          const SH_T = [RP[0] + lRk2 * Math.cos(angRk + rkAng0), RP[1] + lRk2 * Math.sin(angRk + rkAng0)];
          const ic = lineInt(MP, HP, RP, UP) || MP;
          states.push({
            A, ic, brakeIc: ic, sh1: SH_T, sh2: SH_B,
            links: [
              { pts: [MP, HP], col: COL.cs, w: 16, cap: true },
              { pts: [HP, A, UP], col: COL.ss, w: 13 },
              { pts: [RP, UP, SH_T], col: COL.rk, poly: true }
            ],
            pivots: [MP, HP, A, UP, RP, SH_T, SH_B]
          });
        }
        return analyzeSweep(states, { travel: this.travel, rw: this.rw, wb: this.wb });
      }
    },
    {
      id: 'sixbar',
      fig: 'FIG. 4',
      name: '六連桿隱藏避震',
      en: '6-Bar Hidden Shock + Flip-Chip',
      example: '例：Gambler 2026 / Ransom 2024',
      tagline: '連桿越多、調校自由度越高；Flip-Chip 一鍵切換 25% / 30% 漸進率。',
      frameCol: '#b4834b',
      travel: 170,
      rw: 356,
      wb: 1270,
      hiddenShock: true,
      hasFlipChip: true,
      bullets: [
        '主轉點包覆五通周邊，橘色後下叉＋綠色後上叉構成 Horst 四連桿，再透過藍色搖臂＋紫色推桿（6-Bar）驅動隱藏於下管內的金色避震器。',
        '將最重的避震器壓低至下管五通正上方，大幅降低整車重心並防泥水侵襲。',
        '透過紫色控制連桿下端的 Flip-Chip（僅 1.9 mm 偏心偏移），即時切換 25.4%（氣壓線性感）或 29.9%（高漸進支撐／彈簧適用）！'
      ],
      solve(flipChipMode) {
        const highProg = flipChipMode === '30';
        const MP = [0, 26], RP = [-18, 212], BC_P = [18, 28], SH_F = [248, 68];
        const HP0 = [-395, 4], A0 = [-442, 16], UP0 = [-92, 200];
        const RK_F0 = [18, 258], BC_T0 = [72, 68];
        const BC_S0 = highProg ? [-32.1, 48.2] : [-31.3, 50.0];
        const lSS = dist(HP0, UP0), lRk1 = dist(RP, UP0), lRk2 = dist(RP, RK_F0);
        const lPush = dist(RK_F0, BC_T0), lBc1 = dist(BC_P, BC_T0), lBc2 = dist(BC_P, BC_S0);
        const sideUp = pickSide(RP, HP0, UP0), sideBc = pickSide(BC_P, RK_F0, BC_T0);
        const rkAng0 = Math.atan2(RK_F0[1] - RP[1], RK_F0[0] - RP[0]) - Math.atan2(UP0[1] - RP[1], UP0[0] - RP[0]);
        const bcAng0 = Math.atan2(BC_S0[1] - BC_P[1], BC_S0[0] - BC_P[0]) - Math.atan2(BC_T0[1] - BC_P[1], BC_T0[0] - BC_P[0]);
        const ssAxAng = Math.atan2(A0[1] - HP0[1], A0[0] - HP0[0]) - Math.atan2(UP0[1] - HP0[1], UP0[0] - HP0[0]);
        const lHpA = dist(HP0, A0);
        const maxPhi = -0.40;
        const states = [];
        for (let i = 0; i <= 60; i++) {
          const phi = maxPhi * (i / 60);
          const HP = rot(HP0, MP, phi);
          const UP = circInt(RP, lRk1, HP, lSS, sideUp) || UP0;
          const angSS = Math.atan2(UP[1] - HP[1], UP[0] - HP[0]);
          const A = [HP[0] + lHpA * Math.cos(angSS + ssAxAng), HP[1] + lHpA * Math.sin(angSS + ssAxAng)];
          const angRk = Math.atan2(UP[1] - RP[1], UP[0] - RP[0]);
          const RK_F = [RP[0] + lRk2 * Math.cos(angRk + rkAng0), RP[1] + lRk2 * Math.sin(angRk + rkAng0)];
          const BC_T = circInt(BC_P, lBc1, RK_F, lPush, sideBc) || BC_T0;
          const angBc = Math.atan2(BC_T[1] - BC_P[1], BC_T[0] - BC_P[0]);
          const BC_S = [BC_P[0] + lBc2 * Math.cos(angBc + bcAng0), BC_P[1] + lBc2 * Math.sin(angBc + bcAng0)];
          const ic = lineInt(MP, HP, RP, UP) || MP;
          states.push({
            A, ic, brakeIc: ic, sh1: BC_S, sh2: SH_F,
            flipChipPt: BC_S,
            links: [
              { pts: [MP, HP], col: COL.cs, w: 16, cap: true },
              { pts: [HP, A, UP], col: COL.ss, w: 13 },
              { pts: [RP, UP, RK_F], col: COL.rk, poly: true },
              { pts: [RK_F, BC_T], col: COL.lk, w: 10 },
              { pts: [BC_P, BC_T, BC_S], col: COL.lk, poly: true }
            ],
            pivots: [MP, HP, A, UP, RP, RK_F, BC_T, BC_P, BC_S, SH_F]
          });
        }
        return analyzeSweep(states, { travel: this.travel, rw: this.rw, wb: this.wb });
      }
    },
    {
      id: 'flexstay',
      fig: 'FIG. 5',
      name: '碳纖彈性單樞紐',
      en: 'Flexstay Single Pivot (Hidden Shock)',
      example: '例：Spark RC 2027 (XC 120 mm)',
      tagline: '後軸旁完全沒有轉點！改靠碳纖後上叉微幅彈性形變取代培林。',
      frameCol: '#3b49df',
      travel: 120,
      rw: 368,
      wb: 1185,
      hiddenShock: true,
      bullets: [
        '後軸周邊零轉點、零培林，省去約 150–250 g 重量並大幅提升後三角側向剛性，是現代 XC 競賽車主流。',
        '壓縮時綠色碳纖後上叉產生約 1.5°–2.5° 彈性彎曲，推動隱藏於立管下端的藍色短搖臂與金色避震器。',
        '本質介於單樞紐與四連桿之間（彈性樞紐提供輕微反彈支撐）。'
      ],
      solve() {
        const MP = [-16, 48], RP = [-18, 128], SH_F = [185, 58];
        const A0 = [-432, 16], UP0 = [-88, 120], SH_R0 = [-94, 184];
        const lRk1 = dist(RP, UP0), lRk2 = dist(RP, SH_R0), lFlex0 = dist(A0, UP0);
        const sideUp = pickSide(RP, A0, UP0);
        const rkAng0 = Math.atan2(SH_R0[1] - RP[1], SH_R0[0] - RP[0]) - Math.atan2(UP0[1] - RP[1], UP0[0] - RP[0]);
        const maxPhi = -0.28;
        const states = [];
        for (let i = 0; i <= 60; i++) {
          const frac = i / 60, phi = maxPhi * frac;
          const A = rot(A0, MP, phi);
          const UP = circInt(RP, lRk1, A, lFlex0 - 1.5 * frac, sideUp) || UP0;
          const angRk = Math.atan2(UP[1] - RP[1], UP[0] - RP[0]);
          const SH_R = [RP[0] + lRk2 * Math.cos(angRk + rkAng0), RP[1] + lRk2 * Math.sin(angRk + rkAng0)];
          const mid = [(A[0] + UP[0]) / 2, (A[1] + UP[1]) / 2 + 6 * frac];
          states.push({
            A, ic: MP, brakeIc: MP, sh1: SH_R, sh2: SH_F,
            links: [
              { pts: [MP, A], col: COL.cs, w: 14, cap: true },
              { pts: [A, mid, UP], col: COL.ss, w: 11, curve: true },
              { pts: [RP, UP, SH_R], col: COL.rk, poly: true }
            ],
            pivots: [MP, UP, RP, SH_R, SH_F]
          });
        }
        return analyzeSweep(states, { travel: this.travel, rw: this.rw, wb: this.wb });
      }
    },
    {
      id: 'dual',
      fig: 'FIG. 6',
      name: '雙短連桿虛擬轉點',
      en: 'Dual Short-Link (Maestro / VPP)',
      example: '例：GGTA_MY27 / Santa Cruz VPP',
      tagline: '上下兩支同向旋轉短連桿，讓虛擬瞬心 IC 隨行程動態游移。',
      frameCol: '#6366f1',
      travel: 150,
      rw: 357,
      wb: 1237,
      hiddenShock: false,
      bullets: [
        '剛性一體式後三角（橘＋綠）由底部紫色下短連桿與上方藍色上搖臂共同懸吊，沒有單一固定主轉點。',
        '虛擬瞬心 IC 為上下兩連桿延長線之交點，可在 Sag 處精準維持 80–100% Anti-squat，中後段再平順收斂。',
        '後軸軌跡前半段略向後移（利於吸收方塊衝擊），後半段圓順向前收。'
      ],
      solve() {
        const LF = [35.6, 80.2], ST = [-14, 209.8], SH_B = [35.6, 80.2];
        const lLow = 105.05, lCsss = 180, lTlr = 93.93, lTlf = 80.84, tlAng = 111.59 * Math.PI / 180;
        const A0 = [-455.3, 13.5];
        const shF0 = circInt(ST, lTlf, SH_B, 186.5, 1) || [58, 250];
        const angF0 = Math.atan2(shF0[1] - ST[1], shF0[0] - ST[0]);
        const R0 = [ST[0] + lTlr * Math.cos(angF0 + tlAng), ST[1] + lTlr * Math.sin(angF0 + tlAng)];
        const L0 = circInt(LF, lLow, R0, lCsss, -1) || [-68, 72];
        const sideL = pickSide(LF, R0, L0);
        const baseAng0 = Math.atan2(R0[1] - L0[1], R0[0] - L0[0]);
        const lLA = dist(L0, A0);
        const relAngA = Math.atan2(A0[1] - L0[1], A0[0] - L0[0]) - baseAng0;
        const maxD = -0.60;
        const states = [];
        for (let i = 0; i <= 60; i++) {
          const angF = angF0 + maxD * (i / 60);
          const shF = [ST[0] + lTlf * Math.cos(angF), ST[1] + lTlf * Math.sin(angF)];
          const R = [ST[0] + lTlr * Math.cos(angF + tlAng), ST[1] + lTlr * Math.sin(angF + tlAng)];
          const L = circInt(LF, lLow, R, lCsss, sideL) || L0;
          const bAng = Math.atan2(R[1] - L[1], R[0] - L[0]);
          const A = [L[0] + lLA * Math.cos(bAng + relAngA), L[1] + lLA * Math.sin(bAng + relAngA)];
          const ic = lineInt(LF, L, ST, R) || LF;
          states.push({
            A, ic, brakeIc: ic, sh1: shF, sh2: SH_B,
            links: [
              { pts: [L, A], col: COL.cs, w: 15, cap: true },
              { pts: [A, R, L], col: COL.ss, w: 12 },
              { pts: [LF, L], col: COL.lk, w: 11 },
              { pts: [ST, R, shF], col: COL.rk, poly: true }
            ],
            pivots: [LF, L, A, R, ST, shF]
          });
        }
        return analyzeSweep(states, { travel: this.travel, rw: this.rw, wb: this.wb });
      }
    }
  ];

  // State
  let activeId = 'sixbar';
  let pct = 0;
  let playing = true;
  let slowMo = false;
  let showIC = true;
  let showPath = true;
  let flipChip = '30';
  let rafId = null;
  let phase = 0;
  let lastTs = 0;
  const cache = {};

  function getSolved(arch) {
    const key = arch.id + (arch.hasFlipChip ? '_' + flipChip : '');
    if (!cache[key]) cache[key] = arch.solve(flipChip);
    return cache[key];
  }

  // Draw one bike SVG (works for both main showcase canvas and 6-card mini thumbnails)
  function drawBikeSvg(svg, arch, res, curPct, isThumb) {
    const pts = res.pts;
    const idx = Math.min(pts.length - 1, Math.max(0, Math.round(curPct / 100 * (pts.length - 1))));
    const cur = pts[idx];
    const s = cur.state;
    const s0 = pts[0].state;
    // ViewBox in mm (origin BB = 0,0; SVG Y inverted)
    const vb = isThumb ? '-820 -680 2020 1120' : '-860 -620 1540 1040';
    svg.setAttribute('viewBox', vb);
    const Y = y => -y;

    const rw = arch.rw;
    const gY = s0.A[1] - rw;
    const fa = [s0.A[0] + arch.wb, s0.A[1] + 10];
    const htT = [435, 575], htB = [485, 455], stT = [-130, 445], bb = [0, 0];

    let out = '';
    // Subtle ground line
    out += `<line x1="-860" y1="${Y(gY)}" x2="1200" y2="${Y(gY)}" stroke="#263040" stroke-width="${isThumb ? 6 : 3}" stroke-dasharray="14 10"/>`;

    // Wheels (subtle dark spokes + tire)
    const drawWheel = (cx, cy, r) => {
      let w = `<circle cx="${cx}" cy="${Y(cy)}" r="${r}" fill="none" stroke="#2c3545" stroke-width="${isThumb ? 28 : 24}"/>`;
      w += `<circle cx="${cx}" cy="${Y(cy)}" r="${r - 22}" fill="none" stroke="#1c2330" stroke-width="5"/>`;
      if (!isThumb) {
        for (let k = 0; k < 12; k++) {
          const a = k * Math.PI / 6;
          w += `<line x1="${cx}" y1="${Y(cy)}" x2="${(cx + (r - 24) * Math.cos(a)).toFixed(1)}" y2="${Y(cy + (r - 24) * Math.sin(a)).toFixed(1)}" stroke="#1e2736" stroke-width="2.5"/>`;
        }
        w += `<circle cx="${cx}" cy="${Y(cy)}" r="26" fill="#232c3b" stroke="#475569" stroke-width="3"/>`;
      }
      return w;
    };
    out += drawWheel(s.A[0], s.A[1], rw);
    out += drawWheel(fa[0], fa[1], rw + 8);

    // Fork (front wheel to headtube)
    out += `<line x1="${fa[0]}" y1="${Y(fa[1])}" x2="${htB[0]}" y2="${Y(htB[1])}" stroke="#334155" stroke-width="${isThumb ? 26 : 22}" stroke-linecap="round"/>`;
    out += `<line x1="${htB[0]}" y1="${Y(htB[1])}" x2="${htT[0]}" y2="${Y(htT[1])}" stroke="${arch.frameCol}" stroke-width="${isThumb ? 30 : 28}" stroke-linecap="round"/>`;

    // Main front triangle (bold stylized tubes matching video)
    const fc = arch.frameCol;
    out += `<path d="M ${bb[0]} ${Y(bb[1])} L ${htB[0]} ${Y(htB[1])} L ${htT[0]} ${Y(htT[1])} L ${stT[0]} ${Y(stT[1])} Z" fill="none" stroke="${fc}" stroke-width="${isThumb ? 36 : 34}" stroke-linejoin="round" stroke-linecap="round" opacity="${arch.hiddenShock && !isThumb ? 0.85 : 0.92}"/>`;
    // Seatpost & Saddle
    out += `<line x1="${stT[0]}" y1="${Y(stT[1])}" x2="${stT[0] - 28}" y2="${Y(stT[1] + 110)}" stroke="#334155" stroke-width="14" stroke-linecap="round"/>`;
    out += `<line x1="${stT[0] - 78}" y1="${Y(stT[1] + 114)}" x2="${stT[0] + 22}" y2="${Y(stT[1] + 110)}" stroke="#475569" stroke-width="14" stroke-linecap="round"/>`;

    // Chainline & chainring subtle reference (non-thumb)
    if (!isThumb) {
      out += `<circle cx="0" cy="0" r="68" fill="none" stroke="#475569" stroke-width="3" stroke-dasharray="6 4" opacity="0.6"/>`;
      out += `<line x1="${s.A[0]}" y1="${Y(s.A[1] + 45)}" x2="0" y2="${Y(68)}" stroke="#94a3b8" stroke-width="2.5" opacity="0.55"/>`;
    }

    // Rear Axle Path trace
    if (!isThumb && showPath) {
      const pathStr = pts.map(p => `${p.state.A[0].toFixed(1)},${Y(p.state.A[1]).toFixed(1)}`).join(' ');
      out += `<polyline points="${pathStr}" fill="none" stroke="#38bdf8" stroke-width="3.5" stroke-dasharray="8 6" opacity="0.85"/>`;
    }

    // Shock (Gold; dashed X-ray casing if hidden inside downtube/seattube)
    const sh1 = s.sh1, sh2 = s.sh2;
    const dx = sh2[0] - sh1[0], dy = sh2[1] - sh1[1], d = Math.hypot(dx, dy) || 1;
    const ux = dx / d, uy = dy / d;
    const mid = [sh1[0] + ux * d * 0.56, sh1[1] + uy * d * 0.56];
    if (arch.hiddenShock && !isThumb) {
      // X-ray cutout window showing hidden shock inside frame
      out += `<line x1="${sh1[0]}" y1="${Y(sh1[1])}" x2="${sh2[0]}" y2="${Y(sh2[1])}" stroke="#0b0e13" stroke-width="44" stroke-linecap="round" opacity="0.72"/>`;
      out += `<line x1="${sh1[0]}" y1="${Y(sh1[1])}" x2="${sh2[0]}" y2="${Y(sh2[1])}" stroke="#e2e8f0" stroke-width="38" stroke-linecap="round" stroke-dasharray="10 8" fill="none" opacity="0.16"/>`;
    }
    // Shock shaft + body
    out += `<line x1="${sh1[0]}" y1="${Y(sh1[1])}" x2="${sh2[0]}" y2="${Y(sh2[1])}" stroke="#fef08a" stroke-width="${isThumb ? 12 : 10}" stroke-linecap="round"/>`;
    out += `<line x1="${mid[0]}" y1="${Y(mid[1])}" x2="${sh2[0]}" y2="${Y(sh2[1])}" stroke="${COL.sh}" stroke-width="${isThumb ? 24 : 24}" stroke-linecap="round" ${arch.hiddenShock ? 'stroke-dasharray="12 4"' : ''}/>`;

    // Color-coded Linkage Members
    for (const lk of s.links) {
      if (lk.poly) {
        const dStr = lk.pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${Y(p[1]).toFixed(1)}`).join(' ') + ' Z';
        out += `<path d="${dStr}" fill="${lk.col}" fill-opacity="0.88" stroke="${lk.col}" stroke-width="${isThumb ? 14 : 12}" stroke-linejoin="round"/>`;
      } else if (lk.curve && lk.pts.length === 3) {
        const [p0, pm, p2] = lk.pts;
        out += `<path d="M ${p0[0].toFixed(1)} ${Y(p0[1]).toFixed(1)} Q ${pm[0].toFixed(1)} ${Y(pm[1]).toFixed(1)} ${p2[0].toFixed(1)} ${Y(p2[1]).toFixed(1)}" fill="none" stroke="${lk.col}" stroke-width="${lk.w + (isThumb ? 5 : 2)}" stroke-linecap="round"/>`;
      } else {
        const dStr = lk.pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${Y(p[1]).toFixed(1)}`).join(' ');
        out += `<path d="${dStr}" fill="none" stroke="${lk.col}" stroke-width="${lk.w + (isThumb ? 5 : 2)}" stroke-linecap="round" stroke-linejoin="round"/>`;
      }
    }

    // Pivots (crisp white bearing rings)
    if (!isThumb) {
      for (const p of s.pivots) {
        out += `<circle cx="${p[0].toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="9" fill="#0b0e13" stroke="${COL.piv}" stroke-width="3.5"/>`;
      }
      // Highlight Rear Axle ("Start at the rear axle")
      out += `<circle cx="${s.A[0].toFixed(1)}" cy="${Y(s.A[1]).toFixed(1)}" r="17" fill="none" stroke="#ffffff" stroke-width="3" stroke-dasharray="6 4" opacity="0.85"/>`;
      // Highlight Flip-Chip if present
      if (s.flipChipPt) {
        out += `<circle cx="${s.flipChipPt[0].toFixed(1)}" cy="${Y(s.flipChipPt[1]).toFixed(1)}" r="15" fill="none" stroke="#facc15" stroke-width="3"/>`;
      }
      // Instant Center (IC) + force projection lines
      if (showIC && s.ic && isFinite(s.ic[0]) && isFinite(s.ic[1])) {
        const icX = Math.max(-780, Math.min(600, s.ic[0]));
        const icY = Math.max(-300, Math.min(520, s.ic[1]));
        out += `<line x1="${s.A[0].toFixed(1)}" y1="${Y(s.A[1]).toFixed(1)}" x2="${icX.toFixed(1)}" y2="${Y(icY).toFixed(1)}" stroke="${COL.ic}" stroke-width="2.2" stroke-dasharray="8 6" opacity="0.75"/>`;
        out += `<circle cx="${icX.toFixed(1)}" cy="${Y(icY).toFixed(1)}" r="10" fill="${COL.ic}" stroke="#0b0e13" stroke-width="3"/>`;
        out += `<text x="${(icX + 16).toFixed(1)}" y="${(Y(icY) - 8).toFixed(1)}" fill="${COL.ic}" font-size="24" font-weight="700">IC</text>`;
      }
    }
    svg.innerHTML = out;
  }

  // Draw synchronized dark-mode mini kinematic chart (LR / AS / AR)
  function drawMiniChart(svg, pts, key, color, label, unit, curPct) {
    if (!svg) return;
    const W = 320, H = 126, ml = 38, mr = 10, mt = 18, mb = 22;
    const pw = W - ml - mr, ph = H - mt - mb;
    const ys = pts.map(p => p[key]).filter(isFinite);
    let lo = Math.min(...ys), hi = Math.max(...ys);
    const pad = (hi - lo) * 0.14 || 0.2;
    lo -= pad; hi += pad;
    const sx = p => ml + p / 100 * pw;
    const sy = y => mt + (hi - y) / (hi - lo) * ph;
    const idx = Math.min(pts.length - 1, Math.max(0, Math.round(curPct / 100 * (pts.length - 1))));
    const cur = pts[idx];
    const poly = pts.map(p => `${sx(p.pct).toFixed(1)},${sy(p[key]).toFixed(1)}`).join(' ');
    const cx = sx(cur.pct), cy = sy(cur[key]);
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = `
      <line x1="${ml}" y1="${mt}" x2="${W - mr}" y2="${mt}" stroke="#1f2937"/>
      <line x1="${ml}" y1="${mt + ph / 2}" x2="${W - mr}" y2="${mt + ph / 2}" stroke="#1f2937" stroke-dasharray="3 3"/>
      <line x1="${ml}" y1="${H - mb}" x2="${W - mr}" y2="${H - mb}" stroke="#334155"/>
      <text x="${ml - 5}" y="${mt + 4}" text-anchor="end" font-size="9.5" fill="#94a3b8">${hi.toFixed(key === 'lr' ? 2 : 0)}</text>
      <text x="${ml - 5}" y="${H - mb + 3}" text-anchor="end" font-size="9.5" fill="#94a3b8">${lo.toFixed(key === 'lr' ? 2 : 0)}</text>
      <text x="${ml}" y="12" font-size="10.5" font-weight="700" fill="#e2e8f0">${label}</text>
      <text x="${W - mr}" y="12" text-anchor="end" font-size="11" font-weight="700" fill="${color}">${cur[key].toFixed(key === 'lr' ? 2 : 1)}${unit}</text>
      <polyline points="${poly}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linejoin="round"/>
      <line x1="${cx.toFixed(1)}" y1="${mt}" x2="${cx.toFixed(1)}" y2="${H - mb}" stroke="#ffffff" stroke-width="1.2" stroke-dasharray="3 2" opacity="0.7"/>
      <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="4.5" fill="${color}" stroke="#0b0e13" stroke-width="1.8"/>
      <text x="${ml}" y="${H - 6}" font-size="9" fill="#64748b">0%</text>
      <text x="${ml + pw / 2}" y="${H - 6}" text-anchor="middle" font-size="9" fill="#64748b">50%</text>
      <text x="${W - mr}" y="${H - 6}" text-anchor="end" font-size="9" fill="#64748b">100% 行程</text>
    `;
  }

  function renderUI() {
    const root = $('view-library');
    if (!root) return;
    if (!root.dataset.built) {
      root.dataset.built = '1';
      root.innerHTML = `
        <style>
          .lib-shell{background:#0b0e13;color:#f1f5f9;border-radius:14px;padding:22px;margin:14px auto;max-width:1240px;border:1px solid #1e293b}
          .lib-head{display:flex;justify-content:space-between;align-items:flex-end;gap:14px;flex-wrap:wrap;margin-bottom:16px}
          .lib-kicker{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#f97316;font-weight:700}
          .lib-head h2{margin:4px 0 0;font-size:clamp(22px,2.8vw,30px);color:#ffffff}
          .lib-sub{color:#94a3b8;font-size:13.5px;margin-top:4px}
          .lib-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:10px;margin-bottom:18px}
          .lib-thumb{background:#121720;border:1.5px solid #1e293b;border-radius:10px;padding:8px;cursor:pointer;text-align:left;color:#cbd5e1;transition:border-color .15s,transform .15s}
          .lib-thumb:hover{border-color:#64748b;transform:translateY(-1px)}
          .lib-thumb.active{border-color:#f97316;background:#171d28;box-shadow:0 0 0 1px #f97316}
          .lib-thumb svg{width:100%;height:68px;display:block}
          .lib-thumb-fig{font-size:10px;color:#94a3b8;font-weight:700;letter-spacing:.06em}
          .lib-thumb-name{font-size:12.5px;font-weight:700;color:#ffffff;margin-top:2px;line-height:1.25}
          .lib-stage{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);gap:20px;align-items:start}
          .lib-canvas-box{background:#080a0e;border:1px solid #1e293b;border-radius:12px;padding:14px;position:relative}
          .lib-canvas-box svg{width:100%;height:auto;max-height:460px;display:block}
          .lib-badge-bar{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px}
          .lib-pill{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:700;background:#1e293b;color:#f8fafc}
          .lib-flip{display:inline-flex;gap:6px;align-items:center}
          .lib-flip[hidden]{display:none}
          .lib-flip button{min-height:32px;padding:4px 10px;font-size:12px;background:#1e293b;color:#cbd5e1;border:1px solid #334155;border-radius:8px;cursor:pointer}
          .lib-flip button[aria-pressed=true]{background:#facc15;color:#0b0e13;border-color:#facc15;font-weight:700}
          .lib-legend{display:flex;flex-wrap:wrap;gap:10px 14px;margin-top:10px;font-size:12px;color:#94a3b8}
          .lib-legend span{display:inline-flex;align-items:center;gap:5px}
          .lib-legend i{display:inline-block;width:12px;height:4px;border-radius:2px}
          .lib-ctrl{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:12px;padding-top:12px;border-top:1px solid #1e293b}
          .lib-ctrl button{min-height:38px;padding:6px 14px;background:#f97316;color:#0b0e13;border:none;border-radius:8px;font-weight:700;cursor:pointer}
          .lib-ctrl button.sec{background:#1e293b;color:#e2e8f0;border:1px solid #334155}
          .lib-ctrl input[type=range]{flex:1;min-width:140px;accent-color:#f97316;height:30px}
          .lib-ctrl label{font-size:12.5px;color:#cbd5e1;display:inline-flex;align-items:center;gap:5px;cursor:pointer}
          .lib-side{display:flex;flex-direction:column;gap:12px}
          .lib-card{background:#121720;border:1px solid #1e293b;border-radius:10px;padding:14px}
          .lib-card h3{margin:0 0 4px;font-size:18px;color:#ffffff}
          .lib-card .en{font-size:12px;color:#f97316;font-weight:600}
          .lib-card .tag{font-size:13.5px;color:#e2e8f0;margin:8px 0;font-weight:600}
          .lib-card ul{margin:6px 0 0;padding-left:18px;font-size:13px;color:#cbd5e1;line-height:1.55}
          .lib-kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:10px}
          .lib-kpi{background:#0b0e13;border:1px solid #1e293b;border-radius:8px;padding:8px 10px}
          .lib-kpi small{display:block;font-size:11px;color:#94a3b8}
          .lib-kpi b{font-size:16px;color:#facc15;font-variant-numeric:tabular-nums}
          .lib-charts{display:grid;gap:8px}
          .lib-charts svg{width:100%;height:auto;background:#080a0e;border:1px solid #1e293b;border-radius:8px;display:block}
          @media(max-width:980px){.lib-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.lib-stage{grid-template-columns:1fr}}
          @media(max-width:560px){.lib-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
        </style>
        <div class="band" style="padding-top:12px"><div class="lib-shell">
          <div class="lib-head">
            <div>
              <div class="lib-kicker">TECH LIBRARY · REAR SUSPENSION ARCHITECTURES</div>
              <h2>6 大後避震連桿機構動畫圖鑑（從後軸開始看懂連桿）</h2>
              <div class="lib-sub">點擊任一懸吊構型，以相同色碼即時對比後軸承載方式、隱藏式避震、Flip-Chip 漸進率與同步 LR / Anti-squat / Anti-rise 曲線。</div>
            </div>
          </div>
          <div class="lib-grid" id="lib-grid"></div>
          <div class="lib-stage">
            <div class="lib-canvas-box">
              <div class="lib-badge-bar">
                <span class="lib-pill" id="lib-fig-pill"></span>
                <div class="lib-flip" id="lib-flip-wrap" hidden>
                  <span style="font-size:12px;color:#94a3b8;">Flip-Chip：</span>
                  <button type="button" data-lib-fc="25">Progression 25%</button>
                  <button type="button" data-lib-fc="30" aria-pressed="true">Progression 30%</button>
                </div>
              </div>
              <svg id="lib-main-svg" role="img" aria-label="後避震連桿動畫"></svg>
              <div class="lib-legend">
                <span><i style="background:#f97316"></i>後下叉 / 擺臂</span>
                <span><i style="background:#34d399"></i>後上叉 / 彈性叉</span>
                <span><i style="background:#60a5fa"></i>搖臂 Rocker</span>
                <span><i style="background:#a855f7"></i>控制連桿 / 短連桿</span>
                <span><i style="background:#facc15"></i>後避震器（虛線＝隱藏管內）</span>
                <span><i style="background:#38bdf8"></i>後軸軌跡</span>
              </div>
              <div class="lib-ctrl">
                <button type="button" id="lib-play">❚❚ 暫停</button>
                <input type="range" id="lib-slider" min="0" max="100" step="1" value="0" aria-label="避震壓縮行程百分比"/>
                <span id="lib-pct" style="font-size:13px;font-variant-numeric:tabular-nums;min-width:84px;text-align:right;color:#facc15;font-weight:700">0 mm</span>
                <label><input type="checkbox" id="lib-ic" checked> 瞬心 IC</label>
                <label><input type="checkbox" id="lib-path" checked> 軸跡</label>
                <label><input type="checkbox" id="lib-slow"> 慢動作</label>
              </div>
            </div>
            <div class="lib-side">
              <div class="lib-card" id="lib-info"></div>
              <div class="lib-charts">
                <svg id="lib-c-lr"></svg>
                <svg id="lib-c-as"></svg>
                <svg id="lib-c-ar"></svg>
              </div>
            </div>
          </div>
        </div></div>
      `;

      // Build 6 thumbnail cards
      $('lib-grid').innerHTML = ARCHS.map(a => `
        <button type="button" class="lib-thumb" data-lib-id="${a.id}">
          <svg id="lib-th-${a.id}" aria-hidden="true"></svg>
          <div class="lib-thumb-fig">${a.fig} · ${a.travel}mm</div>
          <div class="lib-thumb-name">${a.name}</div>
        </button>
      `).join('');

      ARCHS.forEach(a => drawBikeSvg($('lib-th-' + a.id), a, getSolved(a), 18, true));

      $('lib-grid').addEventListener('click', e => {
        const b = e.target.closest('[data-lib-id]');
        if (!b) return;
        activeId = b.dataset.libId;
        updateInfoAndFrame();
      });
      $('lib-flip-wrap').addEventListener('click', e => {
        const b = e.target.closest('[data-lib-fc]');
        if (!b) return;
        flipChip = b.dataset.libFc;
        updateInfoAndFrame();
      });
      $('lib-play').addEventListener('click', () => {
        playing = !playing;
        $('lib-play').textContent = playing ? '❚❚ 暫停' : '▶ 播放';
        if (playing) { lastTs = 0; tick(); }
      });
      $('lib-slider').addEventListener('input', e => {
        playing = false;
        $('lib-play').textContent = '▶ 播放';
        pct = +e.target.value;
        drawFrame();
      });
      $('lib-ic').addEventListener('change', e => { showIC = e.target.checked; drawFrame(); });
      $('lib-path').addEventListener('change', e => { showPath = e.target.checked; drawFrame(); });
      $('lib-slow').addEventListener('change', e => { slowMo = e.target.checked; });
    }

    updateInfoAndFrame();
    if (playing && !rafId) { lastTs = 0; tick(); }
  }

  function updateInfoAndFrame() {
    const arch = ARCHS.find(a => a.id === activeId) || ARCHS[0];
    const res = getSolved(arch);
    document.querySelectorAll('.lib-thumb').forEach(b => b.classList.toggle('active', b.dataset.libId === arch.id));
    $('lib-fig-pill').textContent = `${arch.fig} · ${arch.name}（${arch.travel} mm）`;
    const fw = $('lib-flip-wrap');
    fw.hidden = !arch.hasFlipChip;
    fw.querySelectorAll('[data-lib-fc]').forEach(b => b.setAttribute('aria-pressed', b.dataset.libFc === flipChip));
    $('lib-info').innerHTML = `
      <div class="en">${arch.en} · ${arch.example}</div>
      <h3>${arch.name}</h3>
      <div class="tag">${arch.tagline}</div>
      <ul>${arch.bullets.map(t => `<li>${t}</li>`).join('')}</ul>
      <div class="lib-kpis">
        <div class="lib-kpi"><small>漸進率 Progression</small><b>${res.prog.toFixed(1)}%</b></div>
        <div class="lib-kpi"><small>LR 起點 → 終點</small><b>${res.lr0.toFixed(2)} → ${res.lre.toFixed(2)}</b></div>
        <div class="lib-kpi"><small>避震器壓縮行程</small><b>${res.stroke.toFixed(1)} mm</b></div>
      </div>
    `;
    drawFrame();
  }

  function drawFrame() {
    const root = $('view-library');
    if (!root || root.hidden) return;
    const arch = ARCHS.find(a => a.id === activeId) || ARCHS[0];
    const res = getSolved(arch);
    drawBikeSvg($('lib-main-svg'), arch, res, pct, false);
    const curMm = (pct / 100 * arch.travel).toFixed(0);
    $('lib-pct').textContent = `${curMm} / ${arch.travel} mm`;
    $('lib-slider').value = Math.round(pct);
    drawMiniChart($('lib-c-lr'), res.pts, 'lr', '#facc15', 'Leverage Ratio', '', pct);
    drawMiniChart($('lib-c-as'), res.pts, 'as', '#34d399', 'Anti-squat', '%', pct);
    drawMiniChart($('lib-c-ar'), res.pts, 'ar', '#60a5fa', 'Anti-rise', '%', pct);
  }

  function tick(ts) {
    const root = $('view-library');
    if (!playing || !root || root.hidden) { rafId = null; return; }
    if (lastTs) {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      phase += dt * (slowMo ? 0.9 : 2.1);
      pct = (1 - Math.cos(phase)) * 50; // smooth 0 -> 100 -> 0 compression loop
      drawFrame();
    }
    lastTs = ts || performance.now();
    rafId = requestAnimationFrame(tick);
  }

  window.__libRender = renderUI;
})();
