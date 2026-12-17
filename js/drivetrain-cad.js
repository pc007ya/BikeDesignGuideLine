// Interactive 3D Drivetrain & Multi-Speed Clearance Envelope CAD Preview + ISO 10303-21 STEP (.stp) Exporter
// Coordinate System (mm): Origin (0,0,0) = BB Center | +X = Forward | +Y = Up | +Z = Drive Side (Right)
window.BIKE_GUIDE_DRIVETRAIN_CAD = (function () {
  const SPEED_SPECS = {
    12: { label: '12 速 (12s)', cogPitch: 3.55, chainW: 5.3, lockGap: 4.5, presets: [[10, 52], [10, 51], [10, 45], [11, 34], [10, 36]] },
    11: { label: '11 速 (11s)', cogPitch: 3.85, chainW: 5.6, lockGap: 4.7, presets: [[11, 50], [11, 46], [11, 42], [11, 34], [11, 30]] },
    10: { label: '10 速 (10s)', cogPitch: 3.95, chainW: 6.0, lockGap: 4.8, presets: [[11, 48], [11, 46], [11, 42], [11, 36], [11, 32]] },
    9:  { label: '9 速 (9s)',   cogPitch: 4.34, chainW: 6.7, lockGap: 4.8, presets: [[11, 46], [11, 36], [11, 32]] },
    8:  { label: '8 速 (8s)',   cogPitch: 4.80, chainW: 7.1, lockGap: 4.8, presets: [[11, 40], [11, 34], [11, 32]] },
    1:  { label: '單速 / 內變速 (1s)', cogPitch: 0, chainW: 8.6, lockGap: 0, presets: [[16, 16], [18, 18], [22, 22]] }
  };

  const state = {
    speeds: 12,
    cogMin: 10,
    cogMax: 52,
    old: 148,
    ringMode: '1x', // '1x' | '2x' | '3x'
    ring1: 34,      // Outer (or sole) chainring
    ring2: 26,      // Middle / Inner chainring
    ring3: 22,      // Innermost (3x only)
    chainline: 55.0,
    rc: 440,
    bbDrop: 0,
    viewMode: 'clearance', // 'assembly' | 'clearance'
    upperSlap: 12,
    lowerSlap: 15,
    latMargin: 3.0,
    radMargin: 2.5,
    // 3D camera spherical angles (deg)
    yaw: -36,
    pitch: 24,
    zoom: 1.0
  };

  const pitchR = t => 12.7 / (2 * Math.sin(Math.PI / Math.max(8, t)));
  const outerR = t => pitchR(t) + 2.8;

  // Compute exact 3D geometric parameters (all mm, BB = 0,0,0)
  function computeModel() {
    const sp = SPEED_SPECS[state.speeds] || SPEED_SPECS[12];
    const bbDrop = Math.max(-30, Math.min(90, +state.bbDrop || 0));
    const rc = Math.max(380, Math.min(520, +state.rc || 440));
    const rcX = Math.sqrt(Math.max(10000, rc * rc - bbDrop * bbDrop));
    const rearPos = [-rcX, bbDrop, 0];

    // Chainrings (array sorted outboard -> inboard)
    const cl = +state.chainline || 52;
    let rings = [];
    if (state.ringMode === '1x') {
      rings = [{ t: Math.max(20, +state.ring1 || 34), z: cl }];
    } else if (state.ringMode === '2x') {
      const t1 = Math.max(24, +state.ring1 || 50);
      const t2 = Math.max(20, Math.min(t1 - 4, +state.ring2 || 34));
      rings = [
        { t: t1, z: cl + 3.75 },
        { t: t2, z: cl - 3.75 }
      ];
    } else {
      const t1 = Math.max(30, +state.ring1 || 48);
      const t2 = Math.max(24, Math.min(t1 - 4, +state.ring2 || 36));
      const t3 = Math.max(20, Math.min(t2 - 4, +state.ring3 || 26));
      rings = [
        { t: t1, z: cl + 7.5 },
        { t: t2, z: cl },
        { t: t3, z: cl - 7.5 }
      ];
    }
    rings.forEach(r => { r.rp = pitchR(r.t); r.ro = outerR(r.t); });

    // Cassette cogs (array sorted outboard smallest -> inboard largest)
    const nCogs = state.speeds;
    const cMin = Math.max(9, Math.min(40, +state.cogMin || 10));
    const cMax = nCogs === 1 ? cMin : Math.max(cMin + 2, Math.min(60, +state.cogMax || 52));
    const zLock = (+state.old || 148) / 2;
    const zSmall = nCogs === 1 ? cl : zLock - sp.lockGap;
    const cogs = [];
    for (let i = 0; i < nCogs; i++) {
      const frac = nCogs === 1 ? 0 : i / (nCogs - 1);
      // Realistic geometric progression of cog teeth
      const t = nCogs === 1 ? cMin : Math.round(cMin * Math.pow(cMax / cMin, frac));
      const z = zSmall - i * sp.cogPitch;
      cogs.push({ i, t, z, rp: pitchR(t), ro: outerR(t) });
    }
    const zLarge = cogs[cogs.length - 1].z;
    const casCenterZ = (zSmall + zLarge) / 2;

    // Cross-chain angles
    const maxRing = rings[0], minRing = rings[rings.length - 1];
    const smallCog = cogs[0], largeCog = cogs[cogs.length - 1];
    const angIn = Math.atan2(Math.abs(minRing.z - zLarge), rcX) * 180 / Math.PI;
    const angOut = Math.atan2(Math.abs(maxRing.z - zSmall), rcX) * 180 / Math.PI;

    // 3D Swept Multi-Speed Clearance Envelope corners (mm)
    const halfCh = sp.chainW / 2;
    const latM = Math.max(0, +state.latMargin || 0);
    const radM = Math.max(0, +state.radMargin || 0);
    const upS = Math.max(0, +state.upperSlap || 0);
    const loS = Math.max(0, +state.lowerSlap || 0);

    const zFrontOut = maxRing.z + halfCh + latM;
    const zFrontIn = minRing.z - halfCh - latM;
    const zRearOut = zSmall + halfCh + latM;
    const zRearIn = zLarge - halfCh - latM;

    // Exact 6-point cross-sections for multi-speed swept clearance envelopes:
    // Gives FULL chain width (chainW + 2*latM) at BOTH largest cog (52T) and smallest cog (10T),
    // eliminating the zero-width knife edge on the largest cog while hugging the cassette cone!
    const wHalf = halfCh + latM;
    const zL_in = zLarge - wHalf, zL_out = Math.min(zSmall + wHalf, zLarge + wHalf);
    const zS_in = Math.max(zLarge - wHalf, zSmall - wHalf), zS_out = zSmall + wHalf;
    const zF_mid = (zFrontIn + zFrontOut) / 2;

    const upperPolyFront = [
      [0, minRing.rp - 4, zFrontIn],
      [0, maxRing.rp + upS, zFrontIn],
      [0, maxRing.rp + upS, zF_mid],
      [0, maxRing.rp + upS, zFrontOut],
      [0, minRing.rp - 4, zFrontOut],
      [0, minRing.rp - 4, zF_mid]
    ];
    const upperPolyRear = nCogs > 1 ? [
      [-rcX, bbDrop + largeCog.rp - 4, zL_in],
      [-rcX, bbDrop + largeCog.rp + upS, zL_in],
      [-rcX, bbDrop + largeCog.rp + upS, zL_out],
      [-rcX, bbDrop + smallCog.rp + upS, zS_out],
      [-rcX, bbDrop + smallCog.rp - 4, zS_out],
      [-rcX, bbDrop + smallCog.rp - 4, zS_in]
    ] : [
      [-rcX, bbDrop + smallCog.rp - 4, zRearIn],
      [-rcX, bbDrop + smallCog.rp + upS, zRearIn],
      [-rcX, bbDrop + smallCog.rp + upS, (zRearIn + zRearOut) / 2],
      [-rcX, bbDrop + smallCog.rp + upS, zRearOut],
      [-rcX, bbDrop + smallCog.rp - 4, zRearOut],
      [-rcX, bbDrop + smallCog.rp - 4, (zRearIn + zRearOut) / 2]
    ];

    const lowerPolyFront = [
      [0, -maxRing.rp - loS, zFrontIn],
      [0, -minRing.rp + 4, zFrontIn],
      [0, -minRing.rp + 4, zF_mid],
      [0, -minRing.rp + 4, zFrontOut],
      [0, -maxRing.rp - loS, zFrontOut],
      [0, -maxRing.rp - loS, zF_mid]
    ];
    const lowerPolyRear = nCogs > 1 ? [
      [-rcX, bbDrop - largeCog.rp - loS, zL_in],
      [-rcX, bbDrop - largeCog.rp + 4, zL_in],
      [-rcX, bbDrop - smallCog.rp + 4, zS_in],
      [-rcX, bbDrop - smallCog.rp + 4, zS_out],
      [-rcX, bbDrop - smallCog.rp - loS, zS_out],
      [-rcX, bbDrop - largeCog.rp - loS, zL_out]
    ] : [
      [-rcX, bbDrop - smallCog.rp - loS, zRearIn],
      [-rcX, bbDrop - smallCog.rp + 4, zRearIn],
      [-rcX, bbDrop - smallCog.rp + 4, (zRearIn + zRearOut) / 2],
      [-rcX, bbDrop - smallCog.rp + 4, zRearOut],
      [-rcX, bbDrop - smallCog.rp - loS, zRearOut],
      [-rcX, bbDrop - smallCog.rp - loS, (zRearIn + zRearOut) / 2]
    ];

    return {
      sp, rc, rcX, bbDrop, rearPos, zLock,
      rings, cogs, zSmall, zLarge, casCenterZ,
      angIn, angOut, halfCh, latM, radM, upS, loS,
      zFrontIn, zFrontOut, zRearIn, zRearOut,
      upperEnv: { front: upperPolyFront, rear: upperPolyRear },
      lowerEnv: { front: lowerPolyFront, rear: lowerPolyRear }
    };
  }

  // =========================================================================
  // MESH BUILDER (shared by 3D Canvas Preview, STEP AP214, and STL Exporter)
  // Every solid is a watertight closed triangle mesh with outward normals!
  // =========================================================================
  // Guarantee positive signed volume and outward-pointing normals on every closed mesh
  function ensureOutwardMesh(verts, tris) {
    let vol6 = 0;
    for (const [i0, i1, i2] of tris) {
      const a = verts[i0], b = verts[i1], c = verts[i2];
      vol6 += a[0] * (b[1] * c[2] - b[2] * c[1])
            + a[1] * (b[2] * c[0] - b[0] * c[2])
            + a[2] * (b[0] * c[1] - b[1] * c[0]);
    }
    if (vol6 < 0) {
      return tris.map(([a, b, c]) => [a, c, b]);
    }
    return tris;
  }

  function makeCylinderSolid(name, cx, cy, z0, z1, radius, segs, color, alpha) {
    const verts = [];
    const tris = [];
    const zMin = Math.min(z0, z1), zMax = Math.max(z0, z1);
    const c0 = 0, c1 = 1;
    verts.push([cx, cy, zMin], [cx, cy, zMax]);
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const x = cx + radius * Math.cos(a), y = cy + radius * Math.sin(a);
      verts.push([x, y, zMin]); // 2 + 2*i
      verts.push([x, y, zMax]); // 3 + 2*i
    }
    for (let i = 0; i < segs; i++) {
      const n = (i + 1) % segs;
      const b0 = 2 + 2 * i, t0 = 3 + 2 * i;
      const b1 = 2 + 2 * n, t1 = 3 + 2 * n;
      tris.push([c0, b1, b0]);
      tris.push([c1, t0, t1]);
      tris.push([b0, b1, t1]);
      tris.push([b0, t1, t0]);
    }
    return { name, verts, tris: ensureOutwardMesh(verts, tris), color, alpha };
  }

  // Loft a watertight closed solid between two N-vertex convex polygons (front at +X, rear at -X)
  // Caps fan from each polygon's interior centroid so collinear edges never create zero-area triangles.
  function makeLoftSolid(name, frontPts, rearPts, color, alpha) {
    const n = frontPts.length;
    const avg = pts => [
      pts.reduce((s, p) => s + p[0], 0) / pts.length,
      pts.reduce((s, p) => s + p[1], 0) / pts.length,
      pts.reduce((s, p) => s + p[2], 0) / pts.length
    ];
    const cF = 2 * n, cR = 2 * n + 1;
    const verts = [...frontPts, ...rearPts, avg(frontPts), avg(rearPts)];
    const tris = [];
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      // Front cap
      tris.push([cF, i, j]);
      // Rear cap (reversed winding)
      tris.push([cR, n + j, n + i]);
      // Side walls
      tris.push([i, n + i, n + j]);
      tris.push([i, n + j, j]);
    }
    return { name, verts, tris: ensureOutwardMesh(verts, tris), color, alpha };
  }

  function makeHexSolid(name, h, color, alpha) {
    const front = [h.fInBot, h.fInTop, h.fOutTop, h.fOutBot];
    const rear = [h.rInBot, h.rInTop, h.rOutTop, h.rOutBot];
    return makeLoftSolid(name, front, rear, color, alpha);
  }

  function makeChainRunSolid(name, x0, y0, z0, x1, y1, z1, hThick, wThick, color, alpha) {
    const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy) || 1;
    let nx = -dy / len * (hThick / 2), ny = dx / len * (hThick / 2);
    if (ny < 0) { nx = -nx; ny = -ny; }
    const hz = wThick / 2;
    return makeHexSolid(name, {
      fInBot:  [x0 - nx, y0 - ny, z0 - hz],
      fOutBot: [x0 - nx, y0 - ny, z0 + hz],
      fOutTop: [x0 + nx, y0 + ny, z0 + hz],
      fInTop:  [x0 + nx, y0 + ny, z0 - hz],
      rInBot:  [x1 - nx, y1 - ny, z1 - hz],
      rOutBot: [x1 - nx, y1 - ny, z1 + hz],
      rOutTop: [x1 + nx, y1 + ny, z1 + hz],
      rInTop:  [x1 + nx, y1 + ny, z1 - hz]
    }, color, alpha);
  }

  function buildSolids(m, mode) {
    const solids = [];
    const segs = 28;
    const isClr = mode === 'clearance';

    // Reference BB & Rear Hub Axle cylinders (subtle visual + datum in CAD)
    solids.push(makeCylinderSolid('BB_Shell_Ref', 0, 0, -36.5, 36.5, 20, 18, '#475569', 0.35));
    solids.push(makeCylinderSolid('Rear_Hub_OLD', -m.rcX, m.bbDrop, -m.zLock, m.zLock, 12, 18, '#64748b', 0.4));

    // Chainrings
    m.rings.forEach((r, idx) => {
      const thick = isClr ? (3.5 + m.latM * 2) : 3.2;
      const rad = r.ro + (isClr ? m.radM : 0);
      solids.push(makeCylinderSolid(
        `Chainring_${idx + 1}_${r.t}T`,
        0, 0, r.z - thick / 2, r.z + thick / 2, rad, segs,
        isClr ? '#f97316' : '#f59e0b', isClr ? 0.55 : 0.88
      ));
    });

    // Cassette cogs
    m.cogs.forEach(c => {
      const thick = isClr ? Math.max(m.sp.cogPitch, 3.8) : 2.0;
      const rad = c.ro + (isClr ? m.radM : 0);
      solids.push(makeCylinderSolid(
        `Cassette_Cog_${c.t}T`,
        -m.rcX, m.bbDrop, c.z - thick / 2, c.z + thick / 2, rad, segs,
        isClr ? '#38bdf8' : '#94a3b8', isClr ? 0.45 : 0.88
      ));
    });

    if (isClr) {
      // Full 3D Multi-Speed Chain Spatial Clearance Envelopes (Upper & Lower, full width at largest cog!)
      solids.push(makeLoftSolid('Chain_Upper_Clearance_Envelope', m.upperEnv.front, m.upperEnv.rear, '#ef4444', 0.36));
      solids.push(makeLoftSolid('Chain_Lower_Clearance_Envelope', m.lowerEnv.front, m.lowerEnv.rear, '#ec4899', 0.32));
    } else {
      // Assembly preview: show extreme Outer-Gear & Inner-Gear chain runs
      const rOut = m.rings[0], rIn = m.rings[m.rings.length - 1];
      const cSmall = m.cogs[0], cLarge = m.cogs[m.cogs.length - 1];
      solids.push(makeChainRunSolid('Chain_Outer_Upper', 0, rOut.rp, rOut.z, -m.rcX, m.bbDrop + cSmall.rp, cSmall.z, 8.5, m.sp.chainW, '#facc15', 0.92));
      solids.push(makeChainRunSolid('Chain_Outer_Lower', 0, -rOut.rp, rOut.z, -m.rcX, m.bbDrop - cSmall.rp, cSmall.z, 8.5, m.sp.chainW, '#eab308', 0.85));
      if (m.cogs.length > 1) {
        solids.push(makeChainRunSolid('Chain_Inner_Upper', 0, rIn.rp, rIn.z, -m.rcX, m.bbDrop + cLarge.rp, cLarge.z, 8.5, m.sp.chainW, '#34d399', 0.88));
        solids.push(makeChainRunSolid('Chain_Inner_Lower', 0, -rIn.rp, rIn.z, -m.rcX, m.bbDrop - cLarge.rp, cLarge.z, 8.5, m.sp.chainW, '#10b981', 0.80));
      }
    }
    return solids;
  }

  // =========================================================================
  // ISO 10303-21 STEP AP214 (.stp) SOLID B-REP EXPORTER (100% Pure Client JS)
  // Always emits valid STEP REAL literals (with decimal point) & outward B-Rep!
  // =========================================================================
  function fmt(n) {
    const v = Math.abs(n) < 1e-7 ? 0 : n;
    const s = v.toFixed(4).replace(/0+$/, '');
    return s.endsWith('.') ? s + '0' : s;
  }

  function generateSTEP(m, mode) {
    const solids = buildSolids(m, mode);
    let id = 1;
    const lines = [];
    const add = str => { const cur = id++; lines.push(`#${cur}=${str};`); return cur; };

    const now = new Date().toISOString().slice(0, 19);
    const fname = `BikeDrivetrain_${state.speeds}s_${state.cogMin}-${state.cogMax}T_OLD${state.old}_CL${state.chainline}_RC${state.rc}_${mode}.stp`;

    const appCtx = add(`APPLICATION_CONTEXT('automotive_design')`);
    add(`APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,#${appCtx})`);
    const prodCtx = add(`PRODUCT_CONTEXT('',#${appCtx},'mechanical')`);
    const prod = add(`PRODUCT('${fname}','${fname}','Generated by BikeDesignGuideLine',(#${prodCtx}))`);
    add(`PRODUCT_RELATED_PRODUCT_CATEGORY('part','',(#${prod}))`);
    const pdf = add(`PRODUCT_DEFINITION_FORMATION('','',#${prod})`);
    const pdCtx = add(`PRODUCT_DEFINITION_CONTEXT('part definition',#${appCtx},'design')`);
    const pd = add(`PRODUCT_DEFINITION('design','',#${pdf},#${pdCtx})`);
    const pds = add(`PRODUCT_DEFINITION_SHAPE('','',#${pd})`);

    // Units: millimetres + radians + steradians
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
    for (const s of solids) {
      const vIds = s.verts.map(v => {
        const cp = add(`CARTESIAN_POINT('',(${fmt(v[0])},${fmt(v[1])},${fmt(v[2])}))`);
        return add(`VERTEX_POINT('',#${cp})`);
      });

      const edgeMap = new Map();
      const getOrientedEdge = (i1, i2) => {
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

      const faceIds = [];
      for (const [i0, i1, i2] of s.tris) {
        const p0 = s.verts[i0], p1 = s.verts[i1], p2 = s.verts[i2];
        const ux = p1[0] - p0[0], uy = p1[1] - p0[1], uz = p1[2] - p0[2];
        const vx = p2[0] - p0[0], vy = p2[1] - p0[1], vz = p2[2] - p0[2];
        const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
        const nLen = Math.hypot(nx, ny, nz);
        if (nLen < 1e-6) continue;
        const uLenV = Math.hypot(ux, uy, uz) || 1;
        const fp = add(`CARTESIAN_POINT('',(${fmt(p0[0])},${fmt(p0[1])},${fmt(p0[2])}))`);
        const fNorm = add(`DIRECTION('',(${fmt(nx / nLen)},${fmt(ny / nLen)},${fmt(nz / nLen)}))`);
        const fRef = add(`DIRECTION('',(${fmt(ux / uLenV)},${fmt(uy / uLenV)},${fmt(uz / uLenV)}))`);
        const fAxis = add(`AXIS2_PLACEMENT_3D('',#${fp},#${fNorm},#${fRef})`);
        const plane = add(`PLANE('',#${fAxis})`);

        const oe0 = getOrientedEdge(i0, i1);
        const oe1 = getOrientedEdge(i1, i2);
        const oe2 = getOrientedEdge(i2, i0);
        const loop = add(`EDGE_LOOP('',(#${oe0},#${oe1},#${oe2}))`);
        const bound = add(`FACE_OUTER_BOUND('',#${loop},.T.)`);
        faceIds.push(add(`ADVANCED_FACE('',(#${bound}),#${plane},.T.)`));
      }

      const shell = add(`CLOSED_SHELL('${s.name}',(${faceIds.map(f => '#' + f).join(',')}))`);
      brepIds.push(add(`MANIFOLD_SOLID_BREP('${s.name}',#${shell})`));
    }

    const shapeRep = add(`ADVANCED_BREP_SHAPE_REPRESENTATION('${fname}',(#${rootPlacement},${brepIds.map(b => '#' + b).join(',')}),#${geomCtx})`);
    add(`SHAPE_DEFINITION_REPRESENTATION(#${pds},#${shapeRep})`);

    return {
      filename: fname,
      content: [
        'ISO-10303-21;',
        'HEADER;',
        `FILE_DESCRIPTION(('BikeDesignGuideLine Drivetrain 3D CAD (${mode})'),'2;1');`,
        `FILE_NAME('${fname}','${now}',('BikeDesignGuideLine'),('R&D Spec Manual'),'Pure-JS STEP AP214 Generator','BikeDesignGuideLine','');`,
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
    const solids = buildSolids(m, mode);
    const fname = `BikeDrivetrain_${state.speeds}s_${state.cogMin}-${state.cogMax}T_OLD${state.old}_CL${state.chainline}_RC${state.rc}_${mode}.stl`;
    const out = ['solid BikeDrivetrain'];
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
    out.push('endsolid BikeDrivetrain');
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
  // INTERACTIVE 3D CANVAS RENDERER (Zero-Dependency Painter's Algorithm + Lighting)
  // =========================================================================
  function hexToRgb(hex) {
    const n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function draw3D(canvas, m) {
    if (!canvas) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = canvas.clientWidth || 720;
    const H = canvas.clientHeight || 400;
    if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Dark CAD viewport background + subtle grid
    ctx.fillStyle = '#0b1120';
    ctx.fillRect(0, 0, W, H);

    const cyaw = Math.cos(state.yaw * Math.PI / 180), syaw = Math.sin(state.yaw * Math.PI / 180);
    const cp = Math.cos(state.pitch * Math.PI / 180), sp = Math.sin(state.pitch * Math.PI / 180);
    const center = [-m.rcX * 0.45, m.bbDrop * 0.3, m.casCenterZ * 0.5];
    const scale = Math.min(W, H) / 520 * state.zoom;

    const proj = pt => {
      const x = pt[0] - center[0], y = pt[1] - center[1], z = pt[2] - center[2];
      // Rotate around Y (yaw), then around X (pitch)
      const x1 = x * cyaw + z * syaw;
      const z1 = -x * syaw + z * cyaw;
      const y2 = y * cp - z1 * sp;
      const z2 = y * sp + z1 * cp;
      return [W / 2 + x1 * scale, H / 2 - y2 * scale, z2];
    };

    // Draw reference axes (Frame Centerline Z=0, Rear Axle, BB)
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

    // Frame Centerline (Z = 0)
    drawSeg([-m.rcX - 90, 0, 0], [110, 0, 0], '#475569', 1.4, [6, 4]);
    // Rear Axle line
    drawSeg([-m.rcX, m.bbDrop, -m.zLock - 15], [-m.rcX, m.bbDrop, m.zLock + 15], '#94a3b8', 2.0, null);
    // BB Axis line
    drawSeg([0, 0, -55], [0, 0, m.chainline + 30], '#94a3b8', 2.0, null);

    // Collect all triangles from solids and depth-sort (painter's algorithm)
    const solids = buildSolids(m, state.viewMode);
    const faces = [];
    const lightDir = [0.45, 0.72, 0.52];

    for (const s of solids) {
      const rgb = hexToRgb(s.color);
      const pVerts = s.verts.map(proj);
      for (const [i0, i1, i2] of s.tris) {
        const a = s.verts[i0], b = s.verts[i1], c = s.verts[i2];
        const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
        const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
        const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
        const nLen = Math.hypot(nx, ny, nz) || 1;
        const ndotl = Math.abs((nx * lightDir[0] + ny * lightDir[1] + nz * lightDir[2]) / nLen);
        const shade = 0.42 + 0.58 * ndotl;
        const pa = pVerts[i0], pb = pVerts[i1], pc = pVerts[i2];
        const zAvg = (pa[2] + pb[2] + pc[2]) / 3;
        faces.push({
          pa, pb, pc, zAvg, alpha: s.alpha,
          fill: `rgba(${Math.round(rgb[0] * shade)},${Math.round(rgb[1] * shade)},${Math.round(rgb[2] * shade)},${s.alpha})`,
          stroke: s.alpha < 0.5 ? `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.35)` : `rgba(15,23,42,0.22)`
        });
      }
    }

    faces.sort((a, b) => a.zAvg - b.zAvg);
    for (const f of faces) {
      ctx.beginPath();
      ctx.moveTo(f.pa[0], f.pa[1]);
      ctx.lineTo(f.pb[0], f.pb[1]);
      ctx.lineTo(f.pc[0], f.pc[1]);
      ctx.closePath();
      ctx.fillStyle = f.fill;
      ctx.fill();
      ctx.strokeStyle = f.stroke;
      ctx.lineWidth = 0.6;
      ctx.stroke();
    }

    // Draw crisp wireframe outline of the Clearance Envelope when in clearance mode
    if (state.viewMode === 'clearance') {
      const drawLoftWire = (env, col) => {
        const n = env.front.length;
        for (let i = 0; i < n; i++) {
          const j = (i + 1) % n;
          drawSeg(env.front[i], env.front[j], col, 1.5, null);
          drawSeg(env.rear[i], env.rear[j], col, 1.5, null);
          drawSeg(env.front[i], env.rear[i], col, 1.5, null);
        }
      };
      drawLoftWire(m.upperEnv, '#f87171');
      drawLoftWire(m.lowerEnv, '#f472b6');
    }

    // Labels in 3D space
    const drawLabel = (pt, text, col) => {
      const p = proj(pt);
      ctx.fillStyle = col;
      ctx.font = '700 11px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillText(text, p[0] + 6, p[1] - 4);
    };
    drawLabel([0, 0, -40], 'BB (0,0,0)', '#e2e8f0');
    drawLabel([-m.rcX, m.bbDrop, -m.zLock - 8], `Rear Axle (OLD ${state.old})`, '#94a3b8');
    drawLabel([0, m.rings[0].ro + 16, m.chainline], `CL ${m.chainline || state.chainline}mm`, '#facc15');
    drawLabel([-m.rcX * 0.5, m.rings[0].rp + 28, m.zRearOut + 8], `RC ${state.rc}mm`, '#38bdf8');

    // Bottom HUD
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 11px sans-serif';
    ctx.fillText(
      `拖曳旋轉 3D · 滾輪縮放 | 模式：${state.viewMode === 'clearance' ? '間隙包絡體 (Clearance Mode)' : '實體組件 (Assembly)'} | 座標原點 BB = (0,0,0) mm`,
      12, H - 12
    );
  }

  // =========================================================================
  // UI RENDER & BINDINGS
  // =========================================================================
  function render(mountEl) {
    if (!mountEl) return;
    const sp = SPEED_SPECS[state.speeds] || SPEED_SPECS[12];
    const m = computeModel();

    mountEl.innerHTML = `
      <style>
        .cad-grid{display:grid;grid-template-columns:minmax(290px,360px) minmax(0,1fr);gap:16px;align-items:start;}
        .cad-ctrl-box{background:var(--bg-subtle);border:1px solid var(--border-subtle);border-radius:10px;padding:12px 14px;display:grid;gap:10px;}
        .cad-f{display:grid;gap:4px;}
        .cad-f label{font-size:0.78rem;font-weight:700;color:var(--text-primary);display:flex;justify-content:space-between;align-items:center;}
        .cad-f-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;}
        .cad-f-row3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;}
        .cad-inp{width:100%;padding:6px 8px;border-radius:6px;border:1px solid var(--border-strong);background:var(--bg-surface);color:var(--text-primary);font-size:0.82rem;font-family:var(--font-mono);}
        .cad-vp-wrap{display:flex;flex-direction:column;gap:10px;}
        .cad-canvas{width:100%;height:420px;border-radius:10px;border:1px solid #1e293b;cursor:grab;display:block;touch-action:none;}
        .cad-canvas:active{cursor:grabbing;}
        .cad-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;}
        .cad-kpi{background:var(--bg-subtle);border:1px solid var(--border-subtle);border-radius:8px;padding:8px 10px;}
        .cad-kpi small{display:block;font-size:0.7rem;color:var(--text-muted);}
        .cad-kpi b{font-size:0.9rem;color:var(--text-primary);font-family:var(--font-mono);}
        @media(max-width:960px){.cad-grid{grid-template-columns:1fr;}.cad-kpis{grid-template-columns:repeat(2,minmax(0,1fr));}}
      </style>
      <div class="surface surface-pad">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:12px;">
          <div>
            <div class="section-kicker" style="margin-bottom:2px;">3D DRIVETRAIN CAD GENERATOR · STEP AP214 EXPORT</div>
            <div class="sub-heading" style="margin:0;">傳動空間包絡體 3D 預覽與 STEP (.stp) 下載工具（Clearance Mode）</div>
            <p style="font-size:0.82rem;color:var(--text-secondary);margin:4px 0 0;">選擇飛輪速別、齒數、O.L.D.、大盤盤數／齒數、Chainline 與 RC 長度，即時建立 3D 實體或「多速飛輪鏈條完整空間包絡體」，並直接匯出標準 ISO 10303-21 STEP (.stp) 供 SolidWorks / Creo / NX / CATIA 干涉檢核。</p>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="icon-btn" data-cad-mode="clearance" style="${state.viewMode === 'clearance' ? 'background:#ef4444;color:#fff;border-color:#ef4444;font-weight:700;' : ''}">★ 間隙包絡體 (Clearance Mode)</button>
            <button type="button" class="icon-btn" data-cad-mode="assembly" style="${state.viewMode === 'assembly' ? 'background:var(--accent-primary);color:#fff;border-color:var(--accent-primary);font-weight:700;' : ''}">實體組件預覽 (Assembly)</button>
          </div>
        </div>

        <div class="cad-grid">
          <div class="cad-ctrl-box">
            <div class="cad-f-row">
              <div class="cad-f">
                <label>飛輪速別</label>
                <select class="cad-inp" id="cad-speeds">
                  ${[12, 11, 10, 9, 8, 1].map(v => `<option value="${v}" ${state.speeds === v ? 'selected' : ''}>${SPEED_SPECS[v].label}</option>`).join('')}
                </select>
              </div>
              <div class="cad-f">
                <label>後花鼓 O.L.D. (mm)</label>
                <select class="cad-inp" id="cad-old">
                  ${[135, 142, 148, 157].map(v => `<option value="${v}" ${state.old === v ? 'selected' : ''}>${v} mm${v === 148 ? ' (Boost)' : v === 142 ? ' (Road/XC)' : v === 157 ? ' (SuperBoost)' : ' (QR)'}</option>`).join('')}
                </select>
              </div>
            </div>

            <div class="cad-f">
              <label>飛輪齒數範圍 (Min–Max T) <span class="mono" style="font-weight:500;color:var(--text-muted);">速別預設：${sp.presets.map(p => `${p[0]}-${p[1]}T`).slice(0, 3).join(' / ')}</span></label>
              <div class="cad-f-row">
                <input type="number" class="cad-inp" id="cad-cmin" min="9" max="36" value="${state.cogMin}" aria-label="最小飛輪齒數">
                <input type="number" class="cad-inp" id="cad-cmax" min="10" max="60" value="${state.cogMax}" ${state.speeds === 1 ? 'disabled' : ''} aria-label="最大飛輪齒數">
              </div>
              <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:3px;">
                ${sp.presets.map(p => `<button type="button" class="icon-btn" data-cad-cpreset="${p[0]}_${p[1]}" style="font-size:0.7rem;padding:2px 6px;">${p[0]}–${p[1]}T</button>`).join('')}
              </div>
            </div>

            <div class="cad-f">
              <label>大盤配置 (1x / 2x / 3x)</label>
              <div style="display:flex;gap:6px;">
                ${['1x', '2x', '3x'].map(rm => `<button type="button" class="icon-btn" data-cad-rmode="${rm}" style="flex:1;justify-content:center;font-size:0.78rem;${state.ringMode === rm ? 'background:var(--accent-primary);color:#fff;border-color:var(--accent-primary);font-weight:700;' : ''}">${rm === '1x' ? '單盤 1x' : rm === '2x' ? '雙盤 2x' : '三盤 3x'}</button>`).join('')}
              </div>
              <div class="${state.ringMode === '3x' ? 'cad-f-row3' : state.ringMode === '2x' ? 'cad-f-row' : ''}" style="margin-top:5px;">
                <input type="number" class="cad-inp" id="cad-r1" min="22" max="60" value="${state.ring1}" title="外盤／單盤齒數">
                ${state.ringMode !== '1x' ? `<input type="number" class="cad-inp" id="cad-r2" min="20" max="50" value="${state.ring2}" title="中盤／內盤齒數">` : ''}
                ${state.ringMode === '3x' ? `<input type="number" class="cad-inp" id="cad-r3" min="20" max="40" value="${state.ring3}" title="最內盤齒數">` : ''}
              </div>
            </div>

            <div class="cad-f-row3">
              <div class="cad-f">
                <label>Chainline (mm)</label>
                <input type="number" class="cad-inp" id="cad-cl" step="0.5" min="40" max="62" value="${state.chainline}">
              </div>
              <div class="cad-f">
                <label>RC 長度 (mm)</label>
                <input type="number" class="cad-inp" id="cad-rc" step="1" min="385" max="520" value="${state.rc}">
              </div>
              <div class="cad-f">
                <label>BB Drop (mm)</label>
                <input type="number" class="cad-inp" id="cad-drop" step="1" min="-20" max="85" value="${state.bbDrop}">
              </div>
            </div>

            ${state.viewMode === 'clearance' ? `
              <div style="border-top:1px solid var(--border-subtle);padding-top:8px;">
                <div style="font-size:0.74rem;font-weight:700;color:#ef4444;margin-bottom:6px;">Clearance Mode 動態包絡餘量 (mm)</div>
                <div class="cad-f-row3">
                  <div class="cad-f"><label>上鏈甩動</label><input type="number" class="cad-inp" id="cad-ups" min="0" max="30" value="${state.upperSlap}"></div>
                  <div class="cad-f"><label>下鏈甩動</label><input type="number" class="cad-inp" id="cad-los" min="0" max="35" value="${state.lowerSlap}"></div>
                  <div class="cad-f"><label>側向餘量</label><input type="number" class="cad-inp" id="cad-lat" step="0.5" min="0" max="10" value="${state.latMargin}"></div>
                </div>
              </div>
            ` : ''}

            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;">
              <button type="button" class="btn-primary" id="cad-dl-stp" style="flex:1;justify-content:center;font-size:0.82rem;">⬇ 下載 STEP (.stp)</button>
              <button type="button" class="icon-btn" id="cad-dl-stl" style="font-size:0.8rem;">⬇ 下載 .STL</button>
            </div>
            <div style="font-size:0.72rem;color:var(--text-muted);line-height:1.45;">
              匯出格式為標準 ISO 10303-21 STEP AP214 封閉實體 (MANIFOLD_SOLID_BREP)，可直接匯入 SolidWorks / Creo / Siemens NX / CATIA / Onshape（Parasolid .x_t 為專有格式，實務上建議直接以 .stp 匯入）。
            </div>
          </div>

          <div class="cad-vp-wrap">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
              <div style="display:flex;gap:5px;flex-wrap:wrap;">
                <button type="button" class="icon-btn" data-cad-cam="iso" style="font-size:0.74rem;padding:4px 8px;">ISO 等角</button>
                <button type="button" class="icon-btn" data-cad-cam="top" style="font-size:0.74rem;padding:4px 8px;">Top 上視 (Chainline)</button>
                <button type="button" class="icon-btn" data-cad-cam="side" style="font-size:0.74rem;padding:4px 8px;">Side 側視 (RC/包絡)</button>
                <button type="button" class="icon-btn" data-cad-cam="rear" style="font-size:0.74rem;padding:4px 8px;">Rear 後視 (飛輪楔形)</button>
              </div>
              <div style="display:flex;gap:4px;">
                <button type="button" class="icon-btn" data-cad-zoom="1.2" style="font-size:0.76rem;padding:4px 8px;">＋</button>
                <button type="button" class="icon-btn" data-cad-zoom="0.83" style="font-size:0.76rem;padding:4px 8px;">－</button>
              </div>
            </div>

            <canvas class="cad-canvas" id="cad-canvas"></canvas>

            <div class="cad-kpis">
              <div class="cad-kpi"><small>飛輪 Z 範圍 (最內 → 最外)</small><b>${m.zLarge.toFixed(1)} → ${m.zSmall.toFixed(1)} mm</b></div>
              <div class="cad-kpi"><small>飛輪中心 / 大盤 CL</small><b>${m.casCenterZ.toFixed(1)} / ${state.chainline.toFixed(1)} mm</b></div>
              <div class="cad-kpi"><small>包絡體 Z 寬度 (後端)</small><b>${m.zRearIn.toFixed(1)} → ${m.zRearOut.toFixed(1)} mm</b></div>
              <div class="cad-kpi"><small>最大斜鏈角 (內 / 外)</small><b>${m.angIn.toFixed(1)}° / ${m.angOut.toFixed(1)}°</b></div>
            </div>
          </div>
        </div>
      </div>
    `;

    const canvas = mountEl.querySelector('#cad-canvas');
    draw3D(canvas, m);

    // Drag to orbit 3D viewport
    let dragging = false, lx = 0, ly = 0;
    canvas.addEventListener('pointerdown', e => {
      dragging = true; lx = e.clientX; ly = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', e => {
      if (!dragging) return;
      state.yaw += (e.clientX - lx) * 0.55;
      state.pitch = Math.max(-89, Math.min(89, state.pitch + (e.clientY - ly) * 0.55));
      lx = e.clientX; ly = e.clientY;
      draw3D(canvas, computeModel());
    });
    canvas.addEventListener('pointerup', () => { dragging = false; });
    canvas.addEventListener('wheel', e => {
      e.preventDefault();
      state.zoom = Math.max(0.45, Math.min(2.6, state.zoom * (e.deltaY < 0 ? 1.1 : 0.91)));
      draw3D(canvas, computeModel());
    }, { passive: false });

    // Bind controls
    const bind = (id, fn) => {
      const el = mountEl.querySelector(id);
      if (el) el.addEventListener('change', e => { fn(e.target.value); render(mountEl); });
    };
    bind('#cad-speeds', v => {
      state.speeds = +v;
      const p0 = SPEED_SPECS[state.speeds].presets[0];
      state.cogMin = p0[0]; state.cogMax = p0[1];
    });
    bind('#cad-old', v => {
      state.old = +v;
      if (state.old === 148 && state.chainline < 50) state.chainline = 52;
      if (state.old === 142 && state.chainline > 50) state.chainline = 47.5;
      if (state.old === 157 && state.chainline < 55) state.chainline = 56.5;
    });
    bind('#cad-cmin', v => { state.cogMin = +v; });
    bind('#cad-cmax', v => { state.cogMax = +v; });
    bind('#cad-r1', v => { state.ring1 = +v; });
    bind('#cad-r2', v => { state.ring2 = +v; });
    bind('#cad-r3', v => { state.ring3 = +v; });
    bind('#cad-cl', v => { state.chainline = +v; });
    bind('#cad-rc', v => { state.rc = +v; });
    bind('#cad-drop', v => { state.bbDrop = +v; });
    bind('#cad-ups', v => { state.upperSlap = +v; });
    bind('#cad-los', v => { state.lowerSlap = +v; });
    bind('#cad-lat', v => { state.latMargin = +v; });

    mountEl.querySelectorAll('[data-cad-mode]').forEach(b => b.addEventListener('click', () => {
      state.viewMode = b.dataset.cadMode; render(mountEl);
    }));
    mountEl.querySelectorAll('[data-cad-rmode]').forEach(b => b.addEventListener('click', () => {
      state.ringMode = b.dataset.cadRmode;
      if (state.ringMode === '2x') { state.ring1 = 50; state.ring2 = 34; }
      if (state.ringMode === '3x') { state.ring1 = 48; state.ring2 = 36; state.ring3 = 26; }
      render(mountEl);
    }));
    mountEl.querySelectorAll('[data-cad-cpreset]').forEach(b => b.addEventListener('click', () => {
      const [a, c] = b.dataset.cadCpreset.split('_').map(Number);
      state.cogMin = a; state.cogMax = c; render(mountEl);
    }));
    mountEl.querySelectorAll('[data-cad-cam]').forEach(b => b.addEventListener('click', () => {
      const c = b.dataset.cadCam;
      if (c === 'iso') { state.yaw = -36; state.pitch = 24; }
      if (c === 'top') { state.yaw = 0; state.pitch = 89; }
      if (c === 'side') { state.yaw = 0; state.pitch = 0; }
      if (c === 'rear') { state.yaw = 90; state.pitch = 6; }
      draw3D(canvas, computeModel());
    }));
    mountEl.querySelectorAll('[data-cad-zoom]').forEach(b => b.addEventListener('click', () => {
      state.zoom = Math.max(0.45, Math.min(2.6, state.zoom * +b.dataset.cadZoom));
      draw3D(canvas, computeModel());
    }));

    mountEl.querySelector('#cad-dl-stp').addEventListener('click', () => {
      const stp = generateSTEP(computeModel(), state.viewMode);
      triggerDownload(stp.filename, stp.content, 'application/step;charset=utf-8');
    });
    mountEl.querySelector('#cad-dl-stl').addEventListener('click', () => {
      const stl = generateSTL(computeModel(), state.viewMode);
      triggerDownload(stl.filename, stl.content, 'model/stl;charset=utf-8');
    });
  }

  return { render, computeModel, generateSTEP, generateSTL };
})();
