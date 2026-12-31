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
  ],

  // ---------------------------------------------------------------------------
  // 三大品牌高低階分級與用途排序 (由高階至入門 / 舊款)
  // ---------------------------------------------------------------------------
  brandTiers: [
    {
      id: 'shimano',
      brand: 'Shimano',
      subtitle: 'STEPS / EP 系列（依世代與扭力等級由高至低排序）',
      summary: 'Shimano 以「世代（二代 EW-SD300 vs 一代 EW-SD50）」與「殼體材質＋最大扭力（85 / 60 / 50 / 40 N·m）」區分高低階。EP801 與 EP600 共用相同 6-Bolt 車架鎖點，是 OEM 單一車架跨價位帶佈局的核心優勢。',
      rows: [
        {
          gen: '第二代（現行主力）',
          model: 'DU-EP801 (EP8)',
          torque: '85 N·m',
          peak: '600 W',
          weight: '2.7 kg',
          spindle: '24 mm 窄軸 / 6-Bolt 鎂殼',
          arch: 'EW-SD300 / 二代 BMS',
          usage: '高階全地形登山車 (e-MTB)、Enduro、高階礫石車。鎂合金外殼、輕量化且散熱佳，適合陡坡攀爬與激烈越野，支援 Di2 FREE SHIFT / AUTO SHIFT。',
          tierBadge: '旗艦'
        },
        {
          gen: '第二代（現行主力）',
          model: 'DU-EP600 (EP6)',
          torque: '85 N·m',
          peak: '500 W',
          weight: '3.0 kg',
          spindle: '24 mm 窄軸 / 6-Bolt 鋁殼',
          arch: 'EW-SD300 / 二代 BMS',
          usage: '高階都市通勤、長途旅行 (Trekking)、全地形休閒登山車。具備與 EP801 相同 85 N·m 扭力與功能，改用鋁合金外殼以降低整車成本（與 EP801 鎖點 100% 共模）。',
          tierBadge: '中高階'
        },
        {
          gen: '第二代（現行主力）',
          model: 'DU-EP500 (EP5)',
          torque: '60 N·m',
          peak: '500 W',
          weight: '3.0 kg',
          spindle: '24 mm 窄軸',
          arch: 'EW-SD300 / 二代 BMS',
          usage: '中高階都市通勤、跨界運動休閒、輕度越野與長途旅行。動力與續航平衡，具備完整二代電控與 AUTO SHIFT 功能。',
          tierBadge: '中階'
        },
        {
          gen: '第一代（經典/入門）',
          model: 'DU-E6100',
          torque: '60 N·m',
          peak: '500 W',
          weight: '2.8 kg',
          spindle: '24 mm 鋸齒軸',
          arch: 'EW-SD50 / 一代 BMS',
          usage: '傳統都市通勤、休閒旅行車 (Trekking)。EP500 的前代對應機種，採用第一代線束，適合沿用舊款一代電池平台的車型。',
          tierBadge: '經典中階'
        },
        {
          gen: '第一代（入門升級）',
          model: 'DU-E5100',
          torque: '50 N·m',
          peak: '~400 W',
          weight: '2.4 kg',
          spindle: '方孔軸心',
          arch: 'EW-SD50 / 一代 BMS',
          usage: '都會代步、平坦路面通勤、輕量化休閒車。E5000 的升級款，極致輕量與靜音，扭力提升至 50 N·m 並新增 AUTO SHIFT 支援。',
          tierBadge: '入門升級'
        },
        {
          gen: '第一代（舊款入門）',
          model: 'DU-E5000',
          torque: '40 N·m',
          peak: '~350 W',
          weight: '2.5 kg',
          spindle: '方孔軸心',
          arch: 'EW-SD50 / 一代 BMS',
          usage: '入門平價都會車、買菜代步車。動力輸出溫和、噪音極低，現正逐步由 DU-E5100 取代。',
          tierBadge: '入門'
        },
        {
          gen: '第一代（舊款越野）',
          model: 'DU-E7000 / DU-E8000',
          torque: '60 / 70 N·m',
          peak: '500 W',
          weight: '2.8 kg',
          spindle: '24 mm 鋸齒軸',
          arch: 'EW-SD50 / 一代 BMS',
          usage: '早期第一代 e-MTB 登山車。目前已由 EP500、EP600 與 EP801 全面接替。',
          tierBadge: '舊款停替'
        }
      ]
    },
    {
      id: 'bosch',
      brand: 'Bosch',
      subtitle: 'Smart System (BES3) 全系列分級排序（由競賽旗艦至都會入門）',
      summary: 'Bosch 以「Performance Line（高階運動／越野／輕量／旅行）」與「Active Line（都會通勤）」兩大主軸分級，現行全線統一至 Smart System (CAN-FD) 生態，其中 Gen 5 CX 與 SX 改採 2-Bolt 簡化直鎖介面。',
      rows: [
        {
          gen: 'Smart System (Gen 5 競賽)',
          model: 'Performance Line CX-R',
          torque: '100 N·m（最高 120 N·m）',
          peak: '750 W',
          weight: '2.70 kg',
          spindle: 'ISIS 鈦軸 / 2-Bolt 鎂殼',
          arch: 'Smart System (CAN-FD)',
          usage: '競賽級 E-MTB / Enduro Race。輕量鎂合金外殼＋鈦合金心軸，獨享 Race 模式極速響應與延伸動力，對應最嚴苛賽道攀爬。',
          tierBadge: '競賽旗艦'
        },
        {
          gen: 'Smart System (Gen 5 主力)',
          model: 'Performance Line CX (BDU384Y)',
          torque: '85–100 N·m（最高 120 N·m）',
          peak: '600–750 W',
          weight: '2.80 kg',
          spindle: 'ISIS / 2-Bolt 簡化直鎖',
          arch: 'Smart System (CAN-FD)',
          usage: '全功率 E-MTB / All-Mountain / E-SUV 標竿。內部解耦離合消除下坡異音，支援 Rim Magnet 氣嘴感測與 eBike ABS Pro。',
          tierBadge: '旗艦主力'
        },
        {
          gen: 'Smart System (輕量性能)',
          model: 'Performance Line SX (BDU314Y)',
          torque: '55–60 N·m',
          peak: '600 W（高踏頻爆發）',
          weight: '2.00 kg',
          spindle: 'ISIS (160 mm 窄 Q) / 2-Bolt',
          arch: 'Smart System (MPP 整合口)',
          usage: '輕量 E-MTB (SL)、E-Gravel、精品都會運動車。300 W/kg 功重比，搭 CompactTube 400 Wh 可做出極纖細下管。',
          tierBadge: '輕量旗艦'
        },
        {
          gen: 'Smart System (旅行/載重)',
          model: 'Performance Line PX',
          torque: '85–90 N·m',
          peak: '600–700 W',
          weight: '2.90 kg',
          spindle: 'ISIS / 2-Bolt',
          arch: 'Smart System (CAN-FD)',
          usage: '高階 E-Trekking、長途旅行與重載旅遊車。定位介於 Performance 與 CX 之間，高扭力但調校更平順靜音。',
          tierBadge: '高階旅行'
        },
        {
          gen: 'Smart System (特種/高速)',
          model: 'Cargo Line / Performance Speed',
          torque: '85–100 N·m（Cargo 最高 120）',
          peak: '600–750 W',
          weight: '2.80–2.90 kg',
          spindle: 'ISIS',
          arch: 'Smart System (CAN-FD)',
          usage: 'Cargo Line 專為低速重載貨運車調校（最高 400% 助力）；Performance Speed 支援至 45 km/h 高速通勤車 (S-Pedelec)。',
          tierBadge: '載重 / 45k'
        },
        {
          gen: 'Smart System (中階全能)',
          model: 'Performance Line',
          torque: '75 N·m',
          peak: '600 W',
          weight: '2.80–3.20 kg',
          spindle: 'ISIS',
          arch: 'Smart System (CAN-FD)',
          usage: '中階全能 E-Trekking、都會運動與皮帶／內變速車款主力。運轉極安靜，原生支援 eShift 自動電子變速。',
          tierBadge: '中階全能'
        },
        {
          gen: 'Smart System (都會進階)',
          model: 'Active Line Plus',
          torque: '50–60 N·m',
          peak: '~500–600 W',
          weight: '2.70–3.20 kg',
          spindle: 'ISIS',
          arch: 'Smart System (CAN-FD)',
          usage: '都市通勤、丘陵市區與休閒單車。足夠應付橋樑與市區爬坡，且斷電踩踏幾乎無阻力。',
          tierBadge: '都會進階'
        },
        {
          gen: 'Smart System (都會入門)',
          model: 'Active Line',
          torque: '40 N·m',
          peak: '~450 W',
          weight: '2.90 kg',
          spindle: 'ISIS',
          arch: 'Smart System (CAN-FD)',
          usage: '平地代步、入門都會車。輸出柔和好控制、噪音極低、續航表現最長。',
          tierBadge: '都會入門'
        },
        {
          gen: 'Gen 4（舊款主力）',
          model: 'Performance Line CX Gen 4 (BDU374Y)',
          torque: '85 N·m',
          peak: '600 W',
          weight: '2.90 kg',
          spindle: 'ISIS / 3-Bolt 鎖點',
          arch: 'Smart System / 舊 BES2',
          usage: '上一代全功率 E-MTB 主力，3-Bolt 車架鎖點與 Gen 5 不相容，目前正逐步由 Gen 5 接替。',
          tierBadge: '舊款過渡'
        }
      ]
    },
    {
      id: 'avinox',
      brand: 'DJI Avinox',
      subtitle: 'M2S / M2 / M1 全系列分級排序（全線高功重比＋共用鎖點平台）',
      summary: 'DJI Avinox 不走傳統大體積中置路線，全系列皆維持 2.52–2.65 kg 超輕量緊湊鎂合金機身與 800% 最高助力比，主要依「持續／Boost 扭力、峰值功率、防水等級（IP66 vs IP55）與速感介面（4-Pin vs 2-Pin）」分級。',
      rows: [
        {
          gen: '第二代（2026 旗艦）',
          model: 'Avinox M2S',
          torque: '130 N·m 持續 / 150 N·m Boost',
          peak: '1500 W (搭 FP700/RS800) / 1300 W (FS)',
          weight: '2.59 kg',
          spindle: 'ISIS / 緊湊多點鎖附 (173×101×103 mm)',
          arch: 'Avinox 4-Pin (IP66) + BLE',
          usage: '頂級重度 Enduro / 旗艦 E-MTB（如 Amflow PX / PR、Orbea Wild LT）。採扁銅線繞組達 57.9 N·m/kg 極致扭力密度與雙重靜音齒輪（≤45 dBA）。',
          tierBadge: '極致旗艦'
        },
        {
          gen: '第二代（2026 主力）',
          model: 'Avinox M2',
          torque: '110 N·m 持續 / 125 N·m Boost',
          peak: '1100 W',
          weight: '2.65 kg',
          spindle: 'ISIS / 緊湊多點鎖附 (173×101×103 mm)',
          arch: 'Avinox 4-Pin (IP66) + BLE',
          usage: '高階全能 Trail / All-Mountain E-MTB。全電池規格輸出一致、IP66 進階防水防塵、47.2 N·m/kg 扭力密度，平衡性能與操控細膩度。',
          tierBadge: '二代主力'
        },
        {
          gen: '第一代（2024–2025）',
          model: 'Avinox M1',
          torque: '105 N·m 持續 / 120 N·m Boost',
          peak: '850 W / 1000 W Boost',
          weight: '2.52 kg',
          spindle: 'ISIS / 緊湊多點鎖附（與 M2 共用鎖點）',
          arch: 'Avinox 2-Pin 速感 (IP55) + BLE',
          usage: '輕量全功率 Trail / All-Mountain（如 Amflow PL）與高階都會皮帶車（Amflow TL）。全系列最輕量，支援 508W 12A GaN 快充。',
          tierBadge: '一代主力'
        }
      ]
    }
  ],

  // ---------------------------------------------------------------------------
  // Display / Remote / Connect 線束與接頭拓樸圖 (Cable Map)
  // ---------------------------------------------------------------------------
  cableMaps: {
    bosch: {
      title: 'Bosch Smart System (BES3) — Display / Remote / Connect Cable Map',
      principle: '核心拓樸原則：Bosch Smart System 採 CAN-FD 串聯架構，主控端（BRC：LED Remote / Purion 200 / System Controller / Kiox 400C）永遠位於 HMI 串聯鏈的「最末端」；顯示器（BDS / Purion 400 / Intuvia 200）與防盜模組（BCM ConnectModule）串接在馬達與 BRC 之間。',
      topologies: [
        {
          name: 'Option 1 · 純 Remote 極簡配置',
          chain: ['Drive Unit (HMI Port A)', 'HMI Cable (CAN-FD)', 'BRC (LED Remote / Purion 200 / System Controller)', '無線 BLE → Mini Remote (選配)'],
          note: '適合輕量 E-MTB / E-Gravel。若用 System Controller 嵌入上管，建議搭配無線 Mini Remote (CR1620 電池) 於把手切段位。'
        },
        {
          name: 'Option 2 · Remote + 中置顯示器 (串聯)',
          chain: ['Drive Unit (HMI Port A)', 'HMI Cable', 'Display Socket BDS (Kiox 300/500/SmartphoneGrip) 或 Purion 400', 'HMI Cable', 'BRC (LED Remote / System Controller)'],
          note: 'BDS 底座有「前出線 (裝龍頭上/側)」與「後出線 (裝龍頭前)」兩種版本，兩組 HMI 接孔功能完全相同。'
        },
        {
          name: 'Option 3 · 含 ConnectModule (BCM) 防盜追蹤',
          chain: ['Drive Unit (HMI Port A)', 'HMI Cable', 'Bosch ConnectModule (BCM 隱藏於馬達蓋內)', 'HMI Cable', 'Display (BDS)', 'HMI Cable', 'BRC'],
          note: 'BCM 內建 GPS / eBike Alarm，直接串接於馬達與 HMI 之間（同樣兩孔互通）。'
        },
        {
          name: 'Option 4 · System Controller + HMI Y-Cable（Display Ready）',
          chain: ['Drive Unit (HMI Port A)', 'HMI Y-Cable', '分岔 A → System Controller (上管)', '分岔 B → BDS 顯示器（未裝螢幕時空口必須裝 Blind Plug 盲塞！）'],
          note: 'OEM 常用「預留螢幕升級線」方案；若 Purion 400 或 BDS 空出一孔，必須另購 Blind Plug 封堵防進水。'
        }
      ],
      portCoding: [
        { color: '#111827', name: '黑 Signal Black', code: 'A', usage: 'HMI / Remote / ConnectModule (CAN-FD 串聯)' },
        { color: '#38bdf8', name: '淺藍 Light Blue', code: 'DF', usage: '前燈 Frontlight 供電' },
        { color: '#ef4444', name: '紅 Signal Red', code: 'EF', usage: '後燈 Backlight 供電' },
        { color: '#fb923c', name: '橘 Pastel Orange', code: 'B', usage: 'Bosch eBike ABS / HPP+CAN (eShift 電子變速)' },
        { color: '#94a3b8', name: '灰 Traffic Grey', code: 'CH', usage: 'Speed Sensor 輪速感測器（若用 Rim Magnet 則免線）' },
        { color: '#facc15', name: '亮黃 Luminous Yellow', code: 'GH', usage: 'HPP 第三方高功率供電（可插 HPP 或 ABS 口）' },
        { color: '#4ade80', name: '亮綠 Luminous Green', code: 'IHG', usage: 'LPP 第三方低功率供電' },
        { color: '#a855f7', name: '紫 Purple', code: 'H', usage: 'MPP 多功能整合口（BDU314Y SX 專用，經 MPP 分接線引出前燈/後燈/速感）' }
      ],
      matrixCols: ['Intuvia 100 (BLE)', 'Intuvia 200 (2.4" 有線)', 'Purion 400 (1.6" 彩屏)', 'Kiox 300 (BDS)', 'Kiox 500 (BDS)', 'SmartphoneGrip (BDS)'],
      matrixRows: [
        { ctrl: 'LED Remote (BRC3600)', vals: ['✓', '✓', '✓', '✓', '✓', '✓'] },
        { ctrl: 'Purion 200 (BRC3800)', vals: ['△ (背面切頁)', '✓ (固定)', '✕ 不可搭', '✓*', '✓*', '✓*'] },
        { ctrl: 'System Controller + Mini Remote', vals: ['✓', '✓', '✓', '✓', '✓', '✓'] },
        { ctrl: 'Kiox 400C (上管) + Mini Remote', vals: ['✕', '✕', '✕', '✕', '✓', '✓*'] },
        { ctrl: 'System Controller 單獨（無 Mini Remote）', vals: ['✕', '✕', '✕', '✕', '✕', '✕'] }
      ],
      matrixNote: '* 搭配外部螢幕時，主控端按鍵將優先控制主螢幕（Kiox / 手機），Purion 200 原螢幕會鎖定在最後畫面。Purion 200 不可搭配 Purion 400；System Controller 若未配無線 Mini Remote 則不可外接任何顯示器。'
    },
    shimano: {
      title: 'Shimano STEPS / EP — E-TUBE (EW-SD300 / EW-SD50) Cable Map',
      principle: '核心拓樸原則：Shimano 採 E-TUBE 數位匯流排（無極性雙芯線，所有 SD300 接孔可任意互串）。二代 EP801 / EP600 / EP500 全面使用極細 EW-SD300 (Ø2.4 mm)，一代 E6100 / E5100 / E5000 使用較粗 EW-SD50 (Ø5.1 mm)，跨代僅能靠 EW-AD305 轉接且不可混用一二代 BMS 電池。',
      topologies: [
        {
          name: 'Option 1 · 二代 E-MTB 標準配置（SC-EN600 / SC-EN610 彩屏）',
          chain: ['二代電池 (BT-EN805/806 或 Darfon)', '主電源線', 'Drive Unit (EP801 / EP600)', 'EW-SD300', 'Display (SC-EN600/610，內建 BLE/ANT+)', 'EW-SD300', '左手開關 (SW-EN600-L)'],
          note: 'SC-EN600 內建電源鍵與無線晶片，可省去上管獨立開關；馬達另一組 SD300 孔可直連 Di2 電子後變（XT M8150 / CUES Di2）啟用 FREE SHIFT / AUTO SHIFT。'
        },
        {
          name: 'Option 2 · 二代極簡無螢幕配置（上管開關＋碼錶連線）',
          chain: ['Drive Unit (EP801 / EP600)', 'EW-SD300', '上管整合開關 (EW-SW310 / EN100 無線模組)', 'EW-SD300', '左手開關 (SW-EN600-L)'],
          note: '將電量／模式資訊透過 ANT+ / BLE 推送至 Garmin / Wahoo 碼錶，把手完全零螢幕，為輕量全避震 E-MTB 常見配置。'
        },
        {
          name: 'Option 3 · 一代通勤系統（E6100 / E5100 / E5000）',
          chain: ['一代電池 (BT-E8010/8035)', '主電源線', 'Drive Unit (E6100/E5100)', 'EW-SD50 (Ø5.1 mm)', 'Display (SC-E6100 / SC-E5000 整合左手開關)'],
          note: '若需在 SD50 舊系統上接 SD300 新周邊，須加裝 EW-AD305 轉接頭；全車僅允許「單一」具無線晶片的單元，不可並聯兩組無線主機。'
        }
      ],
      ports: [
        { port: 'Battery Power Port', spec: '專用高電流主電源座（一代與二代 BMS 通訊協定不相容）' },
        { port: 'E-TUBE Port ×2–3 (SD300)', spec: 'Ø2.4 mm 細線，連接 Display、開關、Di2 後變（XT M8150 / CUES / Nexus Di2）' },
        { port: 'Speed Sensor Port', spec: '專接後輪碟盤磁鐵感測器 (EW-SS301 / EW-SS302)' },
        { port: 'Light Port (前/後燈)', spec: '12V 直流輸出（EP801/EP6 總輸出可達 24 W，須於 E-TUBE PROJECT 開啟）' },
        { port: 'AUX / CAN 擴充口 (EP801/EP6)', spec: '可供第三方 CAN 碼錶或電子避震／ABS 系統通訊整合' }
      ]
    },
    avinox: {
      title: 'DJI Avinox (M1 / M2 / M2S) — 極簡高整合 Cable Map',
      principle: '核心拓樸原則：DJI Avinox 採消費電子級極簡星狀架構——馬達只拉「單條主訊號線 (Main Cable)」進上管 2" OLED 觸控主控螢幕，左右手把控制器全面採「無線藍牙 (BLE)」配對，徹底省去頭管／龍頭內穿線地獄！',
      topologies: [
        {
          name: '標準全無線把手配置（M1 / M2 / M2S 通用）',
          chain: ['Avinox 電池 (FS600 / FS800 / FP700 / RS800)', '高電流主電源線', 'Drive Unit (M1 / M2 / M2S)', 'Control Display Main Cable (單條貫穿下管/上管)', '上管 2" OLED 觸控螢幕 (DP100 / DP100-F / DPC100)', '無線 BLE ══▶ 左手＋右手無線控制器'],
          note: '上管 OLED 螢幕本身即為主控核心（內建 GPS、4G LTE 防盜模組、氣壓計與藍牙），左右無線控制器獨立供電、免走線至龍頭。'
        },
        {
          name: '進階周邊擴充（SRAM AXS 直供＋高流明車燈）',
          chain: ['Drive Unit 擴充口', '① 輪速感測線 (M1: 2-Pin 500 mm；M2/M2S: 4-Pin 550–800 mm + 42T 柵格環)', '② SRAM AXS 專用電源線 (780 mm 直供後變)', '③ 前/後燈線 (原廠 1200 lm / Supernova / Lupine)'],
          note: '⚠️ 設計注意：M1 與 M2/M2S 的輪速感測接頭不同（2-Pin vs 4-Pin），且 M2S 欲解鎖 1500 W 峰值必須搭配高放電率 FP700 或 RS800 電池。'
        }
      ],
      ports: [
        { port: 'Battery Main Power', spec: '高電流電池主線（相容 FS600 / FS800 內藏式與 FP700 / RS800 快拆式）' },
        { port: 'Control Display Main Cable', spec: '單條整合供電＋高速通訊線連接上管 OLED 螢幕（另提供 Y-Splitter 分接線）' },
        { port: 'Speed Sensor Port', spec: 'M1 為 2-Pin 磁鐵感測；M2 / M2S 升級為 4-Pin 高頻感測＋42T 柵格感應環（精準防打滑）' },
        { port: 'Wireless Controller (L / R)', spec: '左右手把完全無線藍牙連接上管主機（左控助力/Boost，右控頁面/設定）' },
        { port: 'Auxiliary / Light / AXS Port', spec: '支援原廠 1200 lm 前燈、尾燈及 780 mm SRAM AXS 電子後變直供電源線' },
        { port: 'Charging Port (車架充電口)', spec: '支援 4A (168W) 標準充與 12A (508W) GaN 超級快充（圓頭／方頭規格依車架配置）' }
      ]
    }
  },

  // ---------------------------------------------------------------------------
  // Bosch 次世代高功率馬達設計規範速查（匿名去識別化 R&D 工程參考）
  // ---------------------------------------------------------------------------
  boschNextGenGuide: {
    title: 'Bosch 次世代高功率馬達設計規範查詢（匿名去識別化 R&D 參考）',
    subtitle: '涵蓋次世代高功率平台三種版本（V1 標準多介面 / V2 輕量窄軸 / 輕量高扭巡航版）之核心規格、統一車架鎖點、60 Nm 鎖環、安裝角與 IMU 校準、電氣埠位、散熱流道及 ISO 4210-6 剛性測試規範。已移除未公開型號與內部料號圖號。',
    variants: [
      {
        metric: '最大峰值功率 (Max Power)',
        v1: '1500 W',
        v2: '1500 W',
        touring: '1000 W',
        note: '全系列皆屬次世代高功率平台，需搭配對應高放電率電池與散熱流道。'
      },
      {
        metric: '最大扭力 (Max Torque)',
        v1: '150 Nm',
        v2: '150 Nm',
        touring: '120 Nm',
        note: '高扭力輸出，後三角剛性、花鼓棘輪與鎖環扭力須按高扭規範驗證。'
      },
      {
        metric: '馬達本體重量 (Mass)',
        v1: '~2.4 kg',
        v2: '~2.3 kg (-100 g)',
        touring: '~2.1 kg',
        note: 'V2 較 V1 減重約 100 g 且外觀更對稱；巡航版進一步輕量化至 ~2.1 kg。'
      },
      {
        metric: '最大允許 Q-Factor',
        v1: '198 mm',
        v2: '188 mm (-10 mm 軸長)',
        touring: '198 mm',
        note: 'V2 曲柄軸縮短 10 mm，踩踏更緊湊且離地高增加；設計後下叉須留意曲柄內側間隙。'
      },
      {
        metric: '最大允許曲柄長 / 曲柄介面',
        v1: '175 mm / ISIS',
        v2: '175 mm / ISIS',
        touring: '175 mm / ISIS',
        note: '全系列沿用 ISIS 花鍵介面，最大允許曲柄長度 175 mm。'
      },
      {
        metric: '最大 Chainline 與齒盤接觸面',
        v1: 'max. 58 mm',
        v2: 'max. 58 mm（接觸面距車架中心 ≠ V1）',
        touring: 'max. 58 mm',
        note: '⚠️ V2 齒盤 Spider 接觸面至車架中心距離與 V1 不同，兩者齒盤偏置不可直接混用。'
      },
      {
        metric: '騎乘分級核准 (DIN EN 17406:2020-11)',
        v1: 'Class 1, 2, 3, 4, 5*, 6',
        v2: 'Class 1, 2, 3, 4, 5, 6',
        touring: 'Class 1, 2, 3, 4, 5*, 6',
        note: '涵蓋越野與重度下坡分級（*第 5 類依最終認證確認）。'
      },
      {
        metric: '速度感測器支援',
        v1: '輪框磁鐵 或 有線感測器 (經 H-Cable)',
        v2: '僅限輪框磁鐵 (Rim Magnet Only)',
        touring: '輪框磁鐵 或 有線感測器 (經 H-Cable)',
        note: '⚠️ V2 無有線輪速感測埠，車架與輪組必須全面對應輪框磁鐵配置。'
      },
      {
        metric: '鏈蓋 / 皮帶張力輪鎖點',
        v1: '支援（2× M5 螺孔，9 kN 軸向耐受）',
        v2: '無此鎖點介面',
        touring: '支援（與 V1 相同）',
        note: '若車種需裝全包鏈蓋或馬達端皮帶張力輪，必須選用 V1 或巡航版殼體。'
      }
    ],
    mountingRules: [
      {
        category: '統一車架鎖點 (Narrow vs. Wide)',
        spec: 'Narrow 窄版：前/後鎖點皆核准；Wide 寬版：僅限前鎖點',
        detail: 'V1 與 V2 皆適用同一套統一車架介面。Wide 寬版介面僅核准用於前鎖點，須搭配專用寬版套筒、螺絲與 Narrow-Wide 轉接件。'
      },
      {
        category: '馬達安裝螺絲鎖附扭力',
        spec: '30 Nm（精度 < 5%，實測校準 30 ± 2 Nm）',
        detail: '先將套筒預組於螺絲上，放入馬達後旋入至與專用螺帽接觸再上扭力。動態疲勞測試時須搭配壓入式防滑襯套 (Friction Sleeve)。'
      },
      {
        category: '防滑襯套壓裝與更換規範',
        spec: '手動壓床壓至定位 (on block)，每次疲勞測試後更換',
        detail: '壓裝時專用壓頭不可壓傷襯套端面的金字塔型防滑凸點 (Pyramid geometry burls)；每次完成 ISO 4210-6 踩踏疲勞測試後必須更換新品。'
      },
      {
        category: '次世代大盤鎖環 (Lockring)',
        spec: '左旋螺紋 (Left-hand) · 扭力升級至 60 Nm',
        detail: '幾何外型與前代相容但升級為高強度黑色材質，緊固扭力提高至 60 Nm，需同步更新產線扭力扳手設定並搭配專用 O-Ring。'
      },
      {
        category: '鏈蓋 & 皮帶張力輪鎖點 (僅 V1/巡航版)',
        spec: '2× M5 內螺紋 · 建議 M5×14 (10.9 級) · 強制螺紋膠',
        detail: '必須使用微膠囊或同級螺紋鎖固劑；內螺紋最大軸向負載達 9 kN（最小有效咬合牙深 ≥ 6.9 mm）。V2 無此鎖點。'
      },
      {
        category: '外觀整合飾蓋設計彈性',
        spec: 'Logo Bezel 必裝 (每 ~5° 定位) · Ring Bezel 可由車架取代',
        detail: '標誌飾蓋與散熱鰭片外殼為必裝件；外環飾圈 (Ring Bezel) 為選配卡扣件，車架設計可直接以車架造型包覆取代外環，提升整體視覺整合度。'
      }
    ],
    angleAndElectrical: {
      angleRange: '-10° 至 +90°（V1 / V2 / 巡航版全系列一致）',
      imuRules: [
        '全系列馬達皆內建 IMU 慣性感測器供 ABS 系統使用，OEM 出廠前必須透過診斷工具寫入實際馬達安裝角。',
        '量測條件：成車完整組裝放置於水平地面、避震器維持 0% SAG（完全伸展無下沉）。',
        '不同車架尺寸（如 S / M / L / XL）的幾何差異可能導致實際安裝角不同，需分尺寸確認。',
        '允許誤差上限：系統設定值與實車實際安裝角偏差不可超過 ±3°。'
      ],
      ports: [
        { idx: '1', name: 'Battery Port', v1: '標配（主電池電源）', v2: '標配（主電池電源）', note: '高電流主電源介面' },
        { idx: '2', name: 'HMI Port（次世代新介面）', v1: '標配', v2: '標配', note: '連接次世代顯示與控制系統' },
        { idx: '3', name: 'ACP 36V 輔助電源埠（新介面）', v1: '標配', v2: '標配', note: '供多通道車身控制盒 (Multi-Channel) 使用' },
        { idx: '4', name: 'ABS / 12V 第三方 HPP + CAN', v1: '標配（峰值 3.5A / 持續 1A）', v2: '標配（可軟體切換為 Y 線前後燈 12V 2.5A）', note: 'V2 可經診斷工具彈性設定為 ABS/HPP 或前後燈共埠' },
        { idx: '5', name: '12V 前燈埠 / H-Cable 複合埠', v1: '標配（與尾燈合計 2.5A 持續）', v2: '無（改由埠 4 搭 Y 線）', note: 'V1 可經 H-Cable 同時分接有線速度感測器 + 前後燈' },
        { idx: '6', name: '12V 尾燈埠', v1: '標配（與前燈合計 2.5A 持續）', v2: '無（改由埠 4 搭 Y 線）', note: '前後燈總持續電流上限 2.5A' },
        { idx: '7', name: '第二組 ABS / 12V HPP + CAN', v1: '標配（峰值 3.5A / 持續 1A）', v2: '無', note: '僅 V1 提供雙 HPP+CAN 擴充埠' }
      ]
    },
    coolingRules: [
      {
        title: '表面溫升法規上限 (> 85°C 警示)',
        level: 'warn',
        text: '高負載運轉期間馬達外殼表面溫度可能超過 85°C，車架包覆與防護設計必須滿足 DIN EN 15194 與 UL 2849 防燙安全法規。'
      },
      {
        title: '功率電子區 vs. 馬達定子區散熱分工',
        level: 'info',
        text: '功率電子散熱面的氣流對「延後降載起始時間 (tStartDerating)」影響最關鍵；馬達定子本體則為最高溫熱源，特別需要讓直接氣流掠過大盤側 (Drive Side) 散熱面。'
      },
      {
        title: '護蓋流道設計：前開進氣、後開排氣',
        level: 'ok',
        text: '嚴禁設計全密閉護蓋（會大幅提早觸發降載並加重功率衰減）。建議順應騎乘氣流方向，於護蓋前方開進氣口 (Air Inlet)、後方開排氣口 (Air Outlet) 建立貫穿風道。'
      }
    ],
    stiffnessAndTesting: {
      duStiffness: [
        { variant: 'V1 標準多介面版', longitudinal: '61 kN/mm', torsHoriz: '910 Nm/°', torsVert: '510 Nm/°' },
        { variant: 'V2 輕量緊湊窄軸版', longitudinal: '61 kN/mm', torsHoriz: '1141 Nm/°', torsVert: '715 Nm/°' },
        { variant: '整合變速箱版參考', longitudinal: '44 kN/mm', torsHoriz: '489 Nm/°', torsVert: '489 Nm/°' }
      ],
      frameDesignTips: [
        '【低跨點 / Wave 車架防呆】開放式 U 型馬達座抗扭剛性嚴重不足，且不對稱剛性會把扭轉中心推離鎖點；必須增加大體積補強板 (Gusset) 或內部加強肋 (Rib)，將扭轉中心拉近馬達座介面。',
        '【後鎖點側向剛性】過於單薄外伸的後鎖點耳片容易在踩踏側向力下變形失效，需加寬側向支撐截面積並與下管/立管形成封閉力流。',
        '【BTSI 頭管扭轉剛性實測】後勾爪全向固定（僅允許繞後軸旋轉）、大盤側朝測試台面、頭管垂直支撐、下管止滑；全避震車以剛性桿取代後避震（設定約 20% SAG）。須分別測「無假馬達」與「裝鋼製假馬達 (30 ± 2 Nm)」之位移（預壓 2 分鐘卸載後再載重 2 分鐘量測）。',
        '【FEA 剛性模擬邊界】螺絲預緊力 20 kN；橡膠/防滑墊摩擦係數在預緊步設 0.1、載重步設 0.4；施加 100 Nm 扭轉載重於 U2 方向；馬達本體以 6 個參考節點 (前後殼體、前後護蓋、左右曲柄軸) 保留 1–6 自由度建立剛性矩陣。',
        '【ISO 4210-6 動態測試更換】以實機測試時每次踩踏疲勞測試後須更換馬達；以鋼製動態假馬達測試時每次測試後須更換防滑襯套。異常偏位時請重新清潔假馬達接觸面並複緊後軸與鎖點螺絲。'
      ]
    }
  }
};


