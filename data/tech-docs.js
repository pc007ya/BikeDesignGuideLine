window.BIKE_GUIDE_DATA = window.BIKE_GUIDE_DATA || {};

window.BIKE_GUIDE_DATA.techDocs = {
  intro: '本圖庫所有技術圖面與公差表格皆擷取自 Shimano（2026–2027 Compatibility Ver 2.9）、SRAM（© 2026 Frame Fit Specifications / AXS Compatibility Map / UDH Manual）與 Gates Carbon Drive 官方技術手冊。點擊任一圖卡可開啟全螢幕高清放大檢視（Lightbox），並附官方原始文件連結。',
  docs: [
    // ==================== SHIMANO ====================
    {
      id: 'doc-shimano-c558',
      brand: 'Shimano',
      module: 'drivetrain',
      docCode: 'Shimano C-558 · Ver 2.9 (2026-11)',
      title: '12 速 MTB MICRO SPLINE 後傳動相容圖 (含 M9250/M8250 無線 Di2)',
      image: 'assets/docs/shimano_c558_mtb12.png',
      sourceUrl: 'https://productinfo.shimano.com/en/compatibility/C-433',
      summary: '官方 2026–2027 最新 12 速 MTB 完整匹配圖，涵蓋機械 (M9100/M8200/M8100/M7200/M6200)、無線 Di2 (M9250/M8250/M6250) 與 E-Bike 專用後變 (M9260/M8260/M6260/M8150)。',
      takeaways: [
        'CS-M9200-12 / CS-M8200-12 (9-45T) 標註 *3「Do not use for E-BIKE」，E-Bike 限用 10-51T！',
        'RD-M9260-12 / RD-M8260-12 / RD-M6260-12 / RD-M8150-12 標註 *2「Only for E-BIKE」（由馬達主電池供電）。',
        'ST-R9271 / ST-R8171 / ST-R7170 / ST-RX825 彎把 Di2 變把可直接無線配對 M9250 / M8250 / M6250 MTB 後變！'
      ]
    },
    {
      id: 'doc-shimano-c435',
      brand: 'Shimano',
      module: 'drivetrain',
      docCode: 'Shimano C-435 · Ver 2.9 (2026-11)',
      title: 'CUES / LINKGLIDE 11 速機械與 Di2 相容圖',
      image: 'assets/docs/shimano_c435_linkglide11.png',
      sourceUrl: 'https://productinfo.shimano.com/en/compatibility/C-433',
      summary: '完整列出 LINKGLIDE 11s（U8000 / U6000 / XT M8130 / M8230 / E-Bike Di2 M9260-11L / U8050）之變把、後變、飛輪與鏈條組合。',
      takeaways: [
        'LINKGLIDE 11s 飛輪 (CS-LG700/600/400-11) 提供 11-45T 與 11-50T，全系列通用 11 速鏈條 (CN-LG500 / CN-HG601/701/901)。',
        'RD-U8050-SGS 與 RD-U6070 支援 E-BIKE 或 Q\'AUTO (FH-U6060) 自動發電變速花鼓。',
        'LINKGLIDE 與傳統 HG (HYPERGLIDE) 拉線比不同，嚴禁混搭！'
      ]
    },
    {
      id: 'doc-shimano-c454',
      brand: 'Shimano',
      module: 'drivetrain',
      docCode: 'Shimano C-454 · Ver 2.9 (2026-11)',
      title: 'GRX 1x12s（機械 & 無線 Di2 Mullet）相容圖',
      image: 'assets/docs/shimano_c454_grx12.png',
      sourceUrl: 'https://productinfo.shimano.com/en/compatibility/C-454',
      summary: '清楚對照 GRX RX820 / RX610 機械與 RX825 / RX715 無線 Di2 1x12s 搭配 MICRO SPLINE 花鼓與 MTB 飛輪規則。',
      takeaways: [
        'GRX 1x12s 必須採用 MICRO SPLINE 花鼓（O.L.D. 142 mm 如 WH-RX880 / FH-TC500-MS），與 GRX 2x12s 的 HG spline L2/L 不同！',
        'ST-RX825 / ST-RX715-R 與公路 12s Di2 變把可無線控制 RD-RX827-SGS / RD-M9250 / RD-M8250 / RD-M6250。',
        'RD-RX822-GS 對應 10-45T；RD-RX822-SGS 對應 10-51T。'
      ]
    },
    {
      id: 'doc-shimano-c649',
      brand: 'Shimano',
      module: 'drivetrain',
      docCode: 'Shimano C-649 · Ver 2.9 (2026-11)',
      title: 'LINKGLIDE 飛輪與 FREEHUB 棘輪座官方對照表',
      image: 'assets/docs/shimano_c649_lg_freehub.png',
      sourceUrl: 'https://productinfo.shimano.com/en/compatibility/C-649',
      summary: '新進工程師開花鼓 BOM 必查！揭露 LINKGLIDE 9/10/11s 飛輪裝在 HG spline M 與 HG spline L 棘輪座上的關鍵限制。',
      takeaways: [
        '【紅線】LINKGLIDE 飛輪完全不相容 MICRO SPLINE 棘輪座！',
        '裝在 HG spline L (Road 12/11s，如 FH-TC500-HL / FH-R7070) 時，必須加裝 1.85 mm 墊片 (*1)。',
        '部分舊款非 Boost 135/142 HG spline M 花鼓（如 FH-M8010 / FH-MT400 / FH-TX505）裝 11 速 LINKGLIDE 標註 - *2「後變與鋼絲可能干涉」，須改選 Boost 148 或新款 FH-TC500-HM / FH-QC400-HM！'
      ]
    },

    // ==================== SRAM ====================
    {
      id: 'doc-sram-axs-elec',
      brand: 'SRAM',
      module: 'drivetrain',
      docCode: 'SRAM GEN.0000000005877 Rev AC (© 2026)',
      title: 'SRAM AXS 電子元件全生態相容圖 (Primary / System / Controller)',
      image: 'assets/docs/sram_axs_compat_2026.png',
      sourceUrl: 'https://www.sram.com/globalassets/document-hierarchy/compatibility-map/road/axs-components-compatibility-map.pdf',
      summary: '2026 最新官方 AXS 無線電子相容矩陣：涵蓋 Eagle Powertrain、Flight Attendant 避震、T-Type/Eagle MTB 後變、Road/XPLR 後變、Reverb AXS 與所有彎把/平把控制器。',
      takeaways: [
        '所有 AXS 彎把與平把控制器皆可跨車種無線配對 Road、XPLR、Eagle AXS 或 T-Type 後變。',
        '系統最多可配對 4 組 Wireless Blips（但 Wireless Blips 不可控制升降座管或 Flight Attendant）。',
        '與 Eagle Powertrain 系統搭配時僅支援 AXS Pod 控制器。'
      ]
    },
    {
      id: 'doc-sram-axs-mech',
      brand: 'SRAM',
      module: 'drivetrain',
      docCode: 'SRAM GEN.0000000005877 Rev AC · p.2 (© 2026)',
      title: 'SRAM 機械傳動相容圖 (Road Flattop / XPLR 13s / Eagle / T-Type)',
      image: 'assets/docs/sram_axs_mech_compat_2026.png',
      sourceUrl: 'https://www.sram.com/globalassets/document-hierarchy/compatibility-map/road/axs-components-compatibility-map.pdf',
      summary: '一次看懂 Road Flattop (10-26~10-46T XPLR 13s)、傳統 Eagle (11-50/10-50/10-52T) 與 Eagle Transmission T-Type (10-52T / DH 11-24T) 的鏈條、飛輪、大盤嚴格分界。',
      takeaways: [
        '【官方 E-Bike 禁令 Note 4】CS-XS-1299-A1 (XX SL 飛輪)、CN-TTYP-XXSL-A1 (XX SL 鏤空鏈條)、CN-RIV-D1 與 CN-APX-D1 皆「不可」用於 E-Bike！',
        'Road Flattop 鏈條、Eagle 傳統鏈條、T-Type Flattop 鏈條三大體系不可混用。',
        'Gravel 142 O.L.D. 車架若要組 Mullet (1x Road Wide 大盤 + Eagle/T-Type 後變)，須核對 MTB Frame Fit Spec 之飛輪與後變間隙。'
      ]
    },
    {
      id: 'doc-sram-ttype-crank',
      brand: 'SRAM',
      module: 'standards',
      docCode: 'SRAM GEN.0000000008642 Rev F · p.22 (© 2026)',
      title: 'Eagle Transmission T-Type 大盤與車架後下叉間隙 CAD 尺寸表',
      image: 'assets/docs/sram_t_type_crank_clearance.png',
      sourceUrl: 'https://www.sram.com/globalassets/document-hierarchy/frame-fit-specifications/mtb/eagle-transmission-and-dh-transmission-frame-fit-specifications.pdf',
      summary: '設計 MTB / E-MTB 傳動側後下叉 (Drive-Side Chainstay) 必備官方尺寸表：標示 55 mm Chainline、W1/W2/W5 寬度與 30T–38T 齒盤半徑 L3。',
      takeaways: [
        'T-Type 齒盤外緣半徑 L3：30T = 64.3 mm、32T = 68.3 mm、34T = 72.3 mm、36T = 76.4 mm、38T = 80.4 mm。',
        '主流 X0 / GX / S1000 / Eagle 90：CL = 55 mm、Q-Factor = 174 mm、W2 = 53 mm、W5 = 73.5 mm (DUB MTB Wide, 3 mm offset)。',
        '若配置曲柄護套 (Crank Boot)，須於曲柄端面額外預留 1.5 mm 間隙。'
      ]
    },
    {
      id: 'doc-sram-udh-cad',
      brand: 'SRAM',
      module: 'standards',
      docCode: 'SRAM GEN.0000000008642 Rev F · p.7 (© 2026)',
      title: 'SRAM UDH 無吊耳勾爪介面 (Hangerless Interface Variant 1) 3D CAD',
      image: 'assets/docs/sram_udh_variant1_cad.png',
      sourceUrl: 'https://www.sram.com/globalassets/document-hierarchy/frame-fit-specifications/mtb/eagle-transmission-and-dh-transmission-frame-fit-specifications.pdf',
      summary: '展示符合 SRAM UDH & Full Mount 後變規格的車架勾爪 3D 結構、剖面與防轉止擋面設計，確保 T-Type 與 XPLR 13s 順利夾鎖。',
      takeaways: [
        '車架必須具備明確的防轉止擋結構 (Rotational Stop Tab / Hanger Pocket) 以定義 UDH 角度位置。',
        '座標原點基準：X 軸對齊後花鼓軸心，X 平面對齊傳動側花鼓端蓋接觸面。',
        'Road / Gravel AXS 使用 UDH 時，須額外驗證 Road Keep Out Zone (90-7518-190-130) 避免干涉。'
      ]
    },
    {
      id: 'doc-sram-udh-torque',
      brand: 'SRAM',
      module: 'standards',
      docCode: 'SRAM UDH Manual 95-7918-014-000 Rev C · p.9 (© 2026)',
      title: 'SRAM UDH 安裝方向、左旋反牙與 25 N·m 鎖固規範',
      image: 'assets/docs/sram_udh_torque_assembly.png',
      sourceUrl: 'https://www.sram.com/globalassets/document-hierarchy/user-manuals/sram-mtb/drivetrain/udh-universal-derailleur-hanger-user-manual.pdf',
      summary: '試車/產線組裝必讀官方圖解：UDH 螺絲為「左牙反螺紋 (逆時針鎖緊)」，且嚴禁塗抹黃油於 UDH 螺紋！',
      takeaways: [
        '【官方 NOTICE】嚴禁在 UDH 吊耳內牙或 UDH 螺絲外牙塗抹黃油（Do NOT apply grease）！',
        'UDH 固定螺絲為「左旋反牙 (Left-Hand Threaded)」，須使用支援逆時針的雙向扭力扳手鎖至 25 N·m (221 in-lb)。',
        '貫通軸牙距固定為 M12 × P1.0（傳統正牙，順時針鎖入）。'
      ]
    },
    {
      id: 'doc-sram-t47',
      brand: 'SRAM',
      module: 'standards',
      docCode: 'SRAM 2024 Road Frame Fit Spec · p.58',
      title: 'T47 五通車架加工公差 CAD 規範 (T47 68 / 77-A / 85.5)',
      image: 'assets/docs/sram_road_t47_bb.png',
      sourceUrl: 'https://www.sram.com/globalassets/document-hierarchy/frame-fit-specifications/road/2024-road-frame-fit-specifications.pdf',
      summary: '官方 T47 五通殼體剖面圖與加工公差：包含螺紋規格、最小牙深、內孔徑與三種殼寬對稱基準。',
      takeaways: [
        '螺紋規格：非傳動側 (NDS) 為 M47 × 1 - 4H RH (正牙)；傳動側 (DS) 為 M47 × 1 - 4H LH (反牙)。',
        '關鍵加工尺寸：殼寬公差 W ±0.5 mm、兩側最小有效牙深 14 mm MIN、內部通孔 Ø45.5 mm MIN。',
        '三種標準寬度：T47 68 (34/34)、T47 77-A 非對稱 (DS 34 / NDS 42.75)、T47 85.5 內鎖式 (42.75/42.75)。'
      ]
    },
    {
      id: 'doc-sram-flatmount',
      brand: 'SRAM',
      module: 'standards',
      docCode: 'SRAM 2024 Road Frame Fit Spec · p.85',
      title: 'Flat Mount 後下叉穿孔碟煞座 CAD 尺寸與公差表 (140–220 mm)',
      image: 'assets/docs/sram_flat_mount_frame.png',
      sourceUrl: 'https://www.sram.com/globalassets/document-hierarchy/frame-fit-specifications/road/2024-road-frame-fit-specifications.pdf',
      summary: '官方 Flat Mount 後車架碟煞座完整幾何公差圖：含 34 mm 孔距、安裝面厚度標準、平行度與 140/160/180/200/220 碟盤對應 A/B/C/H 尺寸。',
      takeaways: [
        '兩螺絲孔距 34 mm，孔寬 5.2 ±0.1 mm，Boss 最小外徑 Ø14 mm MIN，安裝面不可上漆 (Free from paint)。',
        '後下叉鎖固區標準厚度：10 / 15 / 20 / 25 / 30 / 35 / 40 ±0.5 mm，上下接觸面平行度 ≤ 0.15 mm！',
        '原生 140 mm 座 (A=16.0, B=36.5)；原生 160 mm 座 (A=21.0, B=45.0)；142/148/157 花鼓對應 C = 7.05 mm。'
      ]
    },

    // ==================== GATES CARBON DRIVE ====================
    {
      id: 'doc-gates-framebreak',
      brand: 'Gates',
      module: 'driveSystems',
      docCode: 'Gates Carbon Drive Technical Manual · p.7',
      title: 'Gates 皮帶車架後三角開口設計實例 (Frame Break)',
      image: 'assets/docs/gates_frame_break.png',
      sourceUrl: 'https://kentie.net/article/endeavour8/gates-tech-manual-en.pdf',
      summary: '官方展示三種主流後三角開口 (Frame Break) 實車機構：後上叉聯軸器、滑動勾爪開口與鎖固式後上叉閘門。',
      takeaways: [
        '由於碳纖皮帶為封閉無接頭環帶（不可切斷），車架後三角「必須」規劃開口或改採高架後下叉 (Elevated Chainstay)。',
        '勾爪整合式開口與後上叉 CNC 接合處須確保高疲勞壽命，避免踩踏異音與螺絲鬆脫。'
      ]
    },
    {
      id: 'doc-gates-stiffness',
      brand: 'Gates',
      module: 'driveSystems',
      docCode: 'Gates Carbon Drive Technical Manual · p.9',
      title: 'Gates 後三角剛性標準 (X/Y Quotient) 與曲柄偏擺公差',
      image: 'assets/docs/gates_stiffness_runout.png',
      sourceUrl: 'https://kentie.net/article/endeavour8/gates-tech-manual-en.pdf',
      summary: '車架廠送測 Gates（德國/台灣/美國研發中心）必過的剛性指標與大盤偏擺量測規範。',
      takeaways: [
        '【剛性門檻】MTB / Trekking / Cargo / 中置馬達 E-Bike / Rohloff：X Quotient ≥ 5.0 kg/mm、Y Quotient ≥ 26.5 kg/mm。',
        '【剛性門檻】城市通勤 / 輪轂馬達車：X Quotient ≥ 4.0 kg/mm、Y Quotient ≥ 22.0 kg/mm。',
        '【曲柄/前齒盤偏擺公差】徑向跳動 (Radial Runout) ≤ 0.25 mm；軸向端面偏擺 (Axial Runout) ≤ 1.0 mm！'
      ]
    },
    {
      id: 'doc-gates-alignment',
      brand: 'Gates',
      module: 'driveSystems',
      docCode: 'Gates Carbon Drive Technical Manual · p.10',
      title: 'Gates 後三角三大對齊公差圖解 (±1.0 mm & ±0.3°)',
      image: 'assets/docs/gates_alignment_tolerances.png',
      sourceUrl: 'https://kentie.net/article/endeavour8/gates-tech-manual-en.pdf',
      summary: '詳細定義影響皮帶壽命、異音與防脫帶的三項車架幾何公差：中心線偏移與五通/後軸雙平面平行度。',
      takeaways: [
        '中心線偏移 (Centerline Offset)：1/2 後勾爪開檔距離公差必須控制在 ±1.0 mm 以內。',
        '垂直平面軸線偏角 (Vertical Plane-Axis Rotation)：五通軸與後花鼓軸平行度 ≤ ±0.3°！',
        '水平平面軸線偏角 (Horizontal Plane-Axis Rotation)：五通軸與後花鼓軸平行度 ≤ ±0.3°！'
      ]
    },
    {
      id: 'doc-gates-tension',
      brand: 'Gates',
      module: 'driveSystems',
      docCode: 'Gates Carbon Drive Technical Manual · p.12',
      title: 'Gates 皮帶張力建議表 (Hz / lbs) 與 Krikit 張力計量測法',
      image: 'assets/docs/gates_tension_hz.png',
      sourceUrl: 'https://kentie.net/article/endeavour8/gates-tech-manual-en.pdf',
      summary: '官方張力頻率 (Hz) 與磅數 (lbs) 建議表、Krikit 張力計單指操作警告，以及 CDN 系統的明確使用限制。',
      takeaways: [
        '內變速花鼓 (IGH)：35–50 Hz (28–40 lbs)；登山車/單速平順騎乘：45–60 Hz (35–45 lbs)；爆發/重度越野：60–75 Hz (45–53 lbs)。',
        '量測時曲柄每轉 1/4 圈量測一次（至少 3 次），使用 Krikit 張力計限單指按壓 (One-finger operation)。',
        '【官方禁令】CDN 等級「嚴禁」用於 MTB、中置馬達 E-Bike、變速箱 (Pinion)、死飛或長途旅行車！'
      ]
    },
    {
      id: 'doc-gates-beltline',
      brand: 'Gates',
      module: 'driveSystems',
      docCode: 'Gates Carbon Drive Technical Manual · p.52',
      title: 'Gates Beltline 量測基準定義圖 (O.L.D. / LCL / Dim A)',
      image: 'assets/docs/gates_beltline_dim_a.png',
      sourceUrl: 'https://kentie.net/article/endeavour8/gates-tech-manual-en.pdf',
      summary: '定義後花鼓 O.L.D.、車架中心線 (Frame Centerline) 與 Beltline 的精確量測關係，並附 Enviolo 45.5 / 48.7 mm 規格。',
      takeaways: [
        '所有官方 Beltline 數據皆定義在「後皮帶輪印刷 Logo 朝外（遠離車架中心線）」之安裝方向。',
        'Enviolo CVP 135/142 O.L.D. 標準 Beltline = 45.5 mm；148 O.L.D. (SP/CA) = 48.7 mm。',
        '設計車架前齒盤與後下叉間隙時，Gates 官方規定最小間隙 ≥ 2.0 mm。'
      ]
    },
    {
      id: 'doc-gates-centerdist',
      brand: 'Gates',
      module: 'driveSystems',
      docCode: 'Gates Carbon Drive Technical Manual · p.6',
      title: 'Gates 中心距調整行程規範 (12 mm = -10 mm 安裝 + 2 mm 張緊)',
      image: 'assets/docs/gates_center_distance_p6.png',
      sourceUrl: 'https://kentie.net/article/endeavour8/gates-tech-manual-en.pdf',
      summary: '定義車架設計皮帶張力調整機構時的最小軸距移動範圍，以及嚴禁張力狀態硬撬皮帶的安裝準則。',
      takeaways: [
        '單一齒比至少需 12 mm 中心距移動行程：比名義值短 10 mm（徒手安裝）+ 長 2 mm（拉緊與公差吸收）。',
        '若需相容多組前後齒數或 Rohloff 系統，建議提供 16–30 mm 調整範圍。',
        '使用偏心五通 (EBB) 時因調整行程有限，必須極精準反算後下叉長度。'
      ]
    },
    {
      id: 'doc-gates-dropouts',
      brand: 'Gates',
      module: 'driveSystems',
      docCode: 'Gates Carbon Drive Technical Manual · p.8',
      title: 'Gates 後勾爪張力機構對照 (Vertical Sliding vs. Horizontal)',
      image: 'assets/docs/gates_dropouts_p8.png',
      sourceUrl: 'https://kentie.net/article/endeavour8/gates-tech-manual-en.pdf',
      summary: '實車對比垂直滑動勾爪與水平勾爪在張力維持、補胎拆輪便利性與承受高扭力鎖固力上的差異。',
      takeaways: [
        '垂直滑動勾爪設好張力與對齊後，拆裝後輪完全不需重調，為量產 E-Bike 與通勤車首選。',
        '水平勾爪被 Gates 明示不理想：每次拆輪須重調，且 5 mm 快拆無法抵抗重載位移，須加正推止退定位。'
      ]
    },
    {
      id: 'doc-gates-suspension',
      brand: 'Gates',
      module: 'driveSystems',
      docCode: 'Gates Carbon Drive Technical Manual · p.11',
      title: 'Gates 全避震車架 Chain Growth 與彈簧張力輪設計限制',
      image: 'assets/docs/gates_suspension_p11.png',
      sourceUrl: 'https://kentie.net/article/endeavour8/gates-tech-manual-en.pdf',
      summary: '說明碳纖皮帶不可伸長的特性對全避震連桿幾何的影響，以及彈簧張力輪必須經 Gates 審核的規定。',
      takeaways: [
        '皮帶無彈性，即使微小的避震 Chain Growth 也會破壞張力穩定度或折損碳纖拉線。',
        '未經 Gates 工程審核核可，不可自行加裝彈簧張力輪（正規量產如 Pinion MGU 均為原廠認證張力輪 + Snubber）。'
      ]
    },
    {
      id: 'doc-gates-snubber',
      brand: 'Gates',
      module: 'driveSystems',
      docCode: 'Gates Rohloff Manual · p.27',
      title: 'Gates Snubber 防跳齒導輪安裝規範 (1.0–1.5 mm 非接觸間隙)',
      image: 'assets/docs/gates_snubber_mount_p27.png',
      sourceUrl: 'https://shop.carbondrive.net/media/57/2b/e7/1643363959/gates-rohloff-manual-en.pdf',
      summary: '官方 Snubber 裝配詳圖：標示 1.0–1.5 mm 非接觸間隙、M10×1 吊耳鎖固與拆輪專用左右滑移卡槽。',
      takeaways: [
        'Snubber 滾輪在正常運轉時「絕不可接觸皮帶」，須調整長槽使滾輪與皮帶背面維持 1.0–1.5 mm 間隙！',
        '滾輪軸具備左右兩段卡位：左段為防跳齒工作位置，右段供拆裝後輪時退讓皮帶。',
        '開檔超過 142 mm（如 Boost 148）須搭配 CDESK 墊片組對齊皮帶線。'
      ]
    },
    {
      id: 'doc-gates-ebike-bosch',
      brand: 'Gates',
      module: 'driveSystems',
      docCode: 'Gates Carbon Drive Technical Manual · p.32',
      title: 'Gates 高扭力 E-Bike (Bosch CX / Cargo) CDX 齒盤與 Beltline 選型表',
      image: 'assets/docs/gates_ebike_bosch_p32.png',
      sourceUrl: 'https://kentie.net/article/endeavour8/gates-tech-manual-en.pdf',
      summary: '官方 Bosch CX / Cargo 搭配 Shimano Inter-5E / Nexus / Enviolo / Rohloff 的 CDX 齒盤齒數（39T–63T）與 Beltline 對照表。',
      takeaways: [
        '高扭力 Bosch CX + Enviolo / Rohloff / Alfine 前齒盤從 46T 起跳（至 63T），放大齒盤半徑直接降低皮帶拉力。',
        '注意 Beltline 差異：Shimano Di2 IGH 為 41.7 mm、機械 IGH / Enviolo 135-142 為 45.5 mm、Enviolo Boost 148 為 48.7 mm、Rohloff 為 54.7 mm。',
        '高扭力 E-Bike 僅限使用 CDX 等級（CDC 僅核准 ≤ 50 Nm，CDN 完全禁用）。'
      ]
    },
    {
      id: 'shimano-bb-bsa-cad',
      brand: 'Shimano',
      module: 'standards',
      docCode: 'Shimano Frame Spec · BB Shell',
      title: 'Shimano BSA 螺紋五通殼倒角公差與端面規範 CAD',
      image: 'assets/docs/shimano_bb_bsa_cad.png',
      sourceUrl: 'https://si.shimano.com/',
      summary: 'BSA 英牙五通殼 45° 端面倒角上限（≤ Ø37 mm）與殼寬公差（±0.5 mm），防止卡式五通與外掛培林過深壓入導致鏈線偏移。',
      takeaways: [
        '五通端面內倒角（45°）直徑不得超過 Ø37 mm，超過會造成卡式五通過度旋入並帶偏 Chainline。',
        '五通殼寬公差須管控在 ±0.5 mm 內（68 mm / 73 mm）。'
      ]
    },
    {
      id: 'shimano-bb-pf86-cad',
      brand: 'Shimano',
      module: 'standards',
      docCode: 'Shimano Frame Spec · Press-Fit BB86',
      title: 'Shimano Press-Fit BB86 對稱五通殼寬與組裝剖面 CAD',
      image: 'assets/docs/shimano_bb_pf86_cad.png',
      sourceUrl: 'https://si.shimano.com/',
      summary: '公路／礫石車壓入式 PF41（BB86）對稱車架規範：殼寬 86.5 ± 0.5 mm、左右對稱 LL = LR = 43.25 mm，適用 SM-BB92/72/71-41B 與 BB-RS500-PB。',
      takeaways: [
        'BB86 限用對稱五通殼（Symmetric frame only），殼寬 86.5 ± 0.5 mm（LL = LR = 43.25 mm），無需 2.5 mm 墊片。',
        '壓入式五通內孔若車架開有走線孔，必須安裝內襯防塵套筒防止泥水侵入培林。'
      ]
    },
    {
      id: 'shimano-mtb-dropout-cad',
      brand: 'Shimano',
      module: 'drivetrain',
      docCode: 'Shimano Frame Spec · MTB Hanger',
      title: 'Shimano MTB 後變吊耳幾何尺寸、偏移與硬度規範 CAD',
      image: 'assets/docs/shimano_mtb_dropout_cad.png',
      sourceUrl: 'https://si.shimano.com/',
      summary: '定義 Shimano INDEX SYSTEM 登山車標準吊耳（QR 與 E-THRU）對 Line D 的距離、角度、螺紋與硬度要求。',
      takeaways: [
        '驅動側 O.L.D. 端面至後變鎖附面距離：QR 為 8 ± 1 mm，E-THRU 貫通軸為 4.5 ± 1 mm。',
        '吊耳材質硬度須達 HRB ≥ 78，鎖附螺紋為 M10 × 1.0-6H，L = 29 ± 1 mm、X = 8 ± 2 mm、θ = 27.5° ± 2.5°。'
      ]
    },
    {
      id: 'shimano-igh-chainline',
      brand: 'Shimano',
      module: 'driveSystems',
      docCode: 'Shimano Frame Spec · IGH Chainline',
      title: 'Shimano 內變速花鼓（Alfine / Nexus）前後鏈線對齊公差圖',
      image: 'assets/docs/shimano_igh_chainline.png',
      sourceUrl: 'https://si.shimano.com/',
      summary: '內變速花鼓前齒盤實際鏈線 (A) 與後飛輪實際鏈線 (B) 的容許偏差規範，避免跳鏈、偏磨與異常噪音。',
      takeaways: [
        '一般輪徑（> 24"）：|A - B| ≤ 5 mm；小輪徑（≤ 24"）：因後下叉較短，要求更嚴格 |A - B| ≤ 3 mm。',
        '若搭配皮帶驅動（Gates CDX），對齊公差須進一步收嚴至 ±0.5 mm（±0.3°）。'
      ]
    },
    {
      id: 'shimano-igh-dropout-cad',
      brand: 'Shimano',
      module: 'driveSystems',
      docCode: 'Shimano Frame Spec · IGH Dropout',
      title: 'Shimano Alfine / Nexus 內變速勾爪開槽、厚度與反扭力規範 CAD',
      image: 'assets/docs/shimano_igh_dropout_cad.png',
      sourceUrl: 'https://si.shimano.com/',
      summary: '內變速花鼓專用勾爪槽寬（10 mm）、斜角（20°–38°）、勾爪厚度（4–7.5 mm / 張力器 5–9 mm）與反扭力承載設計要點。',
      takeaways: [
        '標準斜勾爪（20° ≤ D ≤ 38°）與水平反勾爪（BMX 型）槽寬皆為 10 mm，勾爪厚度須為 4 mm ≤ t ≤ 7.5 mm。',
        '若搭配 CT-S500 鏈條張力器，吊耳厚度須為 5–9 mm、硬度 HRB ≥ 78（L = 24/26 mm、θ = 30°–35°）。',
        '踩踏時防轉華司（Non-turn washer）會對勾爪開槽施加 ± 雙向反扭力；貫通軸版則全數由左側扭力臂與止轉銷承受，須進行疲勞強度驗證。'
      ]
    },
    {
      id: 'shimano-igh-frame-matrix',
      brand: 'Shimano',
      module: 'driveSystems',
      docCode: 'Shimano Frame Spec · IGH Matrix',
      title: 'Shimano Alfine / Nexus 勾爪型式（A/B/C/D/T）與大盤鏈條選型對照',
      image: 'assets/docs/shimano_igh_frame_matrix.png',
      sourceUrl: 'https://si.shimano.com/',
      summary: '系統化分類內變速車架 5 種勾爪結構（A 反勾爪、B 標準斜勾爪、C 滑動碟煞座/EBB、D 垂直勾爪+吊耳、T 貫通軸）與對應曲柄／鏈條選型。',
      takeaways: [
        'A/B 型勾爪可直接靠後軸位移調整鏈條張力；C 型（滑動勾爪/EBB）適合碟煞車與皮帶車；D 型垂直勾爪須搭配張力器。',
        '鏈條依單速／E-Bike 系統分別對應 CN-NX10、CN-HG71/40 或強化 E-Bike 鏈條 CN-E6070-9 / CN-E6090-10。'
      ]
    }
  ]
};
