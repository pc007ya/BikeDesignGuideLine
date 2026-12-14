window.BIKE_GUIDE_DATA = window.BIKE_GUIDE_DATA || {};

window.BIKE_GUIDE_DATA.drivetrain = {
  intro: '變速系統相容性是新進工程師最常踩雷的領域——同為 12 速，Shimano HG+、SRAM Eagle、SRAM T-Type 與 SRAM Road Flattop 彼此間的棘輪座、鏈條滾子直徑、齒距與吊耳介面皆有嚴格限制。可透過下方品牌與系統篩選器快速查驗完整匹配鏈。',
  groupsets: [
    {
      id: 'shimano-mtb-12',
      brand: 'Shimano',
      family: 'MTB 12s (HYPERGLIDE+ · 含 2026 無線 Di2)',
      series: 'XTR M9250/M9100 · XT M8250/M8100 · Deore M6250/M6100 · E-Bike M9260/M8260/M6260/M8150',
      speeds: '12s',
      actuation: '機械 / 全無線 Di2 (M9250/M8250/M6250) / E-Bike 有線 Di2 (M9260/M8260/M8150)',
      categories: ['emtb', 'mtb'],
      freehub: 'Micro Spline',
      hanger: '標準吊耳 / UDH (搭配全金屬吊耳，如 M9200 需求)',
      chainline: '52 mm (Boost 148) / 55 mm (C-780 官方認證 M9250/M8250/M6250 全相容 55 mm CL) / 56.5 mm (Super Boost)',
      chain: 'Shimano 12s HG+ (CN-M9100 / M8100 / M7100 / M6100)',
      cassette: '10-51T (SGS) / 10-45T (GS) / 新款 9-45T (CS-M9200/M8200-12，*3 禁用於 E-Bike!)',
      shifterCompat: '12s MTB 機械拉線比通用；無線 Di2 M9250/M8250/M6250 可與公路/GRX 12s Di2 變把 (ST-R9271/R8171/R7170/RX825) 跨搭！',
      crankCompat: 'Shimano 12s HG+ 齒盤 (DCE+)；C-780 規範：FC-M9200/M8200/M6200 等 55 mm 鏈線大盤全面相容新款 12s 後變',
      warnings: [
        '【官方 C-558 標註 *3】新款 9-45T 飛輪 (CS-M9200-12 / CS-M8200-12) 與 WH-M9200 標註「Do not use for E-BIKE」，E-MTB 必須選用 10-51T！',
        '【官方 C-558 標註 *2】RD-M9260-12 / M8260-12 / M6260-12 / M8150-12 僅供 E-Bike 由主電池供電（支援 FREE SHIFT / AUTO SHIFT）。',
        '必須使用 Micro Spline 棘輪座（無法直上傳統 HG 或 SRAM XD）。',
        '【吊耳車架公差】傳統直鎖 MTB 吊耳材質硬度須達 HRB ≥ 78，驅動側 O.L.D. 端面至後變鎖附面為 4.5 ± 1 mm（E-THRU）/ 8 ± 1 mm（QR），L = 29 ± 1 mm、X = 8 ± 2 mm、θ = 27.5° ± 2.5°。'
      ],
      status: '2026 主流標準'
    },
    {
      id: 'shimano-cues-lg',
      brand: 'Shimano',
      family: 'CUES (LINKGLIDE)',
      series: 'U8000 (11s) / U6000 (10/11s, 含彎把 ST-U6030) / U4000 (9s) / Di2 U8050 & U6070',
      speeds: '9s / 10s / 11s',
      actuation: '機械 (平把 & 彎把) / Di2 (E-Bike & Q\'AUTO)',
      categories: ['etrekking', 'emtb', 'urban', 'mtb', 'gravel'],
      freehub: 'HG spline M (8–10s/MTB 11s) 或 HG spline L (Road 11/12s + 1.85 mm 墊片)',
      hanger: '標準吊耳 / UDH',
      chainline: '48.8 / 50 / 52 mm (依大盤與馬達介面)',
      chain: '全系列統一使用 11s 鏈條 (CN-LG500 或 CN-HG601/701/901)',
      cassette: 'CS-LG700 / LG600 / LG400 / LG300 (11-36T ~ 11-50T)',
      shifterCompat: '9/10/11s 統一採用 11 速齒距與 LINKGLIDE 拉線比；包含彎把 ST-U6030 / ST-U4030 / ST-U3030 皆屬同一生態',
      crankCompat: 'CUES 1x / 2x 大盤或 E-Bike LINKGLIDE 專用鋼質強化齒盤',
      warnings: [
        '【極高頻地雷】CUES (LINKGLIDE) 與傳統 HYPERGLIDE (HG) 的變把、後變、飛輪「完全不相容」，且絕不相容 MICRO SPLINE！',
        '【官方 C-649 花鼓陷阱】裝在 HG spline L (Road 11/12s) 須加 1.85 mm 墊片 (*1)；部分舊款 135/142 HG spline M 花鼓 (如 FH-M8010/MT400/TX505) 裝 11 速 LINKGLIDE 會造成後變與鋼絲干涉 (*2)，須選 Boost 148 或新款 FH-TC500-HM / FH-QC400-HM！',
        '耐衝擊壽命為傳統 HG 的 3 倍，全系列（含 9/10s）統一備料 11 速鏈條。'
      ],
      status: 'E-Bike / Trekking 首選'
    },
    {
      id: 'shimano-road-12',
      brand: 'Shimano',
      family: 'Road 12s (Di2 / Mechanical)',
      series: 'Dura-Ace R9200 / Ultegra R8100 / 105 Di2 R7150 / 105 Mech R7100',
      speeds: '2x12s',
      actuation: '半無線 Di2 / 機械',
      categories: ['road'],
      freehub: 'HG spline L2 (相容傳統 HG spline L 11s Road 棘輪座)',
      hanger: '標準吊耳 / Direct Mount (直鎖式吊耳)',
      chainline: '44.5 mm (2x Road 碟煞標準，較 11s 外移 1 mm)',
      chain: 'Shimano 12s HG+ (CN-M9100 / M8100 / M7100 / M6100)',
      cassette: '11-30T / 11-34T / 11-36T (僅 105 R7100/R7150 與 GRX RX820/825 後變)',
      shifterCompat: '12s Road Di2 變把無線連接後變（車架內仍需座管電池 BT-DN300 接有線至前後變，走線須預留 EW-SD300 細線孔徑）',
      crankCompat: '50-34T / 52-36T / 54-40T；12s Road 鏈線為 44.5 mm，設計後下叉與前變座須確認間隙',
      warnings: [
        '12s Road 使用與 MTB 相同的 12s HG+ 鏈條 (M9100/M8100/M7100/M6100)。',
        '12s Di2 採用新款較細的 EW-SD300 電線，與舊款 11s EW-SD50 接頭不同（需轉接器 EW-AD305）。',
        'Dura-Ace R9250 / Ultegra R8150 最大僅支援至 34T；36T 飛輪需搭配 RD-R7150 / R7100 / RX825 / RX820。'
      ],
      status: '公路主流'
    },
    {
      id: 'shimano-grx-12',
      brand: 'Shimano',
      family: 'GRX 12s (Gravel · 含無線 1x12 Mullet)',
      series: 'RX825 / RX715 (Di2) · RX827 / RX717 (無線 1x 後變) · RX820 / RX610 (Mech)',
      speeds: '1x12s / 2x12s',
      actuation: '機械 / 無線 Di2',
      categories: ['gravel'],
      freehub: '1x12 → Micro Spline；2x12 → HG spline L / L2 (Road)',
      hanger: '標準吊耳 / Direct Mount',
      chainline: '1x: 49.7 mm；2x: 47.0 mm（比 Road 外移 +2.5 mm 以騰出寬胎空間）',
      chain: 'Shimano 12s HG+ (CN-M9100 / M8100 / M7100 / M6100)',
      cassette: '1x12: MTB 10-45T / 10-51T / 9-45T；2x12: Road 11-34T / 11-36T',
      shifterCompat: '【官方 C-454】ST-RX825 / ST-RX715-R（甚至公路 Di2 變把）皆可直接無線控制 RD-RX827-SGS / RD-RX717-SGS 或 MTB M9250 / M8250 / M6250 後變！',
      crankCompat: 'GRX 2x 前變 (FD-RX820/825) 專為 47 mm 鏈線設計，不可混搭 Road 44.5 mm 大盤',
      warnings: [
        '【選輪組必查 C-454】GRX 1x12 搭配 MTB 飛輪，後花鼓必須選 Micro Spline (O.L.D. 142 mm 如 WH-RX880 / FH-TC500-MS)；GRX 2x12 則使用 HG Road 棘輪座！',
        '機械版 1x12：10-45T 用 RD-RX822-GS；10-51T 用 RD-RX822-SGS（兩者導板可互換）。'
      ],
      status: '2026 礫石主流'
    },
    {
      id: 'shimano-igh',
      brand: 'Shimano',
      family: '內變速花鼓 (IGH: Alfine / Nexus)',
      series: 'Alfine 11 (S7001-11) / Alfine 8 (S7001-8) / Nexus Inter-5E (C7000)',
      speeds: '5s / 8s / 11s (內變速)',
      actuation: '機械拉線 / Di2 電子 (C7050 / S7050)',
      categories: ['urban', 'etrekking'],
      freehub: '一體式內變花鼓 (無外露棘輪座，O.L.D. 135 mm)',
      hanger: '無需吊耳；需配防轉華司 (Anti-Rotation Washer) 與張力調整勾爪',
      chainline: '41.8 – 46.8 mm (鏈條) / 45.5 mm (Gates XMN-U 皮帶輪標準)',
      chain: '單速鏈條 (1/2"×3/32" 或 1/8") 或 Gates CDX/CDN 皮帶',
      cassette: '單片後齒盤 (16T–24T) 或 Gates CDX 專用後皮帶輪 (22T–28T)',
      shifterCompat: '各速別專用轉把/指撥或 Di2 開關（支援 EP6/EP801 AUTO SHIFT）',
      crankCompat: '單盤大盤 + 鏈條/皮帶張力調整機構（Sliding Dropout / EBB）',
      warnings: [
        '【E-Bike 扭力限制】中置馬達 (60–85 Nm) 應優先選用強化版 Nexus Inter-5E（專為 E-Bike 扭力強化），Alfine 11 不建議搭配高扭力 E-Bike！',
        '車架後勾爪開檔為 O.L.D. 135 mm 螺帽鎖固（非貫通軸），且須搭配對應角度的防轉華司防止花鼓軸心打滑。'
      ],
      status: '皮帶/通勤搭檔'
    },
    {
      id: 'sram-t-type',
      brand: 'SRAM',
      family: 'Eagle Transmission (T-Type)',
      series: 'XX SL / XX / X0 / GX / S1000 AXS · Eagle 90 & 70 (機械) · XX DH (11-24T)',
      speeds: '1x12s (DH 為 7s)',
      actuation: '全無線 AXS / T-Type 機械',
      categories: ['emtb', 'mtb'],
      freehub: 'SRAM XD',
      hanger: '【強制】UDH 無吊耳直鎖介面 (Full-Mount，拆掉吊耳直接夾鎖於車架)',
      chainline: '【主流】55.0 mm (DUB MTB Wide 3mm offset / Q=174) · XX SL 可配 168mm Q + 0mm offset · DH 56.5 mm',
      chain: 'SRAM T-Type Flattop 12s 鏈條 (平背強化，支援全負載換檔)',
      cassette: 'XS-1299 (非E-Bike) / 1297 / 1295 / 1275 / 1270 (10-52T，外移 2.5 mm 映射齒型)',
      shifterCompat: '所有 SRAM AXS 無線控制器 (Pod / Rocker / Road AXS 變把) 皆可配對 T-Type AXS 後變；Eagle 90/70 採專用 T-Type 機械撥把',
      crankCompat: '必須使用 T-Type 齒盤 + 55 mm Chainline（30T~38T 齒盤半徑 L3 = 64.3 ~ 80.4 mm，見官方 CAD 表）',
      warnings: [
        '【車架硬性門檻】車架後勾爪「必須」符合 SRAM UDH 規範 (Rev H / 90-7518-190-070)，否則完全無法安裝！',
        '【官方 2026 AXS Map Note 4】超輕量 XX SL 飛輪 (CS-XS-1299-A1) 與鏤空鏈條 (CN-TTYP-XXSL-A1)「禁用於 E-Bike」，E-MTB 請選 XX / X0 / GX / S1000 / Eagle 90！',
        '【不可與舊 Eagle 混用】T-Type 的飛輪、後變、鏈條與齒盤屬於封閉 T-Type 生態，不可與傳統 52 mm Eagle 混搭。'
      ],
      status: '2026 MTB / E-MTB 標準'
    },
    {
      id: 'sram-eagle-legacy',
      brand: 'SRAM',
      family: '傳統 Eagle 12s (Hanger-Mount)',
      series: 'XX1 / X01 / GX / NX / SX (AXS 與機械版)',
      speeds: '1x12s',
      actuation: '機械 / 全無線 AXS',
      categories: ['mtb', 'emtb', 'etrekking'],
      freehub: 'GX 以上 → SRAM XD (10-50/52T)；NX / SX → HG MTB (11-50T)',
      hanger: '標準吊耳（或 UDH 裝上吊耳本體）',
      chainline: '52.0 mm (Boost 148) / 49.0 mm (Non-Boost 142)',
      chain: 'SRAM Eagle 12s 圓背鏈條（不可用 Flattop）',
      cassette: 'XD: 10-50T / 10-52T；HG: PG-1230 / PG-1210 (11-50T)',
      shifterCompat: 'Eagle 機械撥把全系列互容（NX/SX/GX/X01/XX1）；AXS 後變可與所有 AXS 變把配對',
      crankCompat: 'X-SYNC 2 齒盤（E-Bike 建議使用單點擊換檔 Single-Click 撥把避免斷鏈）',
      warnings: [
        '【常見棘輪座坑】NX (PG-1230) 與 SX (PG-1210) 飛輪使用傳統 HG 棘輪座（最小齒 11T），GX 以上才使用 XD（最小齒 10T）。',
        '不可與 T-Type 飛輪/鏈條或 Road Flattop 鏈條混用。'
      ],
      status: '高性價比普及款'
    },
    {
      id: 'sram-road-gravel-axs',
      brand: 'SRAM',
      family: 'Road & Gravel AXS 12s / XPLR',
      series: 'RED / Force / Rival / Apex AXS (含 XPLR 12s)',
      speeds: '1x12s / 2x12s',
      actuation: '全無線 AXS（Apex 另有 1x12 機械版）',
      categories: ['road', 'gravel'],
      freehub: 'SRAM XDR (較 XD 寬 1.85 mm；11-44T Apex PG-1231 採 HG 11s Road)',
      hanger: '標準吊耳 / UDH',
      chainline: 'Road 2x: 45.0 mm；Wide / XPLR 1x: 47.5 mm',
      chain: 'SRAM Road/Gravel Flattop 12s 鏈條 (較大滾子直徑 7.9 mm)',
      cassette: 'Road: 10-28/30/33/36T；XPLR 12s: 10-44T',
      shifterCompat: '所有 Road/Gravel AXS 變把皆可無線控制 Road、XPLR、Eagle AXS 或 T-Type AXS 後變（支援 Mullet 混搭！）',
      crankCompat: 'DUB (標準 45 mm CL) vs DUB Wide (軸心加長 5 mm，47.5 mm CL 對應寬胎 Gravel)',
      warnings: [
        '【Mullet 混搭黃金法則】彎把 AXS 變把可無線配對 MTB Eagle AXS 或 T-Type 後變，但「後變 + 飛輪 + 鏈條 + 齒盤」必須整套一致（配 Eagle 用 Eagle 鏈，配 T-Type 用 T-Type 鏈）。',
        'Road Flattop 鏈條滾子直徑較大，不可與傳統 Eagle 飛輪或 Shimano 系統混用。'
      ],
      status: '公路/礫石主流'
    },
    {
      id: 'sram-xplr-13',
      brand: 'SRAM',
      family: 'XPLR AXS 13s (Full-Mount)',
      series: 'RED XPLR AXS / Force & Rival XPLR 13s',
      speeds: '1x13s',
      actuation: '全無線 AXS',
      categories: ['gravel'],
      freehub: 'SRAM XDR',
      hanger: '【強制】UDH 無吊耳直鎖介面 (Full-Mount)',
      chainline: '47.5 mm (DUB Wide)',
      chain: 'SRAM Flattop 12/13s Road/Gravel 鏈條',
      cassette: 'XG-1391 (10-46T，13 速 XDR)',
      shifterCompat: '可與現有 12s Road/Gravel AXS 變把直接無線配對（無需換變把即可升級 13 速）',
      crankCompat: 'SRAM 1x X-SYNC Flattop 齒盤（需 DUB Wide 47.5 mm 鏈線）',
      warnings: [
        '【車架必備條件】2025 年後新開發的 Gravel 車架強烈建議導入 UDH 勾爪，即可同時支援 XPLR 13s 與 T-Type Mullet！',
        'XPLR 13s 飛輪專用於 XDR 棘輪座，與 12s XPLR 後變不互容。'
      ],
      status: '新一代礫石旗艦'
    }
  ],
  freehubs: [
    {
      name: 'Shimano HG (8–10s / 11s MTB)',
      length: '34.95 mm',
      minCog: '11T',
      compatible: 'Shimano 8–10s、MTB 11s、CUES (LINKGLIDE 9/10/11s)、SRAM NX/SX 12s (PG-1230/1210)',
      notes: '相容性最廣的經典規格；裝在 HG 11s Road 棘輪座時須加 1.85 mm 墊片。'
    },
    {
      name: 'Shimano HG 11s Road / HG-L2',
      length: '36.8 mm',
      minCog: '11T',
      compatible: 'Shimano Road 11s & 12s、GRX 2x12s、SRAM Road 11s、SRAM Apex PG-1231 12s',
      notes: 'HG-L2（Dura-Ace 12s 專用花鍵）僅支援 12s Road 飛輪，但 12s 飛輪皆可向下裝在傳統 HG 11s Road 棘輪座上。'
    },
    {
      name: 'Shimano Micro Spline',
      length: '30.75 mm (短花鍵)',
      minCog: '10T',
      compatible: 'Shimano MTB 12s (XTR/XT/SLX/Deore)、Shimano GRX 1x12s (10-45T / 10-51T)',
      notes: '23 齒細密鋁合金防咬花鍵設計，需 Shimano 授權花鼓。'
    },
    {
      name: 'SRAM XD',
      length: '短螺紋圓筒',
      minCog: '10T (部分第三方支援 9T)',
      compatible: 'SRAM MTB 11/12s (GX 以上)、SRAM Eagle Transmission (T-Type) 12s',
      notes: '飛輪為一體鎖入式，支援 10T 小齒。可裝在 XDR 棘輪座上（須在內側加 1.85 mm 墊片）。'
    },
    {
      name: 'SRAM XDR',
      length: '較 XD 加長 1.85 mm',
      minCog: '10T',
      compatible: 'SRAM Road AXS 12s、SRAM XPLR 12s & 13s（加 1.85 mm 墊片後亦可裝 XD MTB 飛輪）',
      notes: 'Gravel / Road 花鼓最推薦規格，一顆花鼓即可涵蓋 Road、XPLR 與 Mullet MTB 飛輪。'
    }
  ],
  mulletRules: [
    {
      title: 'SRAM AXS Mullet (Gravel 彎把 + MTB 後變)',
      status: 'ok',
      summary: '完全官方支援。任何 Road/Gravel AXS 變把皆可無線控制 Eagle AXS 或 T-Type AXS 後變。',
      detail: '需注意鏈條與飛輪配對：選 Eagle AXS → 配 Eagle 鏈條 + 10-50/52T Eagle 飛輪；選 T-Type → 車架須為 UDH + 配 T-Type 鏈條 + T-Type 飛輪 + 對應前齒盤。'
    },
    {
      title: 'Shimano CUES (LINKGLIDE) 混搭傳統 HG',
      status: 'no',
      summary: '禁止混搭。拉線比與飛輪齒距皆不同，混裝必定跳齒或換檔失準。',
      detail: '例外僅限於「11 速鏈條」本身可通用（CN-HG601/701/LG500），其餘變把、後變、飛輪必須整套同屬 LINKGLIDE。'
    },
    {
      title: 'Shimano 12s Road 飛輪 + MTB 12s 鏈條',
      status: 'ok',
      summary: '官方認證完全通用！Shimano 12s Road 與 MTB 採用同一系列 12s HG+ 鏈條 (M9100/M8100/M7100)。',
      detail: '但 Road 12s 變把與 MTB 12s 後變的機械拉線比不同，不可直接混搭（Di2 亦受韌體規則限制）。'
    },
    {
      title: 'SRAM T-Type 後變裝在非 UDH 車架',
      status: 'no',
      summary: '物理介面完全無法安裝。',
      detail: '新開模的 MTB / E-MTB / Gravel 車架務必直接採用 SRAM UDH 勾爪設計，即可向上相容 T-Type / XPLR 13s，向下裝上 UDH 吊耳亦支援所有傳統後變。'
    }
  ]
};
