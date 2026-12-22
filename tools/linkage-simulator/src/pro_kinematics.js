// Full 12-Page Traditional Chinese Suspension Kinematics Studio + Photo-Cutout Rigid-Body Animator
// Inspired by clean white-studio engineering telemetry (Specialized DEMO 11 200/200 mm reference layout).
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
    return ((B[0] - A[0]) * (P0[1] - A[1]) - (B[1] - A[1]) * (P0[0] - A[0])) >= 0 ? 1 : -1;
  }
  const pitchR = T => 12.7 / (2 * Math.sin(Math.PI / Math.max(8, T)));

  // Tangent chain top run from cog (center A, radius rg) to chainring (center BB [0,0], radius rc)
  function chainSpan(A, rc, rg) {
    const D = Math.hypot(A[0], A[1]);
    const an = Math.atan2(A[1], A[0]);
    const s = Math.max(-0.99, Math.min(0.99, (rc - rg) / D));
    const b = Math.asin(s);
    let nr = an + Math.PI / 2 - b;
    let nv = [Math.cos(nr), Math.sin(nr)];
    if (nv[1] < 0) {
      nr = an - Math.PI / 2 + b;
      nv = [Math.cos(nr), Math.sin(nr)];
    }
    const T1 = [nv[0] * rc, nv[1] * rc];
    const T2 = [A[0] + nv[0] * rg, A[1] + nv[1] * rg];
    const L = Math.sqrt(Math.max(1, D * D - (rc - rg) * (rc - rg)));
    return { T1, T2, L };
  }

  // Signed perpendicular distance from IC to chain top-run line (positive = IC above chain line)
  function icToChainDist(ic, T1, T2) {
    const dx = T1[0] - T2[0], dy = T1[1] - T2[1];
    const len = Math.hypot(dx, dy) || 1;
    // Left normal pointing upward (+Y) when going from T2 (rear) -> T1 (front)
    const nx = -dy / len, ny = dx / len;
    return (ic[0] - T2[0]) * nx + (ic[1] - T2[1]) * ny;
  }

  // =========================================================================
  // BUILT-IN CALIBRATED BIKE MODELS
  // =========================================================================
  const BIKES = {
    dh200: {
      id: 'dh200',
      brand: 'DOWNHILL REFERENCE',
      name: 'DEMO 200',
      sub: '200 / 200 mm · Horst 四連桿雙肩',
      rearT: 200,
      frontT: 200,
      dualCrown: true,
      rwR: 356, // 27.5" rear (Mullet)
      rwF: 374, // 29" front
      hta0: 62.9,
      wb0: 1259.4,
      reach0: 449,
      stack0: 640,
      cr: 34,
      cogs: [10, 12, 14, 16, 18, 21, 24],
      refCogIdx: 4, // 18T (middle DH gear)
      springRate: 70.13, // 400 lb/in = 70.13 N/mm
      hcg: 1120,
      solveRaw() {
        const MP = [-18, 122], RP = [-24, 248], SH_B = [175, 162];
        const HP0 = [-398, 10], A0 = [-442, 24], UP0 = [-108, 232], SH_T0 = [-62.0, 313.8];
        const lSS = dist(HP0, UP0), lRk1 = dist(RP, UP0), lRk2 = dist(RP, SH_T0);
        const sideUp = pickSide(RP, HP0, UP0);
        const rkAng0 = Math.atan2(SH_T0[1] - RP[1], SH_T0[0] - RP[0]) - Math.atan2(UP0[1] - RP[1], UP0[0] - RP[0]);
        const ssAxAng = Math.atan2(A0[1] - HP0[1], A0[0] - HP0[0]) - Math.atan2(UP0[1] - HP0[1], UP0[0] - HP0[0]);
        const lHpA = dist(HP0, A0);
        const maxPhi = -0.4790;
        const raw = [];
        for (let i = 0; i <= 100; i++) {
          const frac = i / 100, phi = maxPhi * frac;
          const HP = rot(HP0, MP, phi);
          const UP = circInt(RP, lRk1, HP, lSS, sideUp) || UP0;
          const angSS = Math.atan2(UP[1] - HP[1], UP[0] - HP[0]);
          const A = [HP[0] + lHpA * Math.cos(angSS + ssAxAng), HP[1] + lHpA * Math.sin(angSS + ssAxAng)];
          const angRk = Math.atan2(UP[1] - RP[1], UP[0] - RP[0]);
          const SH_T = [RP[0] + lRk2 * Math.cos(angRk + rkAng0), RP[1] + lRk2 * Math.sin(angRk + rkAng0)];
          const ic = lineInt(MP, HP, RP, UP) || MP;
          raw.push({
            frac, A, HP, UP, MP, RP, sh1: SH_T, sh2: SH_B, ic, brakeIc: ic,
            csAng: phi,
            ssAng: angSS - Math.atan2(UP0[1] - HP0[1], UP0[0] - HP0[0]),
            rkAng: angRk - Math.atan2(UP0[1] - RP[1], UP0[0] - RP[0]),
            links: [
              { pts: [MP, HP], role: 'cs' },
              { pts: [HP, A, UP], role: 'ss' },
              { pts: [RP, UP, SH_T], role: 'rk', poly: true }
            ]
          });
        }
        return raw;
      }
    },
    gg150: {
      id: 'gg150',
      brand: 'TRAIL / E-MTB REFERENCE',
      name: 'GGTA MY27',
      sub: '150 / 160 mm · Maestro 雙短連桿',
      rearT: 150,
      frontT: 160,
      dualCrown: false,
      rwR: 357,
      rwF: 374,
      hta0: 64.5,
      wb0: 1237,
      reach0: 465,
      stack0: 628,
      cr: 36,
      cogs: [10, 14, 18, 24, 32, 42, 51],
      refCogIdx: 2, // 18T
      springRate: 78.8, // 450 lb/in
      hcg: 1140,
      solveRaw() {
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
        const maxD = -0.58;
        const raw = [];
        for (let i = 0; i <= 100; i++) {
          const frac = i / 100, angF = angF0 + maxD * frac;
          const shF = [ST[0] + lTlf * Math.cos(angF), ST[1] + lTlf * Math.sin(angF)];
          const R = [ST[0] + lTlr * Math.cos(angF + tlAng), ST[1] + lTlr * Math.sin(angF + tlAng)];
          const L = circInt(LF, lLow, R, lCsss, sideL) || L0;
          const bAng = Math.atan2(R[1] - L[1], R[0] - L[0]);
          const A = [L[0] + lLA * Math.cos(bAng + relAngA), L[1] + lLA * Math.sin(bAng + relAngA)];
          const ic = lineInt(LF, L, ST, R) || LF;
          raw.push({
            frac, A, HP: L, UP: R, MP: LF, RP: ST, sh1: shF, sh2: SH_B, ic, brakeIc: ic,
            csAng: bAng - baseAng0,
            ssAng: bAng - baseAng0,
            rkAng: angF - angF0,
            links: [
              { pts: [L, A], role: 'cs' },
              { pts: [A, R, L], role: 'ss' },
              { pts: [LF, L], role: 'lk' },
              { pts: [ST, R, shF], role: 'rk', poly: true }
            ]
          });
        }
        return raw;
      }
    }
  };

  // =========================================================================
  // FULL 12-PAGE TELEMETRY SOLVER (Ground-leveled Front+Rear Kinematics)
  // =========================================================================
  function solveBike(bike, springRateNmm) {
    const raw = bike.solveRaw();
    const n = raw.length;
    const A0 = raw[0].A;
    const rawMaxT = raw[n - 1].A[1] - A0[1];
    const scaleT = bike.rearT / (rawMaxT || 1);

    // Static front axle & steering axis in BB coordinates
    const hta0Rad = bike.hta0 * Math.PI / 180;
    const fUx = -Math.cos(hta0Rad), fUy = Math.sin(hta0Rad);
    const F0 = [A0[0] + bike.wb0, A0[1] + (bike.rwF - bike.rwR)];
    const a2c0 = bike.dualCrown ? 590 : 560;
    const htLen = 120;
    const htB0 = [F0[0] + fUx * a2c0, F0[1] + fUy * a2c0];
    const htT0 = [htB0[0] + fUx * htLen, htB0[1] + fUy * htLen];
    const stT0 = [-135, 420];

    const sl0 = dist(raw[0].sh1, raw[0].sh2);
    const rcR = pitchR(bike.cr);
    const refCog = bike.cogs[bike.refCogIdx] || bike.cogs[0];
    const rgRef = pitchR(refCog);
    const c0Ref = chainSpan(A0, rcR, rgRef).L;
    const c0All = bike.cogs.map(cg => chainSpan(A0, rcR, pitchR(cg)).L);
    const kSpring = springRateNmm || bike.springRate;

    const pts = [];
    let arcLen = 0;
    for (let i = 0; i < n; i++) {
      const s = raw[i];
      const sl = dist(s.sh1, s.sh2);
      const comp = Math.max(0, sl0 - sl);
      const wt = (s.A[1] - A0[1]) * scaleT;
      const ft = bike.frontT * s.frac;
      // Front axle moves up along steering axis by ft
      const F = [F0[0] + fUx * ft, F0[1] + fUy * ft];

      // Ground leveling: line from rear contact patch to front contact patch
      const cpR = [s.A[0], s.A[1] - bike.rwR];
      const cpF = [F[0], F[1] - bike.rwF];
      const pitchRad = Math.atan2(cpF[1] - cpR[1], cpF[0] - cpR[0]);
      const pitchDeg = -pitchRad * 180 / Math.PI; // positive = nose pitches down
      const dynHTA = bike.hta0 + pitchDeg;
      const dynWB = dist(cpR, cpF);

      // Ground-leveled BB height & front/rear wheel horizontal travel
      const rotG = pt => rot(pt, cpR, -pitchRad);
      const bbG = rotG([0, 0]);
      const bbH = bbG[1] - cpR[1];
      const htTG = rotG(htT0);
      const dynReach = htTG[0] - bbG[0];
      const dynStack = htTG[1] - bbG[1];

      const pathX = s.A[0] - A0[0];
      const frontPathX = F[0] - F0[0];
      if (i > 0) arcLen += dist(s.A, raw[i - 1].A);

      // Reference gear chain growth & IC distance
      const chRef = chainSpan(s.A, rcR, rgRef);
      const growthRef = chRef.L - c0Ref;
      const icDistRef = icToChainDist(s.ic, chRef.T1, chRef.T2);

      // Multi-gear Pedal Kickback & Anti-Squat band
      const pkArr = [], asArr = [];
      const gY = s.A[1] - bike.rwR;
      const fx = F[0];
      for (let g = 0; g < bike.cogs.length; g++) {
        const rg = pitchR(bike.cogs[g]);
        const ch = chainSpan(s.A, rcR, rg);
        const dg = ch.L - c0All[g];
        // Pedal kickback (deg) = max(0, chainGrowth / rcR * 180/pi)
        pkArr.push(Math.max(0, (dg / rcR) * 180 / Math.PI));
        const q = lineInt(ch.T1, ch.T2, s.A, s.ic);
        let asVal = 100;
        if (q && Math.abs(q[0] - s.A[0]) > 5) {
          const yF = gY + (q[1] - gY) * (fx - s.A[0]) / (q[0] - s.A[0]);
          asVal = Math.max(-80, Math.min(320, (yF - gY) / bike.hcg * 100));
        }
        asArr.push(asVal);
      }

      // Anti-Rise
      let arVal = 65;
      const bic = s.brakeIc || s.ic;
      if (bic && Math.abs(bic[0] - s.A[0]) > 5) {
        const yAr = gY + (bic[1] - gY) * (fx - s.A[0]) / (bic[0] - s.A[0]);
        arVal = Math.max(0, Math.min(130, (yAr - gY) / bike.hcg * 100));
      }

      pts.push({
        i, frac: s.frac, wt, ft, arcLen,
        sl, comp,
        pathX, frontPathX,
        dynWB, dynHTA, bbH, bbDrop: bike.rwR - bbH,
        dynReach, dynStack, pitchDeg,
        dynRC: Math.abs(s.A[0]),
        dynFC: F[0],
        growthRef, totalGrowth: growthRef * 2.02,
        icDistRef,
        pkMin: Math.min(...pkArr), pkMax: Math.max(...pkArr), pkRef: pkArr[bike.refCogIdx] || pkArr[0],
        asMin: Math.min(...asArr), asMax: Math.max(...asArr), asRef: asArr[bike.refCogIdx] || asArr[0],
        ar: arVal,
        springF: comp * kSpring,
        springK: kSpring,
        F, cpR, cpF, pitchRad, htB0, htT0, stT0,
        state: s
      });
    }

    // Derivatives: LR, Motion Ratio, Axle Path Tangent Angle, Wheel Force & Wheel Rate
    for (let i = 0; i < n; i++) {
      const i0 = Math.max(0, i - 1), i1 = Math.min(n - 1, i + 1);
      const dwt = pts[i1].wt - pts[i0].wt;
      const dcomp = pts[i1].comp - pts[i0].comp;
      const dx = pts[i1].pathX - pts[i0].pathX;
      const lr = dcomp > 1e-4 ? dwt / dcomp : 2.5;
      const mr = lr > 1e-4 ? 1 / lr : 0.4;
      // Tangent angle: 90° = vertical up, >90° = moving rearward, <90° = moving forward
      const pathAng = Math.atan2(dwt, dx) * 180 / Math.PI;
      const wheelF = pts[i].springF / lr;
      pts[i].lr = lr;
      pts[i].mr = mr;
      pts[i].pathAng = pathAng;
      pts[i].wheelF = wheelF;
    }
    for (let i = 0; i < n; i++) {
      const i0 = Math.max(0, i - 1), i1 = Math.min(n - 1, i + 1);
      const dwt = pts[i1].wt - pts[i0].wt || 1;
      pts[i].wheelK = Math.max(0, (pts[i1].wheelF - pts[i0].wheelF) / dwt);
    }

    const stroke = pts[n - 1].comp;
    const lr0 = pts[0].lr, lre = pts[n - 1].lr;
    const prog = (lr0 - lre) / lr0 * 100;
    const avgLR = bike.rearT / (stroke || 1);
    const maxRear = Math.abs(Math.min(...pts.map(p => p.pathX)));
    const vertPt = pts.reduce((best, p) => Math.abs(p.pathAng - 90) < Math.abs(best.pathAng - 90) ? p : best, pts[0]);
    const zeroIcPt = pts.reduce((best, p) => Math.abs(p.icDistRef) < Math.abs(best.icDistRef) ? p : best, pts[0]);

    return {
      bike, pts, stroke, lr0, lre, prog, avgLR, maxRear,
      vertTravel: vertPt.wt, zeroIcTravel: zeroIcPt.wt, kSpring,
      refGearStr: `${bike.cr} / ${refCog}`,
      F0, htB0, htT0, stT0, A0
    };
  }

  // =========================================================================
  // STATE
  // =========================================================================
  const PAGES = [
    { id: 'overview', label: '0. 總覽儀表板' },
    { id: 'axle', label: '1. 前後輪軸軌跡' },
    { id: 'angle', label: '2. 後軸軌跡角' },
    { id: 'lr', label: '3. 瞬時槓桿比' },
    { id: 'shock', label: '4. 後避震壓縮量' },
    { id: 'spring', label: '5. 彈簧特性' },
    { id: 'wheel', label: '6. 輪端力與剛度' },
    { id: 'chain', label: '7. 鏈條增長量' },
    { id: 'pk', label: '8. 腳踏回擊' },
    { id: 'as', label: '9. 反蹲' },
    { id: 'ar', label: '10. 抗抬升' },
    { id: 'icdist', label: '11. 瞬心到鏈線距離' }
  ];

  let bikeId = 'dh200';
  let pageId = 'overview';
  let springRate = 70.13;
  let pct = 15;
  let playing = true;
  let rafId = null, phase = 0.5, lastTs = 0;

  // Photo-Cutout Mode State
  let photoMode = false;
  let photoImg = null;
  let photoEditAnchors = false;
  let photoDragKey = null;
  // Normalized (0..1) anchor positions on uploaded photo
  const photoAnchors = {
    A:  [0.24, 0.68], // Rear Axle
    F:  [0.78, 0.67], // Front Axle
    BB: [0.46, 0.70], // Bottom Bracket
    MP: [0.45, 0.59], // Main Pivot
    RP: [0.44, 0.48], // Rocker Pivot
    HP: [0.27, 0.69]  // Horst Pivot
  };

  let solvedCache = null;
  function getSolved() {
    const bike = BIKES[bikeId] || BIKES.dh200;
    if (!solvedCache || solvedCache.bike.id !== bike.id || solvedCache.kSpring !== springRate) {
      solvedCache = solveBike(bike, springRate);
    }
    return solvedCache;
  }

  // =========================================================================
  // HERO CANVAS RENDERER (White-Studio Vector Mode OR Photo-Cutout Rigid-Body Mode!)
  // =========================================================================
  function drawHero(canvas, res, curPct) {
    if (!canvas) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = canvas.clientWidth || 760, H = canvas.clientHeight || 340;
    if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);

    const pts = res.pts;
    const idx = Math.min(pts.length - 1, Math.max(0, Math.round(curPct / 100 * (pts.length - 1))));
    const p = pts[idx];
    const bike = res.bike;

    // Ground-leveled coordinate transform (world mm -> canvas px)
    const cpR = p.cpR;
    const toG = pt => {
      const r = rot(pt, cpR, -p.pitchRad);
      return [r[0] - cpR[0], r[1] - cpR[1]]; // cpR is at (0, 0), ground is y = 0
    };
    const scale = Math.min((W - 140) / 1950, (H - 58) / 1040);
    const ox = (W - bike.wb0 * scale) * 0.5;
    const oy = H - 30;
    const tx = pt => {
      const g = toG(pt);
      return [ox + g[0] * scale, oy - g[1] * scale];
    };

    // Subtle ground line
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(20, oy);
    ctx.lineTo(W - 20, oy);
    ctx.stroke();

    // -----------------------------------------------------------------------
    // MODE B: PHOTO-CUTOUT RIGID-BODY ANIMATION (Real uploaded bike photo!)
    // -----------------------------------------------------------------------
    if (photoMode && photoImg) {
      drawPhotoCutout(ctx, W, H, res, p, scale, ox, oy);
      return;
    }

    // -----------------------------------------------------------------------
    // MODE A: PRECISION WHITE-STUDIO 2D ENGINEERING BIKE (DEMO 11 Style)
    // -----------------------------------------------------------------------
    const pA = tx(p.state.A), pF = tx(p.F), pBB = tx([0, 0]);
    const pHtB = tx(p.htB0), pHtT = tx(p.htT0), pStT = tx(p.stT0);

    // Draw Wheels (realistic subtle grey spokes + tire)
    const drawWheel = (c, rMm) => {
      const r = rMm * scale;
      ctx.save();
      ctx.strokeStyle = '#d1d5db';
      ctx.lineWidth = 10 * scale * 2.2;
      ctx.beginPath(); ctx.arc(c[0], c[1], r - 6 * scale, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#9ca3af';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(c[0], c[1], r - 18 * scale, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#e5e7eb';
      ctx.lineWidth = 1;
      for (let k = 0; k < 16; k++) {
        const a = k * Math.PI / 8;
        ctx.beginPath(); ctx.moveTo(c[0], c[1]);
        ctx.lineTo(c[0] + (r - 20 * scale) * Math.cos(a), c[1] + (r - 20 * scale) * Math.sin(a));
        ctx.stroke();
      }
      ctx.fillStyle = '#475569';
      ctx.beginPath(); ctx.arc(c[0], c[1], 7, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    };
    drawWheel(pA, bike.rwR);
    drawWheel(pF, bike.rwF);

    // Fork (upper stanchions + telescoping lowers along exact steering axis!)
    const fDir = [pHtB[0] - pF[0], pHtB[1] - pF[1]];
    const fLen = Math.hypot(fDir[0], fDir[1]) || 1;
    const fU = [fDir[0] / fLen, fDir[1] / fLen];
    const lowerTop = [pF[0] + fU[0] * 355 * scale, pF[1] + fU[1] * 355 * scale];
    // Stanchions (dark metallic)
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = bike.dualCrown ? 11 : 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(pHtT[0] + (bike.dualCrown ? 10 : 0), pHtT[1]);
    ctx.lineTo(lowerTop[0], lowerTop[1]);
    ctx.stroke();
    // Fork lowers (cool grey)
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 13;
    ctx.beginPath();
    ctx.moveTo(pF[0], pF[1]);
    ctx.lineTo(lowerTop[0], lowerTop[1]);
    ctx.stroke();

    // Front Triangle (clean silver/graphite stylized frame)
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 14;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(pBB[0], pBB[1]);
    ctx.lineTo(pHtB[0], pHtB[1]);
    ctx.lineTo(pHtT[0], pHtT[1]);
    ctx.lineTo(pStT[0], pStT[1]);
    ctx.closePath();
    ctx.stroke();

    // Seatpost + Saddle + Handlebar
    const pSad = [pStT[0] - 12, pStT[1] - 34];
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(pStT[0], pStT[1]); ctx.lineTo(pSad[0], pSad[1]); ctx.stroke();
    ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(pSad[0] - 24, pSad[1]); ctx.lineTo(pSad[0] + 14, pSad[1] + 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(pHtT[0], pHtT[1]); ctx.lineTo(pHtT[0] + 10, pHtT[1] - 16); ctx.stroke();

    // Rear Shock (coil spring + shaft)
    const pS1 = tx(p.state.sh1), pS2 = tx(p.state.sh2);
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(pS1[0], pS1[1]); ctx.lineTo(pS2[0], pS2[1]); ctx.stroke();
    // Coil spring zig-zag in middle 55%
    const sDx = pS2[0] - pS1[0], sDy = pS2[1] - pS1[1], sL = Math.hypot(sDx, sDy) || 1;
    const sUx = sDx / sL, sUy = sDy / sL, sNx = -sUy, sNy = sUx;
    ctx.strokeStyle = '#0f766e';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let k = 0; k <= 10; k++) {
      const f = 0.22 + 0.56 * (k / 10);
      const amp = (k === 0 || k === 10) ? 0 : (k % 2 === 0 ? 7 : -7);
      const px = pS1[0] + sDx * f + sNx * amp;
      const py = pS1[1] + sDy * f + sNy * amp;
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Color-coded Rear Linkage (matching clean engineering accents: navy/teal/slate)
    const roleCol = { cs: '#334155', ss: '#0d9488', rk: '#1d4ed8', lk: '#7c3aed' };
    for (const lk of p.state.links) {
      const pts2 = lk.pts.map(tx);
      ctx.save();
      ctx.strokeStyle = roleCol[lk.role] || '#334155';
      ctx.fillStyle = roleCol[lk.role] || '#334155';
      ctx.lineWidth = lk.role === 'cs' ? 9 : 7;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.beginPath();
      pts2.forEach((pt, i) => i === 0 ? ctx.moveTo(pt[0], pt[1]) : ctx.lineTo(pt[0], pt[1]));
      if (lk.poly) {
        ctx.closePath();
        ctx.globalAlpha = 0.82;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.stroke();
      ctx.restore();
    }

    // Chainring & Chain top run
    const crPx = pitchR(bike.cr) * scale;
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(pBB[0], pBB[1], crPx, 0, Math.PI * 2); ctx.stroke();

    // Dynamic HTA Angle Arc Callout (exact video detail!)
    const arcR = 52;
    const htaRadDyn = p.dynHTA * Math.PI / 180;
    ctx.save();
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.moveTo(pF[0] - 80, pF[1]); ctx.lineTo(pF[0], pF[1]); ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.arc(pF[0], pF[1], arcR, Math.PI, Math.PI + htaRadDyn);
    ctx.stroke();
    ctx.fillStyle = '#0f766e';
    ctx.font = '700 13px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText(`${p.dynHTA.toFixed(1)}°`, pF[0] - 96, pF[1] - 12);
    ctx.restore();

    // Dynamic Wheelbase Dimension Line (exact video detail!)
    const wbY = oy - 6;
    ctx.save();
    ctx.strokeStyle = '#0f766e';
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(pA[0], wbY); ctx.lineTo(pF[0], wbY); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    const wbTxt = `${p.dynWB.toFixed(1)} mm`;
    const tw = 86;
    ctx.fillRect((pA[0] + pF[0]) / 2 - tw / 2, wbY - 10, tw, 18);
    ctx.fillStyle = '#0f766e';
    ctx.font = '700 12.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(wbTxt, (pA[0] + pF[0]) / 2, wbY + 4);
    ctx.restore();
  }

  // Photo-Cutout Rigid-Body Layer Renderer (slices user's uploaded photo around pivots!)
  function drawPhotoCutout(ctx, W, H, res, p) {
    const pad = 16;
    const fit = Math.min((W - pad * 2) / photoImg.width, (H - pad * 2) / photoImg.height);
    const iw = photoImg.width * fit, ih = photoImg.height * fit;
    const ix = (W - iw) / 2, iy = (H - ih) / 2;
    const toPx = norm => [ix + norm[0] * iw, iy + norm[1] * ih];

    if (photoEditAnchors) {
      // Calibration overlay: draw full photo + draggable anchor markers
      ctx.drawImage(photoImg, ix, iy, iw, ih);
      ctx.fillStyle = 'rgba(15,23,42,0.18)';
      ctx.fillRect(ix, iy, iw, ih);
      const labels = { A: '後軸 A', F: '前軸 F', BB: '五通 BB', MP: '主轉點 MP', RP: '搖臂 RP', HP: 'Horst HP' };
      const cols = { A: '#0d9488', F: '#2563eb', BB: '#f59e0b', MP: '#ef4444', RP: '#7c3aed', HP: '#10b981' };
      for (const k in photoAnchors) {
        const pt = toPx(photoAnchors[k]);
        ctx.fillStyle = cols[k];
        ctx.beginPath(); ctx.arc(pt[0], pt[1], 8, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5; ctx.stroke();
        ctx.fillStyle = '#0f172a';
        ctx.font = '700 11px sans-serif';
        ctx.fillText(labels[k], pt[0] + 11, pt[1] + 4);
      }
      ctx.fillStyle = '#0f172a';
      ctx.font = '700 12px sans-serif';
      ctx.fillText('拖曳圓點對準照片上的轉點與輪軸，完成後點「鎖定並啟動照片拆件連動」', 16, 20);
      return;
    }

    // Rigid-body cutout animation!
    const pxA = toPx(photoAnchors.A), pxF = toPx(photoAnchors.F);
    const pxBB = toPx(photoAnchors.BB), pxMP = toPx(photoAnchors.MP);
    const pxRP = toPx(photoAnchors.RP), pxHP = toPx(photoAnchors.HP);
    const wbPx = Math.hypot(pxF[0] - pxA[0], pxF[1] - pxA[1]) || 300;
    const mmToPx = wbPx / res.bike.wb0;

    // Frame displacement (BB lowers & pitches with suspension compression)
    const dRearY = p.wt * mmToPx;
    const dRearX = p.pathX * mmToPx;
    const dFrontY = p.ft * Math.sin(res.bike.hta0 * Math.PI / 180) * mmToPx;
    const dFrontX = -p.ft * Math.cos(res.bike.hta0 * Math.PI / 180) * mmToPx;
    const pitchRad = p.pitchRad;
    const rWheelPx = res.bike.rwR * mmToPx * 1.03;

    // 1. Ghost static silhouette underneath (subtle 12% opacity reference)
    ctx.save();
    ctx.globalAlpha = 0.12;
    ctx.drawImage(photoImg, ix, iy, iw, ih);
    ctx.restore();

    // Helper: draw a circular or capsule cutout layer transformed by (dx, dy, dAng around pivot)
    const drawCutoutLayer = (clipFn, piv, dx, dy, dAng) => {
      ctx.save();
      ctx.translate(piv[0] + dx, piv[1] + dy);
      ctx.rotate(dAng);
      ctx.translate(-piv[0], -piv[1]);
      ctx.beginPath();
      clipFn();
      ctx.clip();
      ctx.drawImage(photoImg, ix, iy, iw, ih);
      ctx.restore();
    };

    // 2. Main Front Triangle (lowers & pitches downward)
    const frameDy = (dRearY + dFrontY) * 0.5;
    drawCutoutLayer(() => {
      ctx.rect(pxBB[0] - 80 * mmToPx, iy, (pxF[0] - pxBB[0]) + 140 * mmToPx, (pxBB[1] - iy) + 55 * mmToPx);
    }, pxBB, 0, frameDy, -pitchRad);

    // 3. Rear Wheel (stays on ground, shifts horizontally by dRearX)
    drawCutoutLayer(() => {
      ctx.arc(pxA[0], pxA[1], rWheelPx, 0, Math.PI * 2);
    }, pxA, dRearX, 0, 0);

    // 4. Front Wheel + Fork Lowers (stays on ground, shifts horizontally by dFrontX)
    drawCutoutLayer(() => {
      ctx.arc(pxF[0], pxF[1], rWheelPx * 1.05, 0, Math.PI * 2);
    }, pxF, dFrontX, 0, 0);

    // 5. Chainstay Cutout (rotates rigidly by csAng around MP!)
    const capsule = (p1, p2, r) => {
      const a = Math.atan2(p2[1] - p1[1], p2[0] - p1[0]);
      ctx.arc(p1[0], p1[1], r, a + Math.PI / 2, a - Math.PI / 2);
      ctx.arc(p2[0], p2[1], r, a - Math.PI / 2, a + Math.PI / 2);
      ctx.closePath();
    };
    drawCutoutLayer(() => capsule(pxMP, pxHP, 26 * mmToPx), pxMP, 0, frameDy, -p.state.csAng - pitchRad);

    // 6. Seatstay Cutout (translates with rear axle & rotates by ssAng!)
    drawCutoutLayer(() => capsule(pxA, pxRP, 22 * mmToPx), pxA, dRearX, 0, -p.state.ssAng);

    // 7. Rocker Link Cutout (rotates rigidly by rkAng around RP!)
    drawCutoutLayer(() => {
      ctx.arc(pxRP[0], pxRP[1], 62 * mmToPx, 0, Math.PI * 2);
    }, pxRP, 0, frameDy, -p.state.rkAng - pitchRad);

    // Live HTA + Wheelbase callout on top of photo cutout
    ctx.fillStyle = '#0f766e';
    ctx.font = '700 12.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText(`照片拆件連動中 · 動態 HTA ${p.dynHTA.toFixed(1)}° · 動態軸距 ${p.dynWB.toFixed(1)} mm`, 14, 22);
  }

  // =========================================================================
  // CHART RENDERER (Clean White Editorial SVG Charts matching the Video!)
  // =========================================================================
  function renderChartSvg(svg, cfg) {
    if (!svg) return;
    const W = 760, H = 260, ml = 54, mr = cfg.y2 ? 56 : 20, mt = 24, mb = 34;
    const pw = W - ml - mr, ph = H - mt - mb;
    const pts = cfg.pts;
    const cur = pts[cfg.idx];

    const xs = pts.map(cfg.xFn);
    let xMin = cfg.xMin !== undefined ? cfg.xMin : Math.min(...xs);
    let xMax = cfg.xMax !== undefined ? cfg.xMax : Math.max(...xs);
    if (xMax === xMin) xMax += 1;

    const yVals = [];
    pts.forEach(p => {
      if (cfg.band) { yVals.push(cfg.band[0](p), cfg.band[1](p)); }
      else { yVals.push(cfg.y1(p)); }
    });
    if (cfg.y1Extra) cfg.y1Extra.forEach(v => yVals.push(v));
    let yLo = cfg.y1Min !== undefined ? cfg.y1Min : Math.min(...yVals);
    let yHi = cfg.y1Max !== undefined ? cfg.y1Max : Math.max(...yVals);
    const yPad = (yHi - yLo) * 0.1 || 1;
    if (cfg.y1Min === undefined) yLo -= yPad;
    if (cfg.y1Max === undefined) yHi += yPad;

    const sx = x => ml + (x - xMin) / (xMax - xMin) * pw;
    const sy1 = y => mt + (yHi - y) / (yHi - yLo) * ph;

    let sy2 = null, y2Lo = 0, y2Hi = 1;
    if (cfg.y2) {
      const y2Vals = pts.map(cfg.y2);
      y2Lo = Math.min(...y2Vals); y2Hi = Math.max(...y2Vals);
      const p2 = (y2Hi - y2Lo) * 0.14 || 0.1;
      y2Lo -= p2; y2Hi += p2;
      sy2 = y => mt + (y2Hi - y) / (y2Hi - y2Lo) * ph;
    }

    let out = `
      <defs>
        <linearGradient id="pk-grad-${cfg.id}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0d9488" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="#0d9488" stop-opacity="0.01"/>
        </linearGradient>
      </defs>
    `;

    // Horizontal grid & Y1 ticks
    for (let k = 0; k <= 4; k++) {
      const yv = yLo + (yHi - yLo) * (k / 4);
      const yp = sy1(yv);
      out += `<line x1="${ml}" y1="${yp.toFixed(1)}" x2="${W - mr}" y2="${yp.toFixed(1)}" stroke="#e5e7eb" stroke-width="1"/>`;
      out += `<text x="${ml - 8}" y="${(yp + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#64748b">${yv.toFixed(cfg.y1Dec ?? 0)}</text>`;
      if (sy2) {
        const y2v = y2Lo + (y2Hi - y2Lo) * (k / 4);
        out += `<text x="${W - mr + 8}" y="${(yp + 4).toFixed(1)}" text-anchor="start" font-size="11" fill="#1d4ed8">${y2v.toFixed(cfg.y2Dec ?? 2)}</text>`;
      }
    }
    // Vertical grid & X ticks
    for (let k = 0; k <= 4; k++) {
      const xv = xMin + (xMax - xMin) * (k / 4);
      const xp = sx(xv);
      out += `<line x1="${xp.toFixed(1)}" y1="${mt}" x2="${xp.toFixed(1)}" y2="${H - mb}" stroke="#f1f5f9" stroke-width="1"/>`;
      out += `<text x="${xp.toFixed(1)}" y="${H - mb + 16}" text-anchor="middle" font-size="11" fill="#64748b">${xv.toFixed(0)}</text>`;
    }

    // Optional reference line (e.g. 90° vertical or 0 mm)
    if (cfg.refY !== undefined && cfg.refY >= yLo && cfg.refY <= yHi) {
      const ry = sy1(cfg.refY);
      out += `<line x1="${ml}" y1="${ry.toFixed(1)}" x2="${W - mr}" y2="${ry.toFixed(1)}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 4"/>`;
    }

    // Band or Primary Line + Area Fill
    if (cfg.band) {
      const topPts = pts.map(p => `${sx(cfg.xFn(p)).toFixed(1)},${sy1(cfg.band[1](p)).toFixed(1)}`);
      const botPts = pts.slice().reverse().map(p => `${sx(cfg.xFn(p)).toFixed(1)},${sy1(cfg.band[0](p)).toFixed(1)}`);
      out += `<polygon points="${topPts.concat(botPts).join(' ')}" fill="#0d9488" fill-opacity="0.16"/>`;
      out += `<polyline points="${topPts.join(' ')}" fill="none" stroke="#0f766e" stroke-width="2"/>`;
      out += `<polyline points="${botPts.slice().reverse().join(' ')}" fill="none" stroke="#0f766e" stroke-width="2"/>`;
    } else {
      const linePts = pts.map(p => `${sx(cfg.xFn(p)).toFixed(1)},${sy1(cfg.y1(p)).toFixed(1)}`);
      if (cfg.fillArea) {
        const area = `${sx(cfg.xFn(pts[0])).toFixed(1)},${(H - mb).toFixed(1)} ${linePts.join(' ')} ${sx(cfg.xFn(pts[pts.length - 1])).toFixed(1)},${(H - mb).toFixed(1)}`;
        out += `<polygon points="${area}" fill="url(#pk-grad-${cfg.id})"/>`;
      }
      out += `<polyline points="${linePts.join(' ')}" fill="none" stroke="#0f766e" stroke-width="2.6" stroke-linejoin="round"/>`;
    }

    // Secondary Dashed Line (Y2 or same Y1)
    if (cfg.y2 || cfg.y1Sec) {
      const yFn = cfg.y2 ? p => sy2(cfg.y2(p)) : p => sy1(cfg.y1Sec(p));
      const xFn2 = cfg.xFnSec || cfg.xFn;
      const secPts = pts.map(p => `${sx(xFn2(p)).toFixed(1)},${yFn(p).toFixed(1)}`).join(' ');
      out += `<polyline points="${secPts}" fill="none" stroke="#1d4ed8" stroke-width="2.2" stroke-dasharray="6 4"/>`;
    }

    // Live cursor
    const cx = sx(cfg.xFn(cur));
    out += `<line x1="${cx.toFixed(1)}" y1="${mt}" x2="${cx.toFixed(1)}" y2="${H - mb}" stroke="#475569" stroke-width="1.2" stroke-dasharray="4 3"/>`;
    if (cfg.band) {
      out += `<circle cx="${cx.toFixed(1)}" cy="${sy1(cfg.band[0](cur)).toFixed(1)}" r="4.5" fill="#ffffff" stroke="#0f766e" stroke-width="2.4"/>`;
      out += `<circle cx="${cx.toFixed(1)}" cy="${sy1(cfg.band[1](cur)).toFixed(1)}" r="4.5" fill="#ffffff" stroke="#0f766e" stroke-width="2.4"/>`;
    } else {
      out += `<circle cx="${cx.toFixed(1)}" cy="${sy1(cfg.y1(cur)).toFixed(1)}" r="5" fill="#ffffff" stroke="#0f766e" stroke-width="2.6"/>`;
    }
    if (cfg.y2 || cfg.y1Sec) {
      const cx2 = sx((cfg.xFnSec || cfg.xFn)(cur));
      const cy2 = cfg.y2 ? sy2(cfg.y2(cur)) : sy1(cfg.y1Sec(cur));
      out += `<circle cx="${cx2.toFixed(1)}" cy="${cy2.toFixed(1)}" r="4.5" fill="#ffffff" stroke="#1d4ed8" stroke-width="2.4"/>`;
    }

    // Axis labels
    out += `<text x="${ml}" y="14" font-size="11.5" font-weight="700" fill="#0f766e">${cfg.y1Label}</text>`;
    if (cfg.y2Label) out += `<text x="${W - mr}" y="14" text-anchor="end" font-size="11.5" font-weight="700" fill="#1d4ed8">${cfg.y2Label}</text>`;
    out += `<text x="${W - mr}" y="${H - 4}" text-anchor="end" font-size="11" fill="#64748b">${cfg.xLabel || '後輪行程 (mm)'}</text>`;

    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = out;
  }

  // Mini inline sparkline for Overview page
  function miniSpark(pts, idx, yFn, color) {
    const W = 280, H = 64, ml = 28, mr = 8, mt = 8, mb = 14;
    const ys = pts.map(yFn), lo = Math.min(...ys), hi = Math.max(...ys), pad = (hi - lo) * 0.1 || 0.2;
    const sx = i => ml + (i / (pts.length - 1)) * (W - ml - mr);
    const sy = y => mt + (hi + pad - y) / (hi - lo + 2 * pad) * (H - mt - mb);
    const poly = pts.map((p, i) => `${sx(i).toFixed(1)},${sy(yFn(p)).toFixed(1)}`).join(' ');
    return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:64px;display:block;">
      <line x1="${ml}" y1="${H - mb}" x2="${W - mr}" y2="${H - mb}" stroke="#e5e7eb"/>
      <polyline points="${poly}" fill="none" stroke="${color}" stroke-width="2.2"/>
      <line x1="${sx(idx).toFixed(1)}" y1="${mt}" x2="${sx(idx).toFixed(1)}" y2="${H - mb}" stroke="#94a3b8" stroke-dasharray="3 2"/>
      <circle cx="${sx(idx).toFixed(1)}" cy="${sy(yFn(pts[idx])).toFixed(1)}" r="4" fill="#ffffff" stroke="${color}" stroke-width="2.2"/>
    </svg>`;
  }

  // =========================================================================
  // RENDER ACTIVE PAGE CONTENT (ALL 12 TRADITIONAL CHINESE PAGES!)
  // =========================================================================
  function renderPageBody(res, idx) {
    const p = res.pts[idx], bike = res.bike;
    const body = $('pk-page-body');
    if (!body) return;

    if (pageId === 'overview') {
      const tbl = (title, en, rows) => `
        <div class="pk-tbl-box">
          <div class="pk-tbl-head"><span>${title}</span><small>${en}</small></div>
          <table class="pk-tbl">
            ${rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}
          </table>
        </div>
      `;
      body.innerHTML = `
        <div class="pk-spark-row">
          <div class="pk-spark-card">
            <div class="pk-spark-top"><span>後避震壓縮量</span><b>${p.comp.toFixed(1)} mm</b></div>
            ${miniSpark(res.pts, idx, x => x.comp, '#0f766e')}
          </div>
          <div class="pk-spark-card">
            <div class="pk-spark-top"><span>瞬時槓桿比</span><b>${p.lr.toFixed(2)}</b></div>
            ${miniSpark(res.pts, idx, x => x.lr, '#1d4ed8')}
          </div>
        </div>
        <div class="pk-quad">
          ${tbl('行程與減震', 'SUSPENSION', [
            ['後輪垂直行程', `${p.wt.toFixed(1)} mm`],
            ['後輪軌跡長度', `${p.arcLen.toFixed(1)} mm`],
            ['前輪垂直行程', `${p.ft.toFixed(1)} mm`],
            ['後避震壓縮量', `${p.comp.toFixed(1)} mm`],
            ['避震滿行程壓縮量', `${res.stroke.toFixed(1)} mm`],
            ['全程漸進率 Progressivity', `${res.prog.toFixed(1)} %`]
          ])}
          ${tbl('傳動與鏈條', 'DRIVETRAIN', [
            ['參考齒比組合', res.refGearStr],
            ['變速齒比', `${(bike.cr / bike.cogs[bike.refCogIdx]).toFixed(2)}`],
            ['鏈條受拉段增量', `${p.growthRef >= 0 ? '+' : ''}${p.growthRef.toFixed(1)} mm`],
            ['鏈條總長度增量', `${p.totalGrowth >= 0 ? '+' : ''}${p.totalGrowth.toFixed(1)} mm`],
            ['腳踏回擊 Pedal Kickback', `${p.pkMin.toFixed(1)}° – ${p.pkMax.toFixed(1)}°`],
            ['車架俯仰角度變化', `${p.pitchDeg >= 0 ? '+' : ''}${p.pitchDeg.toFixed(2)}°`]
          ])}
          ${tbl('車架幾何', 'GEOMETRY', [
            ['動態後下叉長 RC', `${p.dynRC.toFixed(1)} mm`],
            ['動態前輪中心距 FC', `${p.dynFC.toFixed(1)} mm`],
            ['前後軸中心距 WB', `${p.dynWB.toFixed(1)} mm`],
            ['五通高度 / 下沉量', `${p.bbH.toFixed(1)} / ${p.bbDrop.toFixed(1)} mm`],
            ['當前頭管角度 HTA', `${p.dynHTA.toFixed(1)}°`],
            ['動態 Reach / Stack', `${p.dynReach.toFixed(1)} / ${p.dynStack.toFixed(1)} mm`]
          ])}
          ${tbl('輪端軌跡與受力', 'KINEMATICS', [
            ['後軸水平位移', `${p.pathX.toFixed(1)} mm`],
            ['後軸軌跡切線角', `${p.pathAng.toFixed(1)}°`],
            ['彈簧力 / 輪端支撐力', `${p.springF.toFixed(0)} / ${p.wheelF.toFixed(0)} N`],
            ['輪端等效剛度', `${p.wheelK.toFixed(1)} N/mm`],
            ['瞬時反蹲 Anti-Squat', `${p.asMin.toFixed(0)}–${p.asMax.toFixed(0)} %`],
            ['抗抬升 Anti-Rise', `${p.ar.toFixed(1)} %`]
          ])}
        </div>
      `;
      return;
    }

    // Pages 1..11: Dedicated Editorial Chart + 3 KPIs + Engineering Note
    const specs = {
      axle: {
        title: '前後輪軸軌跡', en: 'AXLE PATH',
        liveLbl: '後軸水平位移', liveVal: `${p.pathX.toFixed(1)} mm`,
        kpis: [
          ['後軸最大後移量', `${res.maxRear.toFixed(1)} mm`],
          ['後軸末端位移量', `${res.pts[100].pathX.toFixed(1)} mm`],
          ['前輪末端位移量', `${Math.abs(res.pts[100].frontPathX).toFixed(1)} mm`]
        ],
        note: `前後軸以靜態位置為原點；後輪於行程約 ${res.vertTravel.toFixed(0)} mm 處達到最大後移量，隨後向前收斂。`,
        chart: { id: 'axle', pts: res.pts, idx, xFn: x => x.pathX, xFnSec: x => x.frontPathX, y1: x => x.wt, y1Sec: x => x.ft, y1Label: '垂直位移 (mm) · 實線=後軸 / 虛線=前輪', xLabel: '水平位移 (mm，向左為後移)', y1Dec: 0 }
      },
      angle: {
        title: '後軸軌跡角', en: 'AXLE PATH ANGLE',
        liveLbl: '當前軌跡角', liveVal: `${p.pathAng.toFixed(1)}°`,
        kpis: [
          ['初始角度', `${res.pts[0].pathAng.toFixed(1)}°`],
          ['軌跡垂直時的行程', `${res.vertTravel.toFixed(1)} mm`],
          ['末端角度', `${res.pts[100].pathAng.toFixed(1)}°`]
        ],
        note: '角度以水平向前為基準，90° 代表純垂直向上；大於 90° 代表後軸向後退讓利於吸收方塊衝擊。',
        chart: { id: 'angle', pts: res.pts, idx, xFn: x => x.wt, y1: x => x.pathAng, refY: 90, fillArea: true, y1Label: '軌跡切線角 (°) · 虛線 90° 為垂直方向', y1Dec: 0 }
      },
      lr: {
        title: '瞬時槓桿比', en: 'LEVERAGE RATIO',
        liveLbl: '當前槓桿比', liveVal: `${p.lr.toFixed(2)}`,
        kpis: [
          ['初始槓桿比', `${res.lr0.toFixed(2)}`],
          ['末端槓桿比', `${res.lre.toFixed(2)}`],
          ['全程漸進率', `${res.prog.toFixed(1)}%`]
        ],
        note: `槓桿比由 ${res.lr0.toFixed(2)} 遞減至 ${res.lre.toFixed(2)}（漸進率 ${res.prog.toFixed(1)}%），中後段支撐性隨行程線性增強。`,
        chart: { id: 'lr', pts: res.pts, idx, xFn: x => x.wt, y1: x => x.lr, fillArea: true, y1Label: '槓桿比 (mm/mm)', y1Dec: 2 }
      },
      shock: {
        title: '後避震壓縮量', en: 'SHOCK COMPRESSION',
        liveLbl: '當前壓縮量', liveVal: `${p.comp.toFixed(1)} mm`,
        kpis: [
          ['滿行程壓縮量', `${res.stroke.toFixed(1)} mm`],
          ['平均槓桿比', `${res.avgLR.toFixed(2)}`],
          ['末端運動比', `${res.pts[100].mr.toFixed(3)}`]
        ],
        note: `前半程壓縮 ${res.pts[50].comp.toFixed(1)} mm，後半程再壓縮 ${(res.stroke - res.pts[50].comp).toFixed(1)} mm，符合漸進式避震特性。`,
        chart: { id: 'shock', pts: res.pts, idx, xFn: x => x.wt, y1: x => x.comp, y2: x => x.mr, y1Label: '壓縮量 (mm)', y2Label: '運動比 (mm/mm)', y1Dec: 0, y2Dec: 2 }
      },
      spring: {
        title: '彈簧特性', en: 'SPRING FORCE & RATE',
        liveLbl: '當前彈簧力', liveVal: `${p.springF.toFixed(0)} N`,
        kpis: [
          ['彈簧剛度', `${res.kSpring.toFixed(2)} N/mm`],
          ['壓縮 25 mm', `${(25 * res.kSpring).toFixed(0)} N`],
          ['滿行程彈簧力', `${res.pts[100].springF.toFixed(0)} N`]
        ],
        note: `線性金屬彈簧剛度為 ${res.kSpring.toFixed(2)} N/mm（約 ${(res.kSpring / 0.1751268).toFixed(0)} lb/in），每壓縮 10 mm 彈簧力增加 ${(res.kSpring * 10).toFixed(0)} N。`,
        chart: { id: 'spring', pts: res.pts, idx, xFn: x => x.comp, y1: x => x.springF, y2: x => x.springK, xLabel: '後避震壓縮量 (mm)', y1Label: '彈簧力 (N)', y2Label: '彈簧剛度 (N/mm)', y1Dec: 0, y2Dec: 1 }
      },
      wheel: {
        title: '輪端力與剛度', en: 'WHEEL FORCE & RATE',
        liveLbl: '當前輪端力', liveVal: `${p.wheelF.toFixed(0)} N`,
        kpis: [
          ['初始剛度', `${res.pts[2].wheelK.toFixed(1)} N/mm`],
          ['半程剛度', `${res.pts[50].wheelK.toFixed(1)} N/mm`],
          ['末端剛度', `${res.pts[98].wheelK.toFixed(1)} N/mm`]
        ],
        note: `結合連桿漸進槓桿比後，即使使用線性彈簧，輪端等效剛度仍由 ${res.pts[2].wheelK.toFixed(1)} 漸進攀升至 ${res.pts[98].wheelK.toFixed(1)} N/mm。`,
        chart: { id: 'wheel', pts: res.pts, idx, xFn: x => x.wt, y1: x => x.wheelF, y2: x => x.wheelK, y1Label: '輪端力 (N)', y2Label: '輪端剛度 (N/mm)', y1Dec: 0, y2Dec: 1 }
      },
      chain: {
        title: '鏈條增長量', en: 'CHAIN GROWTH',
        liveLbl: '受拉段增量', liveVal: `${p.growthRef.toFixed(1)} mm`,
        kpis: [
          ['齒數組合', res.refGearStr],
          ['末端受拉段增量', `${res.pts[100].growthRef.toFixed(1)} mm`],
          ['末端總增量', `${res.pts[100].totalGrowth.toFixed(1)} mm`]
        ],
        note: `實線為上方受拉段鏈條伸長量，虛線為含下鏈導輪張力臂需吸收之總鏈條增長量。`,
        chart: { id: 'chain', pts: res.pts, idx, xFn: x => x.wt, y1: x => x.growthRef, y1Sec: x => x.totalGrowth, y1Label: '鏈條增長量 (mm) · 實線=受拉段 / 虛線=總量', y1Dec: 0 }
      },
      pk: {
        title: '腳踏回擊', en: 'PEDAL KICKBACK',
        liveLbl: '各檔位回擊角', liveVal: `${p.pkMin.toFixed(1)}–${p.pkMax.toFixed(1)}°`,
        kpis: [
          ['行程 30%', `${res.pts[30].pkMin.toFixed(1)}–${res.pts[30].pkMax.toFixed(1)}°`],
          ['行程 50%', `${res.pts[50].pkMin.toFixed(1)}–${res.pts[50].pkMax.toFixed(1)}°`],
          ['滿行程', `${res.pts[100].pkMin.toFixed(1)}–${res.pts[100].pkMax.toFixed(1)}°`]
        ],
        note: `色帶顯示飛輪最小齒 (${bike.cogs[0]}T) 至最大齒 (${bike.cogs[bike.cogs.length - 1]}T) 涵蓋的所有檔位回擊角範圍。`,
        chart: { id: 'pk', pts: res.pts, idx, xFn: x => x.wt, band: [x => x.pkMin, x => x.pkMax], y1Label: '回擊角 (°) · 色帶=全檔位範圍', y1Dec: 1 }
      },
      as: {
        title: '反蹲', en: 'ANTI-SQUAT',
        liveLbl: '各檔位反蹲率', liveVal: `${p.asMin.toFixed(0)}–${p.asMax.toFixed(0)}%`,
        kpis: [
          ['初始範圍', `${res.pts[0].asMin.toFixed(0)}–${res.pts[0].asMax.toFixed(0)}%`],
          ['半程區間', `${res.pts[50].asMin.toFixed(0)}–${res.pts[50].asMax.toFixed(0)}%`],
          ['末端範圍', `${res.pts[100].asMin.toFixed(0)}–${res.pts[100].asMax.toFixed(0)}%`]
        ],
        note: '100% 代表踩踏鏈條張力與重心慣性完全抵銷；色帶顯示全飛輪檔位之反蹲分佈與交匯趨勢。',
        chart: { id: 'as', pts: res.pts, idx, xFn: x => x.wt, band: [x => x.asMin, x => x.asMax], refY: 100, y1Label: '反蹲率 (%) · 虛線 100%', y1Dec: 0 }
      },
      ar: {
        title: '抗抬升', en: 'ANTI-RISE',
        liveLbl: '當前抗抬升率', liveVal: `${p.ar.toFixed(1)}%`,
        kpis: [
          ['初始值', `${res.pts[0].ar.toFixed(1)}%`],
          ['峰值', `${Math.max(...res.pts.map(x => x.ar)).toFixed(1)}%`],
          ['末端值', `${res.pts[100].ar.toFixed(1)}%`]
        ],
        note: '數值越接近 50–70% 代表重煞時後避震保有較佳貼地作動性，不易鎖死或劇烈下沉。',
        chart: { id: 'ar', pts: res.pts, idx, xFn: x => x.wt, y1: x => x.ar, fillArea: true, y1Label: '抗抬升率 (%)', y1Dec: 0 }
      },
      icdist: {
        title: '瞬心到鏈線距離', en: 'IC TO CHAIN LINE',
        liveLbl: '瞬心到鏈線', liveVal: `${p.icDistRef.toFixed(1)} mm`,
        kpis: [
          ['齒數組合', res.refGearStr],
          ['過零時的後輪行程', `${res.zeroIcTravel.toFixed(1)} mm`],
          ['末端距離', `${res.pts[100].icDistRef.toFixed(1)} mm`]
        ],
        note: '正值代表瞬心 IC 位於上鏈線上方（提供正反蹲）；過零點後瞬心跨過鏈線，回擊與反蹲同步下降。',
        chart: { id: 'icdist', pts: res.pts, idx, xFn: x => x.wt, y1: x => x.icDistRef, refY: 0, fillArea: true, y1Label: '有向距離 (mm) · 虛線 0 mm', y1Dec: 0 }
      }
    };

    const sp = specs[pageId] || specs.lr;
    body.innerHTML = `
      <div class="pk-page-head">
        <div>
          <h3>${sp.title}</h3>
          <div class="pk-en">${sp.en}</div>
        </div>
        <div class="pk-live-big">
          <small>${sp.liveLbl}</small>
          <b>${sp.liveVal}</b>
        </div>
      </div>
      <div class="pk-chart-wrap"><svg id="pk-main-chart"></svg></div>
      <div class="pk-kpi3">
        ${sp.kpis.map(k => `<div class="pk-kpi-item"><small>${k[0]}</small><b>${k[1]}</b></div>`).join('')}
      </div>
      <div class="pk-note">${sp.note}</div>
    `;
    renderChartSvg($('pk-main-chart'), sp.chart);
  }

  // =========================================================================
  // MAIN UI SHELL & EVENT HANDLERS
  // =========================================================================
  function renderUI() {
    const root = $('view-pro');
    if (!root) return;
    if (!root.dataset.built) {
      root.dataset.built = '1';
      root.innerHTML = `
        <style>
          .pk-shell{background:#ffffff;color:#0f172a;border-radius:14px;padding:22px 24px;margin:14px auto;max-width:960px;border:1px solid #e2e8f0;box-shadow:0 4px 20px rgba(15,23,42,.05)}
          .pk-top{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap;padding-bottom:12px;border-bottom:2px solid #0f172a;margin-bottom:14px}
          .pk-brand{font-size:11px;letter-spacing:.12em;color:#64748b;font-weight:700}
          .pk-title{font-size:clamp(24px,3.2vw,34px);font-weight:900;letter-spacing:-.02em;line-height:1.1;margin-top:2px}
          .pk-title span{color:#0f766e}
          .pk-trv{text-align:right}
          .pk-trv small{display:block;font-size:11px;color:#64748b}
          .pk-trv b{font-size:24px;font-weight:800;font-variant-numeric:tabular-nums}
          .pk-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:12px}
          .pk-bar select,.pk-bar input[type=number]{min-height:36px;border:1px solid #cbd5e1;border-radius:8px;padding:4px 10px;background:#f8fafc;color:#0f172a;font-size:13px;font-weight:600}
          .pk-btn{min-height:36px;padding:5px 12px;border-radius:8px;border:1px solid #cbd5e1;background:#ffffff;color:#0f172a;font-size:13px;font-weight:700;cursor:pointer}
          .pk-btn.pri{background:#0f766e;color:#ffffff;border-color:#0f766e}
          .pk-btn.active{background:#0f172a;color:#ffffff;border-color:#0f172a}
          .pk-pages{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px;padding-bottom:12px;border-bottom:1px solid #e2e8f0}
          .pk-pg{padding:5px 10px;border-radius:999px;border:1px solid #cbd5e1;background:#f8fafc;color:#334155;font-size:12px;font-weight:600;cursor:pointer}
          .pk-pg.active{background:#0f766e;color:#ffffff;border-color:#0f766e}
          .pk-hero-wrap{position:relative;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;background:#ffffff;margin-bottom:12px}
          .pk-hero-wrap canvas{width:100%;height:330px;display:block;touch-action:none}
          .pk-slider-row{display:flex;align-items:center;gap:12px;margin-bottom:14px;padding:10px 14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px}
          .pk-slider-row input[type=range]{flex:1;accent-color:#0f766e;height:28px}
          .pk-trv-read{font-size:22px;font-weight:800;color:#0f766e;min-width:105px;font-variant-numeric:tabular-nums}
          .pk-photo-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px 12px;background:#f0fdfa;border:1px solid #99f6e4;border-radius:10px;margin-bottom:12px;font-size:12.5px}
          .pk-photo-bar[hidden]{display:none}
          .pk-spark-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-bottom:14px}
          .pk-spark-card{border:1px solid #e2e8f0;border-radius:10px;padding:10px 14px;background:#ffffff}
          .pk-spark-top{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:4px}
          .pk-spark-top span{font-size:12.5px;font-weight:700;color:#334155}
          .pk-spark-top b{font-size:18px;font-weight:800;color:#0f766e;font-variant-numeric:tabular-nums}
          .pk-quad{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 22px}
          .pk-tbl-head{display:flex;justify-content:space-between;align-items:baseline;border-bottom:1.5px solid #0f172a;padding-bottom:4px;margin-bottom:4px}
          .pk-tbl-head span{font-size:13.5px;font-weight:800;color:#0f172a}
          .pk-tbl-head small{font-size:10.5px;letter-spacing:.08em;color:#64748b;font-weight:700}
          .pk-tbl{width:100%;border-collapse:collapse;font-size:12.5px}
          .pk-tbl td{padding:4px 2px;border-bottom:1px solid #f1f5f9}
          .pk-tbl td:first-child{color:#475569}
          .pk-tbl td:last-child{text-align:right;font-weight:700;color:#0f172a;font-variant-numeric:tabular-nums}
          .pk-page-head{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:10px}
          .pk-page-head h3{margin:0;font-size:22px;font-weight:900;color:#0f172a}
          .pk-en{font-size:11px;letter-spacing:.1em;color:#64748b;font-weight:700;margin-top:2px}
          .pk-live-big{text-align:right}
          .pk-live-big small{display:block;font-size:11px;color:#64748b}
          .pk-live-big b{font-size:24px;font-weight:900;color:#0f766e;font-variant-numeric:tabular-nums}
          .pk-chart-wrap{border:1px solid #e2e8f0;border-radius:10px;padding:10px;background:#ffffff;margin-bottom:12px}
          .pk-chart-wrap svg{width:100%;height:auto;display:block}
          .pk-kpi3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;padding-top:10px;border-top:1px solid #e2e8f0}
          .pk-kpi-item small{display:block;font-size:11.5px;color:#64748b}
          .pk-kpi-item b{font-size:19px;font-weight:800;color:#0f172a;font-variant-numeric:tabular-nums}
          .pk-note{margin-top:10px;font-size:12.5px;color:#475569;padding-top:8px;border-top:1px dashed #e2e8f0}
          @media(max-width:720px){.pk-quad,.pk-spark-row,.pk-kpi3{grid-template-columns:1fr}}
        </style>
        <div class="band" style="padding-top:10px"><div class="pk-shell">
          <div class="pk-top">
            <div>
              <div class="pk-brand" id="pk-brand"></div>
              <div class="pk-title" id="pk-title"></div>
            </div>
            <div class="pk-trv">
              <small>後輪行程 / 前叉行程</small>
              <b id="pk-trv-spec"></b>
            </div>
          </div>

          <div class="pk-bar">
            <select id="pk-bike-sel" aria-label="選擇內建車型">
              <option value="dh200">DH 200/200 mm（DEMO 參考 · 四連桿雙肩）</option>
              <option value="gg150">GGTA MY27 150/160 mm（Maestro 雙短連桿）</option>
            </select>
            <label style="font-size:12.5px;color:#334155;font-weight:600;">彈簧剛度 <input type="number" id="pk-spring" value="70.13" step="1" min="20" max="200" style="width:74px;"> N/mm</label>
            <button type="button" class="pk-btn" id="pk-photo-toggle">📷 照片拆件模式</button>
          </div>

          <div class="pk-photo-bar" id="pk-photo-bar" hidden>
            <input type="file" id="pk-photo-file" accept="image/*" style="font-size:12px;">
            <button type="button" class="pk-btn pri" id="pk-photo-lock" disabled>鎖定並啟動照片拆件連動</button>
            <button type="button" class="pk-btn" id="pk-photo-edit" disabled>微調轉點位置</button>
            <span style="color:#0f766e;">上傳側視整車照後，拖曳轉點圓點即可讓照片依真實剛體相對位移與轉動！</span>
          </div>

          <div class="pk-pages" id="pk-pages">
            ${PAGES.map(pg => `<button type="button" class="pk-pg" data-pk-pg="${pg.id}">${pg.label}</button>`).join('')}
          </div>

          <div class="pk-hero-wrap"><canvas id="pk-hero-canvas"></canvas></div>

          <div class="pk-slider-row">
            <button type="button" class="pk-btn pri" id="pk-play">❚❚ 暫停</button>
            <span class="pk-trv-read" id="pk-wt-read">0 mm</span>
            <input type="range" id="pk-slider" min="0" max="100" step="1" value="15" aria-label="後輪壓縮行程">
            <span style="font-size:12px;color:#64748b;min-width:60px;text-align:right;" id="pk-pct-read">15%</span>
          </div>

          <div id="pk-page-body"></div>
        </div></div>
      `;

      $('pk-bike-sel').addEventListener('change', e => {
        bikeId = e.target.value;
        springRate = BIKES[bikeId].springRate;
        $('pk-spring').value = springRate;
        solvedCache = null;
        syncHeaderAndFrame();
      });
      $('pk-spring').addEventListener('change', e => {
        const v = parseFloat(e.target.value);
        if (isFinite(v) && v >= 10) { springRate = v; solvedCache = null; syncHeaderAndFrame(); }
      });
      $('pk-pages').addEventListener('click', e => {
        const b = e.target.closest('[data-pk-pg]');
        if (!b) return;
        pageId = b.dataset.pkPg;
        syncHeaderAndFrame();
      });
      $('pk-play').addEventListener('click', () => {
        playing = !playing;
        $('pk-play').textContent = playing ? '❚❚ 暫停' : '▶ 播放';
        if (playing) { lastTs = 0; tick(); }
      });
      $('pk-slider').addEventListener('input', e => {
        playing = false;
        $('pk-play').textContent = '▶ 播放';
        pct = +e.target.value;
        drawAll();
      });

      // Photo-Cutout Controls
      $('pk-photo-toggle').addEventListener('click', () => {
        photoMode = !photoMode;
        $('pk-photo-toggle').classList.toggle('active', photoMode);
        $('pk-photo-bar').hidden = !photoMode;
        drawAll();
      });
      $('pk-photo-file').addEventListener('change', e => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        const img = new Image();
        img.onload = () => {
          photoImg = img;
          photoEditAnchors = true;
          playing = false;
          $('pk-play').textContent = '▶ 播放';
          $('pk-photo-lock').disabled = false;
          $('pk-photo-edit').disabled = false;
          drawAll();
        };
        img.src = URL.createObjectURL(f);
      });
      $('pk-photo-lock').addEventListener('click', () => {
        photoEditAnchors = false;
        playing = true;
        $('pk-play').textContent = '❚❚ 暫停';
        lastTs = 0;
        tick();
      });
      $('pk-photo-edit').addEventListener('click', () => {
        photoEditAnchors = true;
        playing = false;
        $('pk-play').textContent = '▶ 播放';
        drawAll();
      });

      // Drag anchors on uploaded photo
      const cv = $('pk-hero-canvas');
      cv.addEventListener('pointerdown', e => {
        if (!photoMode || !photoImg || !photoEditAnchors) return;
        const rect = cv.getBoundingClientRect();
        const mx = e.clientX - rect.left, my = e.clientY - rect.top;
        const W = cv.clientWidth, H = cv.clientHeight, pad = 16;
        const fit = Math.min((W - pad * 2) / photoImg.width, (H - pad * 2) / photoImg.height);
        const iw = photoImg.width * fit, ih = photoImg.height * fit;
        const ix = (W - iw) / 2, iy = (H - ih) / 2;
        for (const k in photoAnchors) {
          const px = ix + photoAnchors[k][0] * iw, py = iy + photoAnchors[k][1] * ih;
          if (Math.hypot(mx - px, my - py) < 16) {
            photoDragKey = k;
            cv.setPointerCapture(e.pointerId);
            break;
          }
        }
      });
      cv.addEventListener('pointermove', e => {
        if (!photoDragKey || !photoImg) return;
        const rect = cv.getBoundingClientRect();
        const mx = e.clientX - rect.left, my = e.clientY - rect.top;
        const W = cv.clientWidth, H = cv.clientHeight, pad = 16;
        const fit = Math.min((W - pad * 2) / photoImg.width, (H - pad * 2) / photoImg.height);
        const iw = photoImg.width * fit, ih = photoImg.height * fit;
        const ix = (W - iw) / 2, iy = (H - ih) / 2;
        photoAnchors[photoDragKey] = [
          Math.max(0.05, Math.min(0.95, (mx - ix) / iw)),
          Math.max(0.05, Math.min(0.95, (my - iy) / ih))
        ];
        drawAll();
      });
      cv.addEventListener('pointerup', () => { photoDragKey = null; });
    }

    syncHeaderAndFrame();
    if (playing && !rafId) { lastTs = 0; tick(); }
  }

  function syncHeaderAndFrame() {
    const res = getSolved(), b = res.bike;
    $('pk-brand').textContent = `${b.brand} · ${b.sub}`;
    const parts = b.name.split(' ');
    $('pk-title').innerHTML = `${parts[0]} <span>${parts.slice(1).join(' ')}</span>`;
    $('pk-trv-spec').textContent = `${b.rearT} / ${b.frontT} mm`;
    document.querySelectorAll('.pk-pg').forEach(el => el.classList.toggle('active', el.dataset.pkPg === pageId));
    drawAll();
  }

  function drawAll() {
    const root = $('view-pro');
    if (!root || root.hidden) return;
    const res = getSolved();
    const idx = Math.min(res.pts.length - 1, Math.max(0, Math.round(pct / 100 * (res.pts.length - 1))));
    const p = res.pts[idx];
    $('pk-wt-read').textContent = `${p.wt.toFixed(0)} mm`;
    $('pk-pct-read').textContent = `${Math.round(pct)}%`;
    $('pk-slider').value = Math.round(pct);
    drawHero($('pk-hero-canvas'), res, pct);
    renderPageBody(res, idx);
  }

  function tick(ts) {
    const root = $('view-pro');
    if (!playing || !root || root.hidden) { rafId = null; return; }
    if (lastTs) {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      phase += dt * 1.9;
      pct = (1 - Math.cos(phase)) * 50;
      drawAll();
    }
    lastTs = ts || performance.now();
    rafId = requestAnimationFrame(tick);
  }

  window.__proRender = renderUI;
})();
