window.BIKE_GUIDE_DATA = window.BIKE_GUIDE_DATA || {};

window.BIKE_GUIDE_DATA.ebike = {
  intro: 'E-Bike 車架設計的核心不只是「把馬達裝進去」，更要同時處理安裝鎖點、Chainline、Q-Factor、電池抽取路徑、散熱、充電口防水與感測器配置。下方收錄目前業界主力中置系統（含 Bosch、DJI Avinox、Shimano EP、TQ、Pinion MGU），可勾選並排比較規格。',
  systems: [
    {
      id: 'bosch-cx-gen5',
      brand: 'Bosch',
      model: 'Performance Line CX (Gen 5 / BDU384Y) & CX-R',
      tier: 'Full-Power E-MTB / E-SUV',
      categories: ['emtb', 'etrekking'],
      weight: '2.80 kg (CX) / 2.70 kg (CX-R)',
      torque: '85 Nm 標準（2025+ 更新開放至 100 Nm / 400% 助力比）',
      peakPower: '600 W 標準（最高開放 750 W）',
      nominalPower: '250 W (36V Smart System)',
      qFactor: '~175 mm (視曲柄偏移)',
      chainline: '52 mm / 55 mm (T-Type 友善)',
      mountType: '2-Bolt 簡化直鎖介面 (取代 Gen 4 的 3-Bolt，大幅減輕車架馬達座重量與公差累積)',
      batteryOptions: 'PowerTube 600 Wh (~3.0 kg, 200 Wh/kg) / 800 Wh (~3.9 kg, 205 Wh/kg) — 同長度可共用下管模具！另有 PowerMore 250 Wh (1.6 kg)',
      displayControl: 'Purion 400 (1.6" 龍頭三角整合) / System Controller (上管整合) / Kiox 300 & 500 + Mini Remote',
      speedSensor: 'Rim Magnet (氣嘴磁鐵，免後三角走感測線！) 或 碟盤磁鐵；可搭 Bosch eBike ABS Pro',
      frameChecklist: [
        '馬達殼體內部採解耦離合設計，消除舊款下坡異音，馬達座公差對齊較 Gen 4 簡化。',
        'PowerTube 600/800 Wh 採相同長度不同截面高度，設計單一車架平台時建議預留 800 Wh 截面空間。',
        '採用 Rim Magnet 時可省去後下叉速度感測器開孔與線束，但須確認輪框金屬屏蔽不干擾訊號。',
        '若規劃搭配 Bosch ABS Pro（Shimano C-2026 亦提供專用 J-kit 煞把），須預留前叉油管與 ABS 主機空間。'
      ],
      highlight: '2025/2026 旗艦標竿：2-Bolt 鎖點 + 100 Nm/750 W + 600/800Wh 同長電池'
    },
    {
      id: 'dji-avinox-m1',
      brand: 'DJI Avinox',
      model: 'Avinox M1 Drive Unit (含 2026 M2/M2S 演進參考)',
      tier: 'High-Power Light-Weight E-MTB',
      categories: ['emtb', 'etrekking'],
      weight: '2.52 kg (M1) · 2.59–2.65 kg (M2S/M2)',
      torque: '105 Nm 持續 / Boost 模式 120 Nm (30 秒) · 800% 助力比',
      peakPower: '850 W (Boost 模式達 1000 W)',
      nominalPower: '250 W (高能量密度 36V 系統)',
      qFactor: '~175 mm',
      chainline: '55 mm (原生對應 SRAM T-Type / Boost)',
      mountType: '緊湊型鎂合金殼體多點精密鎖附（體積遠小於傳統全功率馬達，易於設計短後下叉與低重心；2026 M2 尺寸 173×101×103 mm / IP66）',
      batteryOptions: '600 Wh (~2.87–2.9 kg, 209 Wh/kg) / 800 Wh (~3.7 kg, 214 Wh/kg) + 12A / 508W GaN 超級快充 (0–75% 約 1.5 hr)',
      displayControl: '上管嵌入式 2 吋 OLED 彩色觸控螢幕 (AD01A，內建 GPS / 4G / 警報) + 左右無線藍牙控制器',
      speedSensor: '後輪碟盤磁鐵感測器（高頻率取樣，低速防打滑精準）',
      frameChecklist: [
        '【重量功率比顛覆者】2.52 kg 輸出 105–120 Nm / 800% 助力比，後三角剛性與勾爪須按高扭力標準驗證（強烈建議搭 UDH + T-Type，避開 XX SL 禁用品）。',
        '上管須預留 2" OLED 主控螢幕專屬安裝座與內走線通道，並注意結構開孔處的碳纖層積補強。',
        '馬達殼體極緊湊，可實現 < 445 mm 短後下叉 (RC) 與更低五通重心，但須預留底部護板散熱風道。',
        '大電流 12A 快充介面須確認充電蓋防水防泥密封性 (IP56–IP66)。'
      ],
      highlight: '2.52 kg 輕量體重 + 105–120 Nm / 800% 助力比 + 上管 2" OLED 觸控整合'
    },
    {
      id: 'bosch-sx',
      brand: 'Bosch',
      model: 'Performance Line SX (BDU314Y)',
      tier: 'Light E-MTB / E-Gravel / Urban',
      categories: ['emtb', 'gravel', 'urban', 'etrekking'],
      weight: '2.00 kg',
      torque: '55 Nm (韌體支援至 60 Nm)',
      peakPower: '600 W (高踏頻時爆發力強)',
      nominalPower: '250 W (36V Smart System)',
      qFactor: '160 mm（接近純人力公路/礫石踩踏體感！）',
      chainline: '47.5 mm (Gravel) / 52 mm / 55 mm (MTB)',
      mountType: '輕量化 2-Bolt 鎂合金鎖點（與 CX Gen 5 結構哲學相近，但體積更窄小）',
      batteryOptions: 'CompactTube 400 Wh (~2.0 kg) + PowerMore 250 Wh 增程水壺電池',
      displayControl: 'System Controller + Mini Remote 或 Purion 200',
      speedSensor: 'Rim Magnet 或 碟盤磁鐵',
      frameChecklist: [
        '160 mm 窄 Q-Factor 讓 E-Gravel 與輕量 Urban 設計極具優勢，需注意曲柄與後下叉的內側間隙 (Heel & Crank Clearance)。',
        'CompactTube 400 Wh 截面積小，可做出接近純人力車的纖細下管造型。',
        '建議設計為下管可拆或底部抽出，並預留水壺架孔位安裝 PowerMore 250 增程電池與充電分接線。'
      ],
      highlight: '2.0 kg 超窄 160 mm Q-Factor，適合輕量 E-MTB、E-Gravel 與精品都會車'
    },
    {
      id: 'shimano-ep801',
      brand: 'Shimano',
      model: 'STEPS EP801 (DU-EP801) / EP6 (DU-EP600)',
      tier: 'Full-Power E-MTB / E-Trekking',
      categories: ['emtb', 'etrekking', 'urban'],
      weight: 'EP801: 2.70 kg (鎂) / EP6: 3.00 kg (鋁)',
      torque: '85 Nm',
      peakPower: 'EP801: 600 W / EP6: 500 W',
      nominalPower: '250 W (36V)',
      qFactor: '177 mm',
      chainline: '50 / 53 / 55 / 56.5 mm（齒盤選擇彈性最高）',
      mountType: '6-Bolt 對稱鎖點（左右各 3 顆 M8，EP801 與 EP6 完全共用同組車架模具！）',
      batteryOptions: '原廠 BT-EN805/806 (504/630 Wh) 或 第三方認證電池 (Darfon / Trend Power 最高 720–900 Wh)',
      displayControl: 'SC-EN600 / SC-EN610 / 上管開關 EW-SW310 + SW-EN600-L',
      speedSensor: '後碟盤磁鐵 (EW-SS301/302)',
      frameChecklist: [
        '【平台化優勢】EP801 與平價版 EP6 鎖點 100% 相同，單一車架開模即可涵蓋高階與中階車款！',
        '開放認證第三方電池（如 Darfon），讓 OEM 團隊對電池尺寸、抽取方向與成本掌控度極高。',
        '支援 Shimano Di2（XT M8150 / CUES Di2 / Nexus Di2）直接從主電池供電並啟用 FREE SHIFT / AUTO SHIFT。'
      ],
      highlight: 'EP801/EP6 共用鎖點 + 第三方電池彈性 + Di2 自動變速整合'
    },
    {
      id: 'tq-hpr50',
      brand: 'TQ',
      model: 'HPR50 (Harmonic Pin-Ring)',
      tier: 'Ultra-Light E-MTB / E-Road / E-Gravel',
      categories: ['emtb', 'gravel', 'road'],
      weight: '1.85 kg',
      torque: '50 Nm',
      peakPower: '300 W',
      nominalPower: '250 W (50.4V)',
      qFactor: '135 mm (Road 軸心) / 162 mm (MTB 軸心)',
      chainline: '45–47.5 mm (Road/Gravel) / 52–55 mm (MTB)',
      mountType: '圓柱同心環形鎖附（直徑僅約 8 cm，車架五通外觀幾乎與純人力車無異）',
      batteryOptions: '360 Wh (~1.83 kg) 內藏電池 + 160 Wh 增程水壺電池',
      displayControl: '上管極簡 2" O-LED 黑白螢幕 + 纖細把手雙鍵遙控',
      speedSensor: '碟盤磁鐵',
      frameChecklist: [
        '諧波針環傳動 (Harmonic Pin-Ring) 幾乎零運轉噪音，視覺與踩踏阻尼最接近傳統單車。',
        '因直徑極小，設計碳纖全避震連桿主轉點 (Main Pivot) 時干涉遠少於傳統馬達。',
        '需留意 50.4V 系統電線防水接頭固定與下管底部電池抽出空間。'
      ],
      highlight: '1.85 kg 極致隱形與靜音，E-Road / E-Gravel / SL E-MTB 造型首選'
    },
    {
      id: 'pinion-mgu',
      brand: 'Pinion',
      model: 'MGU E1.9 / E1.12 (馬達變速箱一體機)',
      tier: 'Zero-Maintenance E-Trekking / E-MTB',
      categories: ['etrekking', 'emtb', 'urban'],
      weight: '4.00 – 4.10 kg（已包含整套變速系統，省去後變與飛輪！）',
      torque: '85 Nm (低速檔於後輪等效輸出達 160 Nm)',
      peakPower: '600 W (48V FIT 系統)',
      nominalPower: '250 W',
      qFactor: '~174 mm',
      chainline: '52.5 / 55 mm（原生支援 Gates CDX 皮帶線！）',
      mountType: '專用橋式支架鎖附 (Pinion MGU Bridge Interface)',
      batteryOptions: 'FIT 48V 電池 (480 / 720 / 960 Wh Ultracore) + Range Extender',
      displayControl: 'FIT Remote Pure / Display Comfort + 電子變速撥把 TE1（支援停車換檔與預選檔）',
      speedSensor: '後碟盤感測器',
      frameChecklist: [
        '【終極皮帶車架平台】無外露後變速器與飛輪，徹底消除撞壞後變風險，且大幅降低後輪簧下質量 (Unsprung Mass)！',
        '搭配 Gates CDX 皮帶時，車架必須設計「後三角皮帶開口 (Frame Split)」與「皮帶張緊器 / 滑動勾爪」；全避震車須配專用皮帶張力輪 (Chain/Belt Tensioner)。',
        '變速範圍達 568% (9速) / 600% (12速)，每 10,000 km 僅需換油一次，極受歐洲高階 E-Trekking 與 E-SUV 市場青睞。'
      ],
      highlight: '馬達 + 12 速變速箱一體化，搭配皮帶實現 10,000 km 免保養'
    }
  ]
};
