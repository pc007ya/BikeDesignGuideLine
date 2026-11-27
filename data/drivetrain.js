window.BIKE_GUIDE_DATA = window.BIKE_GUIDE_DATA || {};

window.BIKE_GUIDE_DATA.drivetrain = {
  intro: '變速系統相容性是新進工程師最常踩雷的領域——同為 12 速，Shimano HG+、SRAM Eagle、SRAM T-Type 與 SRAM Road Flattop 彼此間的棘輪座、鏈條滾子直徑、齒距與吊耳介面皆有嚴格限制。可透過下方品牌與系統篩選器快速查驗完整匹配鏈。',
  groupsets: [
    {
      id: 'shimano-mtb-12',
      brand: 'Shimano',
      family: 'MTB 12s (HYPERGLIDE+)',
      series: 'XTR M9100 / XT M8100 / SLX M7100 / Deore M6100 / XT Di2 M8150',
      speeds: '12s',
      actuation: '機械 / Di2 (E-Bike 專用 M8150)',
      categories: ['emtb', 'mtb'],
      freehub: 'Micro Spline',
      hanger: '標準吊耳 / UDH (搭配傳統吊耳)',
      chainline: '52 mm (Boost 148) / 55 mm (寬胎與 E-MTB) / 56.5 mm (Super Boost 157)',
      chain: 'Shimano 12s HG+ (CN-M9100 / M8100 / M7100 / M6100)',
      cassette: '10-51T (SGS 長腿) / 10-45T (GS 中腿)',
      shifterCompat: '12s MTB 拉線比通用（XTR / XT / SLX / Deore 可互搭）；M8150 Di2 僅限搭配 EP801 / EP6 系統供電',
      crankCompat: 'Shimano 12s HG+ 齒盤 (DCE+ 齒型，內鏈片較窄)；非 Shimano 齒盤須確認標註 "HG+ / 12s Shimano Compatible"',
      warnings: [
        '必須使用 Micro Spline 棘輪座（無法直上傳統 HG 或 SRAM XD）。',
        '12s HG+ 鏈條具方向性（字樣朝外），不可與 SRAM Flattop 混用。',
        '若 E-MTB 搭配 EP801 + XT Di2 M8150，支援 FREE SHIFT 與 AUTO SHIFT 功能（需車架預留 Di2 電線走線）。'
      ],
      status: '主流標準'
    },
    {
      id: 'shimano-cues-lg',
      brand: 'Shimano',
      family: 'CUES (LINKGLIDE)',
      series: 'U8000 (11s) / U6000 (10/11s) / U4000 (9s) / CUES Di2 U6050',
      speeds: '9s / 10s / 11s',
      actuation: '機械 / Di2 (E-Bike)',
      categories: ['etrekking', 'emtb', 'urban', 'mtb', 'gravel'],
      freehub: 'HG 8–10s / 11s MTB',
      hanger: '標準吊耳 / UDH',
      chainline: '48.8 / 50 / 52 mm (依大盤與馬達介面)',
      chain: '全系列統一使用 11s 鏈條 (CN-LG500 或 CN-HG601/701)',
      cassette: 'CS-LG700 / LG400 / LG300 (11-36T ~ 11-50T)',
      shifterCompat: '9/10/11s 統一採用 11 速齒距與 LINKGLIDE 拉線比；同系列後變可跨速別支援（需依速別選對應變把）',
      crankCompat: 'CUES 1x / 2x 大盤或 E-Bike LINKGLIDE 專用鋼質強化齒盤',
      warnings: [
        '【極高頻地雷】CUES (LINKGLIDE) 與傳統 Shimano HYPERGLIDE (HG) 的變把、後變、飛輪「完全不相容」，嚴禁混搭！',
        '耐衝擊壽命為傳統 HG 的 3 倍，為目前 E-Trekking、城市車與入門 E-MTB 的首選標準。',
        '全系列（含 9 速與 10 速）皆使用「11 速鏈條」，備料與設計極度簡化。'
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
      freehub: 'HG-L2 (相容傳統 HG 11s Road 棘輪座)',
      hanger: '標準吊耳 / Direct Mount (直鎖式吊耳)',
      chainline: '44.5 mm (2x Road 碟煞標準，較 11s 外移 1 mm)',
      chain: 'Shimano 12s HG+ (CN-M9100 / M8100 / M7100)',
      cassette: '11-30T / 11-34T / 11-36T (僅 105 R7100 系列)',
      shifterCompat: '12s Road Di2 變把無線連接後變（車架內仍需座管電池 BT-DN300 接有線至前後變，走線須預留 SD300 細線孔徑）',
      crankCompat: '50-34T / 52-36T / 54-40T；12s Road 鏈線為 44.5 mm，設計後下叉與前變座須確認間隙',
      warnings: [
        '12s Road 使用與 MTB 相同的 12s HG+ 鏈條 (M9100/M8100/M7100)。',
        '12s Di2 採用新款較細的 EW-SD300 電線，與舊款 11s EW-SD50 接頭不同。',
        'Dura-Ace R9200 飛輪僅相容 HG-L2 或 HG 11s Road；105 11-36T 飛輪需搭配 105 後變 (RD-R7150/R7100)。'
      ],
      status: '公路主流'
    },
    {
      id: 'shimano-grx-12',
      brand: 'Shimano',
      family: 'GRX 12s (Gravel)',
      series: 'RX820 (Mech) / RX825 (Di2) / RX610',
      speeds: '1x12s / 2x12s',
      actuation: '機械 / 半無線 Di2',
      categories: ['gravel'],
      freehub: '1x12 → Micro Spline；2x12 → HG 11/12s Road',
      hanger: '標準吊耳 / Direct Mount',
      chainline: '1x: 49.7 mm；2x: 47.0 mm（比 Road 外移 +2.5 mm 以騰出寬胎空間）',
      chain: 'Shimano 12s HG+ (CN-M8100 / M7100)',
      cassette: '1x12: MTB 10-45T 或 10-51T；2x12: Road 11-34T 或 11-36T',
      shifterCompat: 'GRX 12s 機械變把與 105 12s 機械相容；GRX Di2 RX825 可無線搭配 12s Road Di2 系統',
      crankCompat: 'GRX 2x 前變 (FD-RX820/825) 專為 47 mm 鏈線設計，不可隨意混搭 Road 44.5 mm 大盤',
      warnings: [
        '【選輪組必查】GRX 1x12 搭配的是 MTB 飛輪，後花鼓必須選 Micro Spline；GRX 2x12 則使用 HG Road 棘輪座！',
        '1x12 選 10-45T 用 RD-RX822-GS，選 10-51T 用 RD-RX822-SGS（兩者導板可互換）。'
      ],
      status: '礫石主流'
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
      chainline: '41.8 – 46.8 mm (鏈條) / 45.5 mm (Gates 皮帶依後飛輪偏移)',
      chain: '單速鏈條 (1/2"×3/32" 或 1/8") 或 Gates CDX/CDN 皮帶',
      cassette: '單片後齒盤 (16T–24T) 或 Gates CDX 專用後皮帶輪 (22T–28T)',
      shifterCompat: '各速別專用轉把/指撥或 Di2 開關（支援 EP6/EP801 AUTO SHIFT）',
      crankCompat: '單盤大盤 + 鏈條/皮帶張力調整機構（Sliding Dropout / EBB）',
      warnings: [
        '【E-Bike 扭力限制】中置馬達 (60–85 Nm) 應優先選用強化版 Nexus Inter-5E（可耐高扭力），Alfine 11 不建議搭配高扭力 E-Bike！',
        '車架後勾爪開檔為 O.L.D. 135 mm 螺帽鎖固（非貫通軸），且須搭配對應角度的防轉華司防止花鼓軸心打滑。'
      ],
      status: '皮帶/通勤搭檔'
    },
    {
      id: 'sram-t-type',
      brand: 'SRAM',
      family: 'Eagle Transmission (T-Type)',
      series: 'XX SL / XX / X0 / GX / S1000 AXS / Eagle 90 & 70 (機械 T-Type)',
      speeds: '1x12s',
      actuation: '全無線 AXS / T-Type 機械',
      categories: ['emtb', 'mtb'],
      freehub: 'SRAM XD',
      hanger: '【強制】UDH 無吊耳直鎖介面 (Full-Mount，拆掉吊耳直接夾鎖於車架)',
      chainline: '【強制】55.0 mm (Boost 148) / 56.5 mm (Super Boost)',
      chain: 'SRAM T-Type Flattop 12s 鏈條 (平背強化，支援全負載換檔)',
      cassette: 'XS-1299 / 1297 / 1295 / 1275 / 1270 (10-52T，外移 2.5 mm 映射齒型)',
      shifterCompat: '所有 SRAM AXS 無線控制器 (Pod / Rocker / Road AXS 變把) 皆可配對 T-Type AXS 後變；Eagle 90/70 採專用 T-Type 機械撥把',
      crankCompat: '必須使用 T-Type 齒盤 + 55 mm Chainline（E-Bike 可選專用 Direct Mount 或 104 BCD T-Type 鋼盤）',
      warnings: [
        '【車架硬性門檻】車架後勾爪「必須」符合 SRAM UDH 規範，否則完全無法安裝！',
        '【不可與舊 Eagle 混用】T-Type 的飛輪、後變、鏈條與齒盤屬於封閉 T-Type 生態，不可與傳統 52 mm Eagle (GX/X01/XX1) 混搭。',
        '極度適合高扭力 E-MTB（支援全踩踏負載下順暢換檔，且無 B-Tension / 限位螺絲調整）。'
      ],
      status: '高階 MTB / E-MTB 新標準'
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
