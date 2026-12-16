// Interactive Foolproof E-Bike Compatibility Configurator & Live Wired/Wireless SVG Diagram
// Covers Shimano (Gen 2 SD300 & Gen 1 SD50), Bosch Smart System (BES3), and DJI Avinox (M2S/M2/M1).
window.BIKE_GUIDE_EBIKE_CFG = (function () {
  const state = {
    brand: 'shimano',
    shimano: {
      motor: 'DU-EP801',
      display: 'SC-EN610',
      remote: 'SW-EN600-L',
      di2: true,
      lights: false,
      garmin: false
    },
    bosch: {
      motor: 'CX5',
      brc: 'BRC3100',
      display: 'KIOX300',
      miniRemote: true,
      bcm: true,
      rimMagnet: true,
      lights: false,
      abs: false
    },
    avinox: {
      motor: 'M2S',
      battery: 'FP700',
      display: 'DP100',
      extA: 'AXS',
      extB: 'LIGHT',
      bleAcc: true
    }
  };

  // =========================================================================
  // 1. SHIMANO FOOLPROOF ENGINE
  // =========================================================================
  const SH_MOTORS = [
    { id: 'DU-EP801', label: 'DU-EP801 (85 Nm · 鎂殼)', gen: 2, cable: 'EW-SD300 (Ø2.4mm)' },
    { id: 'DU-EP600', label: 'DU-EP600 (85 Nm · 鋁殼)', gen: 2, cable: 'EW-SD300 (Ø2.4mm)' },
    { id: 'DU-EP500', label: 'DU-EP500 (60 Nm · 通勤/越野)', gen: 2, cable: 'EW-SD300 (Ø2.4mm)' },
    { id: 'DU-E6100', label: 'DU-E6100 / E5100 (一代 · SD50)', gen: 1, cable: 'EW-SD50 (Ø5.1mm)' }
  ];
  const SH_DISPLAYS = [
    { id: 'SC-EN610', label: 'SC-EN610 (2.8" 中置彩屏)', gen: 2, hasPwr: false, hasBle: false },
    { id: 'SC-EN600', label: 'SC-EN600 (1.4" 整合螢幕)', gen: 2, hasPwr: false, hasBle: false },
    { id: 'SC-EM800', label: 'SC-EM800 (1.6" 緊湊彩屏 · 內建無線)', gen: 2, hasPwr: false, hasBle: true },
    { id: 'NONE', label: '無螢幕（極簡 / 連 Garmin 碼錶）', gen: 2, hasPwr: false, hasBle: false },
    { id: 'SC-E6100', label: 'SC-E6100 (一代中置 · 含無線)', gen: 1, hasPwr: true, hasBle: true },
    { id: 'SC-E5000', label: 'SC-E5000 (一代整合左手開關)', gen: 1, hasPwr: true, hasBle: false }
  ];
  const SH_REMOTES = [
    { id: 'SW-EN600-L', label: 'SW-EN600-L (5鍵 · 內建電源鍵＋藍牙)', gen: 2, hasPwr: true, hasBle: true },
    { id: 'SW-EM800-L', label: 'SW-EM800-L (2鍵 · 無電源鍵/無藍牙)', gen: 2, hasPwr: false, hasBle: false },
    { id: 'SW-E7000-L', label: 'SW-E7000-L (一代 SD50 左手開關)', gen: 1, hasPwr: false, hasBle: false },
    { id: 'BUILT_IN', label: '已整合於 SC-E5000（免另選）', gen: 1, hasPwr: true, hasBle: false }
  ];

  function evaluateShimano() {
    const s = state.shimano;
    const m = SH_MOTORS.find(x => x.id === s.motor) || SH_MOTORS[0];
    // Auto-snap display & remote if generation changed
    const validDisps = SH_DISPLAYS.filter(d => d.gen === m.gen);
    if (!validDisps.some(d => d.id === s.display)) s.display = validDisps[0].id;
    const d = SH_DISPLAYS.find(x => x.id === s.display);

    const validRems = SH_REMOTES.filter(r => r.gen === m.gen);
    if (!validRems.some(r => r.id === s.remote)) s.remote = validRems[0].id;

    // Foolproof lock: SC-EM800 has BLE chip -> cannot pair with SW-EN600-L (also has BLE chip!)
    if (m.gen === 2 && s.display === 'SC-EM800' && s.remote === 'SW-EN600-L') {
      s.remote = 'SW-EM800-L';
    }
    if (m.gen === 1 && s.display === 'SC-E5000') s.remote = 'BUILT_IN';
    if (m.gen === 1 && s.display === 'SC-E6100' && s.remote === 'BUILT_IN') s.remote = 'SW-E7000-L';

    const r = SH_REMOTES.find(x => x.id === s.remote);
    const needSw310 = m.gen === 2 && !r.hasPwr; // SW-EM800-L -> MUST add EW-SW310!
    const hasWirelessUnit = d.hasBle || r.hasBle || needSw310;

    const rules = [];
    if (m.gen === 2) {
      if (r.id === 'SW-EN600-L') {
        rules.push({ ok: true, text: '已選 SW-EN600-L（內建系統電源鍵＋藍牙晶片）→ 免選 EW-SW310 上管開關！' });
      } else {
        rules.push({ ok: true, warn: true, text: '已選 SW-EM800-L（僅 2 鍵、無系統電源鍵）→ 防呆自動鎖定「必選 EW-SW310 上管電源開關」！' });
      }
      if (d.id === 'SC-EM800') {
        rules.push({ ok: true, text: 'SC-EM800 已內建無線晶片，故系統自動鎖定排除 SW-EN600-L（Shimano E-TUBE 嚴禁雙無線晶片並存）。' });
      }
    } else {
      rules.push({ ok: true, warn: true, text: '一代馬達採 EW-SD50 (Ø5.1mm) 粗線與一代 BMS 電池，不可與二代 EW-SD300 / 二代電池直接混用。' });
    }

    const bom = [
      `馬達：${m.id}（${m.cable}）`,
      `電池：${m.gen === 2 ? '二代 BMS 電池（BT-EN805/806 或認證 Darfon）' : '一代 BMS 電池（BT-E8010/8035）'}`,
      d.id !== 'NONE' ? `顯示器：${d.id}（有線 ${m.cable}）` : '顯示器：無螢幕極簡配置',
      r.id !== 'BUILT_IN' ? `左手遙控：${r.id}（有線 ${m.cable}）` : '左手遙控：整合於 SC-E5000',
      needSw310 ? '★ 必裝上管開關：EW-SW310（有線 EW-SD300，提供開關機＋電量指示）' : (m.gen === 2 ? '上管開關 EW-SW310：免裝（SW-EN600-L 已內建電源鍵）' : null),
      `輪速感測：${m.gen === 2 ? 'EW-SS301 / EW-SS302（有線，後碟盤磁鐵）' : 'SM-DUE11（有線）'}`,
      s.di2 && m.gen === 2 ? 'Di2 電子後變：XT M8150 / CUES Di2（EW-SD300 由馬達直供，支援 FREE/AUTO SHIFT）' : null,
      s.lights ? '車燈：12V 前/後燈（由馬達燈口直供，須於 E-TUBE 開啟）' : null,
      s.garmin && hasWirelessUnit ? '第三方碼錶：Garmin / Wahoo（ANT+ / BLE 無線虛線連接）' : null
    ].filter(Boolean);

    return { m, d, r, needSw310, hasWirelessUnit, rules, bom };
  }

  // =========================================================================
  // 2. BOSCH SMART SYSTEM (BES3) FOOLPROOF ENGINE
  // =========================================================================
  const BO_MOTORS = [
    { id: 'CX5', label: 'Performance Line CX Gen 5 / CX-R (2-Bolt)', isSX: false },
    { id: 'SX', label: 'Performance Line SX (BDU314Y · 輕量 2.0kg)', isSX: true },
    { id: 'PX', label: 'Performance Line PX / Performance / Active', isSX: false }
  ];
  const BO_BRCS = [
    { id: 'BRC3600', label: 'LED Remote (BRC3600 · 把手有線)', topTube: false, hasScreen: false },
    { id: 'BRC3800', label: 'Purion 200 (BRC3800 · 把手螢幕一體)', topTube: false, hasScreen: true },
    { id: 'BRC3100', label: 'System Controller (BRC3100 · 上管極簡)', topTube: true, hasScreen: false },
    { id: 'BRC3200', label: 'Kiox 400C (BRC3200 · 上管彩屏)', topTube: true, hasScreen: true }
  ];
  const BO_DISPLAYS = [
    { id: 'NONE', label: '無外接顯示器', wireless: false, bds: false },
    { id: 'KIOX300', label: 'Kiox 300 (BDS 底座 · 有線 CAN-FD)', wireless: false, bds: true },
    { id: 'KIOX500', label: 'Kiox 500 (BDS 底座 · 有線 CAN-FD)', wireless: false, bds: true },
    { id: 'PURION400', label: 'Purion 400 (1.6" 龍頭三角 · 有線)', wireless: false, bds: false },
    { id: 'INTUVIA200', label: 'Intuvia 200 (2.4" 有線)', wireless: false, bds: false },
    { id: 'INTUVIA100', label: 'Intuvia 100 (無線藍牙 BLE)', wireless: true, bds: false },
    { id: 'SPGRIP', label: 'SmartphoneGrip (BDS 底座 · 無線充電)', wireless: false, bds: true }
  ];

  function boschDisplayAllowed(brcId, dispId) {
    if (dispId === 'NONE') return { ok: true };
    if (brcId === 'BRC3800' && dispId === 'PURION400') {
      return { ok: false, reason: '原廠禁止 Purion 200 搭配 Purion 400' };
    }
    if (brcId === 'BRC3200' && !['KIOX500', 'SPGRIP'].includes(dispId)) {
      return { ok: false, reason: 'Kiox 400C 僅支援搭配 Kiox 500 或 SmartphoneGrip' };
    }
    return { ok: true };
  }

  function evaluateBosch() {
    const s = state.bosch;
    const m = BO_MOTORS.find(x => x.id === s.motor) || BO_MOTORS[0];
    const brc = BO_BRCS.find(x => x.id === s.brc) || BO_BRCS[0];
    if (!boschDisplayAllowed(brc.id, s.display).ok) s.display = 'NONE';
    const disp = BO_DISPLAYS.find(x => x.id === s.display);

    // System Controller or Kiox 400C + any external display => Mini Remote (BLE) is MANDATORY!
    const forceMiniRemote = brc.topTube && disp.id !== 'NONE';
    if (forceMiniRemote) s.miniRemote = true;
    const allowMiniRemote = brc.topTube;
    if (!allowMiniRemote) s.miniRemote = false;

    const needMpp = m.isSX && (s.lights || !s.rimMagnet);
    const useYCable = brc.id === 'BRC3100' && disp.id !== 'NONE' && !disp.wireless;

    const rules = [];
    rules.push({ ok: true, text: `主控端 ${brc.id} 永遠位於 CAN-FD HMI 串聯鏈最末端（不可接在馬達與螢幕中間）。` });
    if (forceMiniRemote) {
      rules.push({ ok: true, warn: true, text: `上管主控 (${brc.id}) 搭配外接螢幕 (${disp.id}) → 防呆自動鎖定「必選 Mini Remote (無線 BLE · CR1620)」才可切頁與操控！` });
    }
    if (useYCable) {
      rules.push({ ok: true, text: '上管 System Controller + 有線螢幕建議採 HMI Y-Cable；若螢幕底座或 Purion 400 留有空孔，必須加裝 Blind Plug 盲塞防進水。' });
    }
    if (brc.id === 'BRC3800' && disp.id !== 'NONE') {
      rules.push({ ok: true, warn: true, text: 'Purion 200 搭配外接螢幕時，按鍵將優先控制主螢幕，Purion 200 原畫面會鎖定在最後狀態。' });
    }
    if (needMpp) {
      rules.push({ ok: true, warn: true, text: 'Performance Line SX (BDU314Y) 無獨立燈口/速感口 → 防呆自動帶出「紫色 H 孔 MPP 多功能分接線」！' });
    }

    const bom = [
      `馬達：${m.label}`,
      `主控端 (末端)：${brc.label}（有線 HMI Cable · 黑 A 孔）`,
      disp.id !== 'NONE' ? `顯示器：${disp.label}${disp.wireless ? '（無線 BLE 連接）' : '（有線 CAN-FD 串接）'}` : '顯示器：無外接螢幕',
      s.miniRemote ? '★ 把手遙控：Mini Remote BRC3300/3310（無線 BLE 虛線 · CR1620 電池）' : null,
      s.bcm ? '防盜追蹤：ConnectModule BCM（有線串接於馬達與 HMI 之間）' : null,
      useYCable ? '線束建議：HMI Y-Cable（空口須附 Blind Plug 盲塞）' : null,
      s.rimMagnet ? '輪速感測：Rim Magnet 氣嘴磁鐵（無線磁感，免後下叉走線！）' : '輪速感測：有線碟盤感測器（灰 CH 孔）',
      needMpp ? '★ 必備分接線：MPP Cable（插 SX 紫色 H 孔，引出前燈/後燈/速感）' : null,
      s.lights ? `車燈供電：${m.isSX ? '經 MPP 分接線' : '前燈 淺藍 DF 孔 / 後燈 紅 EF 孔'}` : null,
      s.abs ? 'ABS / eShift：橘色 B 孔（Bosch eBike ABS Pro 或 HPP+CAN 電子變速）' : null
    ].filter(Boolean);

    return { m, brc, disp, forceMiniRemote, allowMiniRemote, needMpp, useYCable, rules, bom };
  }

  // =========================================================================
  // 3. DJI AVINOX FOOLPROOF ENGINE (aligned with Avinox Ultimate Connectivity)
  // =========================================================================
  const AV_MOTORS = [
    { id: 'M2S', label: 'Avinox M2S (130/150 Nm · 1500W · 4-Pin)', pin: '4-Pin + 42T 柵格環', gen: 2 },
    { id: 'M2', label: 'Avinox M2 (110/125 Nm · 1100W · 4-Pin)', pin: '4-Pin + 42T 柵格環', gen: 2 },
    { id: 'M1', label: 'Avinox M1 (105/120 Nm · 1000W · 2-Pin)', pin: '2-Pin 500mm 磁鐵', gen: 1 }
  ];
  const AV_BATTERIES = [
    { id: 'FP700', label: 'FP700 (700Wh 高放電 · 圓頭 Y-Cable)', peakM2S: 1500, conn: '圓頭 Round + 梯形蓋' },
    { id: 'RS800', label: 'RS800 (800Wh 快拆 · 方頭 Y-Cable)', peakM2S: 1500, conn: '方頭 Square / 圓頭快拆' },
    { id: 'FS800', label: 'FS800 (800Wh 內藏 · 圓頭 Y-Cable)', peakM2S: 1300, conn: '圓頭 Round + 梯形/方蓋' },
    { id: 'FS600', label: 'FS600 (600Wh 內藏 · 圓頭 Y-Cable)', peakM2S: 1300, conn: '圓頭 Round + 梯形/方蓋' },
    { id: 'RS600', label: 'RS600 (600Wh 快拆 · 方頭 Y-Cable)', peakM2S: 1300, conn: '方頭 Square + 梯形蓋' }
  ];
  const AV_DISPLAYS = [
    { id: 'DP100', label: 'Avinox DP100 (上管 2" OLED · 4G + Type-C 85W)', typeC: 'Type-C Max 85W (可充空拍機/手機)', has4G: true },
    { id: 'DPC100', label: 'Avinox DPC100 (上管 2" OLED · Type-C 10W)', typeC: 'Type-C Max 10W (手機充電)', has4G: false }
  ];

  function evaluateAvinox() {
    const s = state.avinox;
    const m = AV_MOTORS.find(x => x.id === s.motor) || AV_MOTORS[0];
    const bat = AV_BATTERIES.find(x => x.id === s.battery) || AV_BATTERIES[0];
    const disp = AV_DISPLAYS.find(x => x.id === s.display) || AV_DISPLAYS[0];

    const rules = [];
    if (m.id === 'M2S') {
      if (bat.peakM2S === 1500) {
        rules.push({ ok: true, text: `M2S 搭配 ${bat.id} 高放電電池 → 成功解鎖 Boost 滿血 1500 W / 150 Nm！` });
      } else {
        rules.push({ ok: true, warn: true, text: `M2S 搭配 ${bat.id} 時峰值功率上限為 1300 W（欲達 1500 W 須改選 FP700 或 RS800 電池）。` });
      }
    } else {
      rules.push({ ok: true, text: `${m.id} 在所有相容電池下維持一致峰值輸出（${m.id === 'M2' ? '1100 W' : '1000 W'}）。` });
    }
    rules.push({ ok: true, text: `速感介面防呆：${m.id} 必須搭配 ${m.pin}（M1 的 2-Pin 與 M2/M2S 的 4-Pin 接頭不相容）。` });
    rules.push({ ok: true, text: '左右把手控制器 (Avinox 8c100) 全程採 Bluetooth 無線連接上管螢幕，頭管／龍頭完全免走電線！' });

    const bom = [
      `馬達：${m.label}`,
      `電池與線束：${bat.id} ＋ Y-Power Cable（${bat.conn}）＋ 508W (12A) / 168W (4A) 充電器`,
      `上管主控螢幕：${disp.id}（單條有線 HMI Main Cable 貫穿下管/上管 · ${disp.typeC}）`,
      '左右手把控制器：Avinox 8c100 Controllers（★ Bluetooth 無線虛線配對）',
      `輪速感測：Avinox Speed Sensor（有線 ${m.pin}）`,
      s.extA !== 'NONE' ? `Extension Port A (馬達端 12V 2.5A 有線)：${s.extA === 'AXS' ? 'SRAM AXS 後變直供線 (780mm)' : s.extA === 'DROPPER' ? '電子升降座管' : '電子內變速花鼓 (Gear Hub)'}` : null,
      s.extB !== 'NONE' ? `Extension Port B (螢幕端 12V 2.5A 有線)：${s.extB === 'LIGHT' ? 'Avinox 1200lm / 第三方前燈' : '電子升降座管'}` : null,
      s.bleAcc ? '無線藍牙生態：Avinox Ride App / Apple Find My / Garmin 手錶 / 心率帶 / 運動相機（虛線無線）' : null
    ].filter(Boolean);

    return { m, bat, disp, rules, bom };
  }

  // =========================================================================
  // 4. DYNAMIC LIVE SVG GENERATOR (SOLID = WIRED, DASHED = WIRELESS)
  // =========================================================================
  function wire(x1, y1, x2, y2, label, color, dashed) {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    const dashAttr = dashed ? 'stroke-dasharray="7 5"' : '';
    const mk = dashed ? 'url(#cfg-arr-w)' : 'url(#cfg-arr-s)';
    return `
      <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${dashed ? 2.2 : 2.8}" ${dashAttr} marker-end="${mk}"/>
      ${label ? `<rect x="${mx - label.length * 3.8 - 6}" y="${my - 15}" width="${label.length * 7.6 + 12}" height="15" rx="4" fill="#0f172a" opacity="0.9"/>
      <text x="${mx}" y="${my - 4}" text-anchor="middle" fill="${color}" font-size="9.5" font-weight="700">${label}</text>` : ''}
    `;
  }

  function box(x, y, w, h, title, sub1, sub2, fill, stroke, dashed) {
    return `
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="1.8" ${dashed ? 'stroke-dasharray="5 3"' : ''}/>
      <text x="${x + w / 2}" y="${y + 21}" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="700">${title}</text>
      ${sub1 ? `<text x="${x + w / 2}" y="${y + 37}" text-anchor="middle" fill="#cbd5e1" font-size="9.5">${sub1}</text>` : ''}
      ${sub2 ? `<text x="${x + w / 2}" y="${y + 51}" text-anchor="middle" fill="#94a3b8" font-size="8.5">${sub2}</text>` : ''}
    `;
  }

  function renderDynamicSvg(brand, ev) {
    const legend = `
      <line x1="600" y1="18" x2="636" y2="18" stroke="#38bdf8" stroke-width="2.8"/>
      <text x="642" y="22" fill="#e2e8f0" font-size="10" font-weight="700">實線＝有線線束</text>
      <line x1="734" y1="18" x2="770" y2="18" stroke="#34d399" stroke-width="2.2" stroke-dasharray="6 4"/>
      <text x="776" y="22" fill="#6ee7b7" font-size="10" font-weight="700">虛線＝無線 BLE/ANT+</text>
    `;
    const defs = `
      <defs>
        <marker id="cfg-arr-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#38bdf8"/></marker>
        <marker id="cfg-arr-w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#34d399"/></marker>
      </defs>
    `;

    let body = '';
    if (brand === 'shimano') {
      const wireLbl = ev.m.gen === 2 ? 'EW-SD300' : 'EW-SD50';
      body += `<text x="18" y="22" fill="#94a3b8" font-size="11" font-weight="700">SHIMANO 即時防呆線束示意圖（${ev.m.id}）</text>`;
      body += box(20, 62, 130, 62, ev.m.gen === 2 ? '二代 BMS 電池' : '一代 BMS 電池', ev.m.gen === 2 ? 'BT-EN805/806' : 'BT-E8010/8035', '主電源線', '#1e293b', '#facc15', false);
      body += wire(150, 93, 198, 93, '電源線', '#facc15', false);
      body += box(200, 50, 148, 86, ev.m.id, ev.m.gen === 2 ? '二代 SD300 主機' : '一代 SD50 主機', '12V 燈口 · 速感口', '#172554', '#38bdf8', false);

      // Middle node: Display or EW-SW310
      let midX = 415;
      if (ev.d.id !== 'NONE') {
        body += wire(348, 84, midX - 2, 84, wireLbl, '#38bdf8', false);
        body += box(midX, 54, 165, 62, ev.d.id, ev.d.hasBle ? '內建無線晶片' : '有線螢幕顯示', ev.m.cable, '#1e293b', '#34d399', false);
        if (ev.r.id !== 'BUILT_IN') {
          body += wire(midX + 165, 84, 650, 84, wireLbl, '#38bdf8', false);
          body += box(652, 54, 206, 62, ev.r.id, ev.r.hasPwr ? '✓ 內建電源鍵＋藍牙' : '僅 2 鍵（無電源鍵）', ev.r.hasPwr ? '免選 EW-SW310' : '須配 EW-SW310', '#431407', '#f97316', false);
        }
      } else {
        body += wire(348, 84, 498, 84, wireLbl, '#38bdf8', false);
        body += box(500, 54, 210, 62, ev.r.id, ev.r.hasPwr ? '✓ 內建電源鍵＋藍牙' : '僅 2 鍵（無電源鍵）', '無螢幕極簡配置', '#431407', '#f97316', false);
      }

      // Mandatory EW-SW310 branch if needed
      if (ev.needSw310) {
        body += wire(274, 136, 274, 178, 'EW-SD300 必裝', '#f97316', false);
        body += box(160, 180, 228, 56, '★ EW-SW310 上管開關（必選）', '提供開關機＋電量指示', '因 SW-EM800-L 無電源鍵', '#451a03', '#f97316', false);
      } else {
        body += box(160, 180, 228, 56, 'EW-SW310：免選', '左手開關／螢幕已內建電源鍵', '省去上管開孔與線材', '#0f172a', '#334155', true);
      }

      // Di2 / Speed Sensor / Garmin
      if (state.shimano.di2 && ev.m.gen === 2) {
        body += wire(318, 136, 480, 178, 'EW-SD300 直供', '#a855f7', false);
        body += box(404, 180, 200, 56, 'Di2 電子後變', 'XT M8150 / CUES Di2', '支援 FREE / AUTO SHIFT', '#1e293b', '#a855f7', false);
      } else {
        body += wire(318, 136, 480, 178, '有線速感', '#94a3b8', false);
        body += box(404, 180, 200, 56, '輪速感測 EW-SS301', '後碟盤磁鐵感測', '獨立專用接孔', '#1e293b', '#94a3b8', false);
      }

      if (state.shimano.garmin && ev.hasWirelessUnit) {
        const srcX = ev.d.hasBle ? 498 : 750;
        body += wire(srcX, 116, 740, 178, 'ANT+ / BLE 無線', '#34d399', true);
        body += box(626, 180, 232, 56, 'Garmin / Wahoo 碼錶', '無線同步電量、檔位、模式', '免額外拉線', '#064e3b', '#34d399', true);
      }
    } else if (brand === 'bosch') {
      body += `<text x="18" y="22" fill="#94a3b8" font-size="11" font-weight="700">BOSCH SMART SYSTEM 即時防呆線束示意圖（BRC 永遠在最末端）</text>`;
      body += box(18, 62, 118, 62, 'Battery 電池', ev.m.isSX ? 'CompactTube 400' : 'PowerTube 600/800', '主電源線', '#1e293b', '#facc15', false);
      body += wire(136, 93, 174, 93, '電源', '#facc15', false);
      body += box(176, 50, 144, 86, 'Drive Unit', ev.m.id === 'CX5' ? 'CX Gen5 / CX-R' : ev.m.id === 'SX' ? 'SX (BDU314Y)' : 'PX / Perf / Active', 'HMI Port (黑 A)', '#1e3a5f', '#38bdf8', false);

      let prevX = 320;
      if (state.bosch.bcm) {
        body += wire(prevX, 86, 366, 86, 'HMI', '#38bdf8', false);
        body += box(368, 56, 112, 60, 'BCM 防盜', 'ConnectModule', '馬達蓋內串接', '#1e293b', '#a855f7', false);
        prevX = 480;
      }
      if (ev.disp.id !== 'NONE' && !ev.disp.wireless) {
        const wLbl = ev.useYCable ? 'HMI Y-Cable' : 'HMI CAN-FD';
        body += wire(prevX, 86, 526, 86, wLbl, '#38bdf8', false);
        body += box(528, 56, 134, 60, ev.disp.id, ev.disp.bds ? 'BDS 底座有線' : '有線螢幕', ev.useYCable ? '空口裝 Blind Plug' : '兩孔互通', '#1e293b', '#34d399', false);
        prevX = 662;
      }
      body += wire(prevX, 86, 706, 86, 'HMI 末端', '#38bdf8', false);
      body += box(708, 52, 154, 68, `${ev.brc.id}（末端）`, ev.brc.topTube ? '上管整合主控' : '把手主控端', 'CAN-FD 終端', '#431407', '#f97316', false);

      // Wireless Mini Remote or Intuvia 100
      if (state.bosch.miniRemote || ev.disp.wireless) {
        body += wire(785, 120, 785, 178, '無線 BLE', '#34d399', true);
        body += box(682, 180, 180, 56, state.bosch.miniRemote ? '★ Mini Remote (必選)' : 'Intuvia 100', ev.disp.wireless ? 'Intuvia 100 + BLE' : 'CR1620 把手切段', '完全免拉線進頭管', '#064e3b', '#34d399', true);
      }

      // Lower auxiliary ports
      if (state.bosch.rimMagnet) {
        body += wire(248, 136, 248, 178, 'Rim Magnet 磁感', '#34d399', true);
        body += box(156, 180, 184, 56, '氣嘴磁鐵 Rim Magnet', '免後下叉走速感線！', '馬達內建磁感接收', '#064e3b', '#34d399', true);
      } else {
        body += wire(248, 136, 248, 178, ev.needMpp ? 'MPP 紫 H 線' : '灰 CH 線', ev.needMpp ? '#a855f7' : '#94a3b8', false);
        body += box(156, 180, 184, 56, ev.needMpp ? '★ MPP 分接線 (SX)' : '有線輪速感測器', ev.needMpp ? '紫 H 孔引出速感+燈' : '灰 CH 孔直連', '碟盤磁鐵感測', '#1e293b', ev.needMpp ? '#a855f7' : '#94a3b8', false);
      }

      if (state.bosch.abs || state.bosch.lights) {
        body += wire(296, 136, 480, 178, state.bosch.abs ? '橘 B 孔 (ABS)' : (ev.needMpp ? '紫 H MPP' : '藍DF/紅EF'), state.bosch.abs ? '#fb923c' : '#38bdf8', false);
        body += box(370, 180, 260, 56, state.bosch.abs ? 'eBike ABS Pro / eShift' : '前燈 / 後燈供電', state.bosch.abs ? '橘色 B 孔 (HPP+CAN)' : (ev.needMpp ? 'SX 須經紫色 H 孔 MPP 線' : '前燈淺藍 DF · 後燈紅 EF'), '有線防呆色碼接頭', '#1e293b', '#fb923c', false);
      }
    } else {
      // DJI AVINOX
      body += `<text x="18" y="22" fill="#94a3b8" font-size="11" font-weight="700">DJI AVINOX 即時防呆線束示意圖（${ev.m.id} ＋ ${ev.bat.id} ＋ ${ev.disp.id}）</text>`;
      body += box(18, 58, 146, 70, `Avinox ${ev.bat.id}`, ev.bat.conn, ev.m.id === 'M2S' ? `M2S 峰值 ${ev.bat.peakM2S}W` : '508W/168W 快充', '#1e293b', ev.m.id === 'M2S' && ev.bat.peakM2S < 1500 ? '#f97316' : '#facc15', false);
      body += wire(164, 93, 214, 93, 'Y-Power', '#facc15', false);
      body += box(216, 48, 150, 90, `Avinox ${ev.m.id}`, ev.m.id === 'M2S' ? '130/150 Nm · IP66' : ev.m.id === 'M2' ? '110/125 Nm · IP66' : '105/120 Nm · IP55', 'HMI · Ext A · Speed', '#064e3b', '#34d399', false);

      body += wire(366, 88, 444, 88, 'HMI Main Cable', '#38bdf8', false);
      body += box(446, 48, 188, 86, `Avinox ${ev.disp.id}`, ev.disp.has4G ? '上管 2" OLED · 內建 4G' : '上管 2" OLED (無 4G)', ev.disp.typeC, '#1e293b', '#38bdf8', false);

      body += wire(634, 88, 698, 88, '無線 BLE', '#34d399', true);
      body += box(700, 50, 162, 82, '8c100 左右控制器', '左：模式 / Boost', '右：翻頁（把手零電線）', '#172554', '#34d399', true);

      // Lower wired & wireless branches
      body += wire(260, 138, 220, 178, ev.m.gen === 2 ? '4-Pin 速感' : '2-Pin 速感', '#94a3b8', false);
      body += box(106, 180, 216, 56, 'Avinox Speed Sensor', ev.m.pin, ev.m.gen === 2 ? 'M2/M2S 專用 4-Pin' : 'M1 專用 2-Pin', '#1e293b', '#94a3b8', false);

      if (state.avinox.extA !== 'NONE') {
        body += wire(336, 138, 446, 178, 'Ext A 12V 2.5A', '#f97316', false);
        body += box(342, 180, 210, 56, 'Extension Port A', state.avinox.extA === 'AXS' ? 'SRAM AXS 後變直供線' : state.avinox.extA === 'DROPPER' ? '電子升降座管' : '電子內變速花鼓', '馬達端 12V 2.5A 有線', '#1e293b', '#f97316', false);
      }
      if (state.avinox.extB !== 'NONE') {
        body += wire(540, 134, 666, 178, 'Ext B 12V 2.5A', '#facc15', false);
        body += box(572, 180, 186, 56, 'Extension Port B', state.avinox.extB === 'LIGHT' ? 'Avinox / 第三方前燈' : '電子升降座管', '螢幕端 12V 2.5A 有線', '#1e293b', '#facc15', false);
      }
      if (state.avinox.bleAcc) {
        body += wire(596, 134, 810, 178, 'BLE', '#34d399', true);
        body += box(768, 180, 96, 56, '無線生態', 'Garmin/相機', 'Find My', '#064e3b', '#34d399', true);
      }
    }

    return `<svg viewBox="0 0 880 250" style="width:100%;height:auto;display:block;background:#0b1120;border-radius:10px;border:1px solid #1e293b;" role="img" aria-label="即時防呆線束示意圖">${defs}${legend}${body}</svg>`;
  }

  // =========================================================================
  // 5. RENDER & EVENT BINDING
  // =========================================================================
  function pillBtn(group, val, active, label, disabledReason) {
    const dis = disabledReason ? 'disabled' : '';
    const style = active
      ? 'background:var(--accent-primary);color:#fff;border-color:var(--accent-primary);font-weight:700;'
      : disabledReason
        ? 'opacity:0.42;cursor:not-allowed;text-decoration:line-through;'
        : '';
    const title = disabledReason ? `title="${disabledReason}"` : '';
    return `<button type="button" class="icon-btn" data-cfg-group="${group}" data-cfg-val="${val}" ${dis} ${title} style="font-size:0.78rem;padding:5px 10px;${style}">${label}${disabledReason ? ' ✕' : ''}</button>`;
  }

  function render(mountEl) {
    if (!mountEl) return;
    const b = state.brand;
    let controlsHtml = '';
    let ev = null;

    if (b === 'shimano') {
      ev = evaluateShimano();
      const s = state.shimano;
      controlsHtml = `
        <div class="cfg-row"><span class="cfg-lbl">1. 選擇馬達</span><div class="cfg-opts">
          ${SH_MOTORS.map(m => pillBtn('sh-motor', m.id, s.motor === m.id, m.label)).join('')}
        </div></div>
        <div class="cfg-row"><span class="cfg-lbl">2. 選擇顯示器</span><div class="cfg-opts">
          ${SH_DISPLAYS.map(d => pillBtn('sh-display', d.id, s.display === d.id, d.label, d.gen !== ev.m.gen ? `世代不符（需${ev.m.gen === 2 ? '二代 SD300' : '一代 SD50'}）` : '')).join('')}
        </div></div>
        <div class="cfg-row"><span class="cfg-lbl">3. 選擇左手遙控</span><div class="cfg-opts">
          ${SH_REMOTES.map(r => {
            let reason = '';
            if (r.gen !== ev.m.gen) reason = '世代不符';
            else if (ev.m.gen === 2 && s.display === 'SC-EM800' && r.id === 'SW-EN600-L') reason = 'SC-EM800 與 SW-EN600-L 皆含無線晶片，原廠禁止並存';
            else if (ev.m.gen === 1 && s.display === 'SC-E5000' && r.id !== 'BUILT_IN') reason = 'SC-E5000 已整合左手開關';
            else if (ev.m.gen === 1 && s.display === 'SC-E6100' && r.id === 'BUILT_IN') reason = 'SC-E6100 須搭配獨立開關';
            return pillBtn('sh-remote', r.id, s.remote === r.id, r.label, reason);
          }).join('')}
        </div></div>
        <div class="cfg-row"><span class="cfg-lbl">4. 上管開關 &amp; 選配</span><div class="cfg-opts">
          <span class="badge ${ev.needSw310 ? 'badge-blue' : 'badge-neutral'}" style="padding:5px 10px;font-size:0.78rem;">
            ${ev.needSw310 ? '★ 自動鎖定必選：EW-SW310 上管開關' : (ev.m.gen === 2 ? '✓ 免選 EW-SW310（SW-EN600-L 已含電源鍵）' : '一代由螢幕/電池開機')}
          </span>
          ${ev.m.gen === 2 ? `<label class="cfg-chk"><input type="checkbox" data-cfg-chk="sh-di2" ${s.di2 ? 'checked' : ''}> Di2 後變直供 (SD300)</label>` : ''}
          <label class="cfg-chk"><input type="checkbox" data-cfg-chk="sh-lights" ${s.lights ? 'checked' : ''}> 12V 前/後燈</label>
          <label class="cfg-chk"><input type="checkbox" data-cfg-chk="sh-garmin" ${s.garmin ? 'checked' : ''}> Garmin/Wahoo 無線碼錶</label>
        </div></div>
      `;
    } else if (b === 'bosch') {
      ev = evaluateBosch();
      const s = state.bosch;
      controlsHtml = `
        <div class="cfg-row"><span class="cfg-lbl">1. 選擇馬達</span><div class="cfg-opts">
          ${BO_MOTORS.map(m => pillBtn('bo-motor', m.id, s.motor === m.id, m.label)).join('')}
        </div></div>
        <div class="cfg-row"><span class="cfg-lbl">2. 選擇主控 (BRC)</span><div class="cfg-opts">
          ${BO_BRCS.map(c => pillBtn('bo-brc', c.id, s.brc === c.id, c.label)).join('')}
        </div></div>
        <div class="cfg-row"><span class="cfg-lbl">3. 外接顯示器</span><div class="cfg-opts">
          ${BO_DISPLAYS.map(d => {
            const chk = boschDisplayAllowed(s.brc, d.id);
            return pillBtn('bo-display', d.id, s.display === d.id, d.label, chk.ok ? '' : chk.reason);
          }).join('')}
        </div></div>
        <div class="cfg-row"><span class="cfg-lbl">4. 無線遙控 &amp; 周邊</span><div class="cfg-opts">
          ${ev.allowMiniRemote ? `<label class="cfg-chk"><input type="checkbox" data-cfg-chk="bo-mini" ${s.miniRemote ? 'checked' : ''} ${ev.forceMiniRemote ? 'disabled' : ''}> Mini Remote 無線 BLE ${ev.forceMiniRemote ? '（防呆必選鎖定）' : ''}</label>` : '<span class="badge badge-neutral" style="font-size:0.76rem;">把手型 BRC 免搭 Mini Remote</span>'}
          <label class="cfg-chk"><input type="checkbox" data-cfg-chk="bo-bcm" ${s.bcm ? 'checked' : ''}> ConnectModule (BCM GPS)</label>
          <label class="cfg-chk"><input type="checkbox" data-cfg-chk="bo-rim" ${s.rimMagnet ? 'checked' : ''}> Rim Magnet 氣嘴磁鐵（免速感線）</label>
          <label class="cfg-chk"><input type="checkbox" data-cfg-chk="bo-lights" ${s.lights ? 'checked' : ''}> 前/後燈</label>
          <label class="cfg-chk"><input type="checkbox" data-cfg-chk="bo-abs" ${s.abs ? 'checked' : ''}> ABS Pro / eShift (橘B)</label>
        </div></div>
      `;
    } else {
      ev = evaluateAvinox();
      const s = state.avinox;
      controlsHtml = `
        <div class="cfg-row"><span class="cfg-lbl">1. 選擇馬達</span><div class="cfg-opts">
          ${AV_MOTORS.map(m => pillBtn('av-motor', m.id, s.motor === m.id, m.label)).join('')}
        </div></div>
        <div class="cfg-row"><span class="cfg-lbl">2. 選擇電池</span><div class="cfg-opts">
          ${AV_BATTERIES.map(bt => pillBtn('av-bat', bt.id, s.battery === bt.id, bt.label)).join('')}
        </div></div>
        <div class="cfg-row"><span class="cfg-lbl">3. 上管主控螢幕</span><div class="cfg-opts">
          ${AV_DISPLAYS.map(d => pillBtn('av-disp', d.id, s.display === d.id, d.label)).join('')}
        </div></div>
        <div class="cfg-row"><span class="cfg-lbl">4. 擴充口 &amp; 無線</span><div class="cfg-opts">
          ${[
            { id: 'AXS', l: 'Ext A: SRAM AXS 後變' },
            { id: 'DROPPER', l: 'Ext A: 電子座管' },
            { id: 'HUB', l: 'Ext A: 內變速花鼓' },
            { id: 'NONE', l: 'Ext A: 不接' }
          ].map(x => pillBtn('av-exta', x.id, s.extA === x.id, x.l)).join('')}
          ${[
            { id: 'LIGHT', l: 'Ext B: 前燈 (12V)' },
            { id: 'DROPPER', l: 'Ext B: 電子座管' },
            { id: 'NONE', l: 'Ext B: 不接' }
          ].map(x => pillBtn('av-extb', x.id, s.extB === x.id, x.l)).join('')}
          <label class="cfg-chk"><input type="checkbox" data-cfg-chk="av-ble" ${s.bleAcc ? 'checked' : ''}> 無線 BLE 生態 (Garmin / Find My)</label>
        </div></div>
      `;
    }

    mountEl.innerHTML = `
      <style>
        .cfg-row{display:grid;grid-template-columns:138px minmax(0,1fr);gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid var(--border-subtle);}
        .cfg-row:last-child{border-bottom:none;}
        .cfg-lbl{font-size:0.82rem;font-weight:700;color:var(--text-primary);}
        .cfg-opts{display:flex;flex-wrap:wrap;gap:6px;align-items:center;}
        .cfg-chk{display:inline-flex;align-items:center;gap:5px;font-size:0.8rem;color:var(--text-secondary);cursor:pointer;padding:3px 6px;background:var(--bg-subtle);border-radius:6px;border:1px solid var(--border-subtle);}
        .cfg-rules{display:grid;gap:6px;margin:12px 0;}
        .cfg-rule{font-size:0.82rem;padding:8px 12px;border-radius:8px;line-height:1.45;}
        .cfg-rule.ok{background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.35);color:var(--text-primary);}
        .cfg-rule.warn{background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.45);color:var(--text-primary);}
        @media(max-width:720px){.cfg-row{grid-template-columns:1fr;gap:6px;}}
      </style>
      <div class="surface surface-pad">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
          <div>
            <div class="section-kicker" style="margin-bottom:2px;">INTERACTIVE FOOLPROOF CONFIGURATOR · LIVE CABLE MAP</div>
            <div class="sub-heading" style="margin:0;">防呆選擇矩陣與即時有線／無線示意圖（Shimano / Bosch / DJI Avinox）</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${[
              { id: 'shimano', label: 'Shimano 防呆選配' },
              { id: 'bosch', label: 'Bosch 防呆選配' },
              { id: 'avinox', label: 'DJI Avinox 防呆選配' }
            ].map(t => `
              <button type="button" class="icon-btn" data-cfg-brand="${t.id}" style="${state.brand === t.id ? 'background:var(--accent-primary);color:#fff;border-color:var(--accent-primary);font-weight:700;' : ''}">
                ${t.label}
              </button>
            `).join('')}
          </div>
        </div>

        <div>${controlsHtml}</div>

        <div class="cfg-rules">
          ${ev.rules.map(r => `<div class="cfg-rule ${r.warn ? 'warn' : 'ok'}">${r.warn ? '⚠️ ' : '✓ '}${r.text}</div>`).join('')}
        </div>

        ${renderDynamicSvg(b, ev)}

        <div class="callout" style="margin-top:12px;padding:12px 14px;">
          <div class="callout-title" style="font-size:0.82rem;">自動產出 BOM 與線束檢核清單（Auto-BOM）</div>
          <ul class="dt-warnings" style="margin-top:6px;">
            ${ev.bom.map(item => `<li>${item}</li>`).join('')}
          </ul>
        </div>
      </div>
    `;

    mountEl.querySelectorAll('[data-cfg-brand]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.brand = btn.dataset.cfgBrand;
        render(mountEl);
      });
    });

    mountEl.querySelectorAll('[data-cfg-group]').forEach(btn => {
      btn.addEventListener('click', () => {
        const g = btn.dataset.cfgGroup, v = btn.dataset.cfgVal;
        if (g === 'sh-motor') state.shimano.motor = v;
        if (g === 'sh-display') state.shimano.display = v;
        if (g === 'sh-remote') state.shimano.remote = v;
        if (g === 'bo-motor') state.bosch.motor = v;
        if (g === 'bo-brc') state.bosch.brc = v;
        if (g === 'bo-display') state.bosch.display = v;
        if (g === 'av-motor') state.avinox.motor = v;
        if (g === 'av-bat') state.avinox.battery = v;
        if (g === 'av-disp') state.avinox.display = v;
        if (g === 'av-exta') state.avinox.extA = v;
        if (g === 'av-extb') state.avinox.extB = v;
        render(mountEl);
      });
    });

    mountEl.querySelectorAll('[data-cfg-chk]').forEach(chk => {
      chk.addEventListener('change', () => {
        const k = chk.dataset.cfgChk, c = chk.checked;
        if (k === 'sh-di2') state.shimano.di2 = c;
        if (k === 'sh-lights') state.shimano.lights = c;
        if (k === 'sh-garmin') state.shimano.garmin = c;
        if (k === 'bo-mini') state.bosch.miniRemote = c;
        if (k === 'bo-bcm') state.bosch.bcm = c;
        if (k === 'bo-rim') state.bosch.rimMagnet = c;
        if (k === 'bo-lights') state.bosch.lights = c;
        if (k === 'bo-abs') state.bosch.abs = c;
        if (k === 'av-ble') state.avinox.bleAcc = c;
        render(mountEl);
      });
    });
  }

  return { render };
})();
