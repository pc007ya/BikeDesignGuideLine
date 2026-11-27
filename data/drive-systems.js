window.BIKE_GUIDE_DATA = window.BIKE_GUIDE_DATA || {};

window.BIKE_GUIDE_DATA.driveSystems = {
  intro: '皮帶驅動 (Belt Drive) 與鏈條驅動 (Chain Drive) 對車架結構、公差控制、後勾爪設計與後花鼓選用有根本性差異。設計 E-Trekking 與都會車時尤其需要提前規劃車架開口與張力機構。',
  comparison: [
    {
      dimension: '車架結構需求 (Frame Structure)',
      belt: '【必須】後三角開口 (Frame Split / Coupler) 或 高架後下叉 (Elevated Chainstay)，讓封閉式皮帶穿入。',
      chain: '傳統封閉式後三角即可，鏈條以快扣 (Quick-Link) 拆裝穿入。'
    },
    {
      dimension: '對齊公差 (Alignment Tolerance)',
      belt: '【Gates 手冊 p.10】中心線偏移 (1/2 開檔) ≤ ±1.0 mm；五通與後軸之垂直/水平雙平面軸線偏角 ≤ ±0.3°；曲柄徑向跳動 ≤ 0.25 mm、軸向偏擺 ≤ 1.0 mm！',
      chain: '容錯較高：單盤外變速鏈條可容忍大幅斜鏈 (Cross-chaining)，靜態鏈線公差約 ±1.5–2.0 mm。'
    },
    {
      dimension: '張力調整 (Tensioning & Hz)',
      belt: '【Gates 手冊 p.12】須採滑動勾爪 / EBB / 張力輪，並以頻率計 (Hz) 校準：IGH 35–50 Hz (28–40 lbs)、MTB/單速平順 45–60 Hz、重度越野 60–75 Hz；曲柄每轉 1/4 圈量測至少 3 次！',
      chain: '外變速由後變速器導臂自動維持張力；僅單速/內變速車款需要張力調整。'
    },
    {
      dimension: '後三角剛性 (Rear Triangle Stiffness)',
      belt: '【Gates 手冊 p.9】嚴格送測門檻：MTB/Trekking/Cargo/中置 E-Bike/Rohloff 須達 X ≥ 5.0 kg/mm、Y ≥ 26.5 kg/mm；City/輪轂馬達須達 X ≥ 4.0 kg/mm、Y ≥ 22.0 kg/mm（可送台灣/德國/美國 Gates 中心測試）。',
      chain: '符合一般 ISO 4210 / EN 15194 疲勞與剛性標準即可。'
    },
    {
      dimension: '搭配變速形式 (Drivetrain Pairing)',
      belt: '僅可搭配內變速花鼓 (Shimano Alfine/Nexus、Enviolo、Rohloff)、中置變速箱 (Pinion / Pinion MGU) 或單速。',
      chain: '全面相容外變速 (Derailleur)、內變速 (IGH) 與變速箱。'
    },
    {
      dimension: '壽命與保養 (Maintenance & Life)',
      belt: '免上油、不生鏽、不髒褲管；壽命約 15,000–30,000 km（約鏈條 3–4 倍），極受歐洲 E-Trekking / Urban 市場歡迎。',
      chain: '需定期清潔上油；E-Bike 高扭力下傳統鏈條約 1,500–3,000 km 需更換（LINKGLIDE / T-Type 可延長至 4,000+ km）。'
    },
    {
      dimension: '齒比與間隙規範 (Pitch & Clearance)',
      belt: '皮帶節距為 11 mm（離散齒數，設計 RC 必須反算標準皮帶長）；【Gates 手冊 p.21】齒盤與後下叉最小間隙 ≥ 2.0 mm。',
      chain: '鏈條以 1/2" (12.7 mm) 節距自由截短；【SRAM 手冊】最小飛輪外側至車架內側間隙須 > 3.2 mm（< 2.7 mm 必干涉）。'
    }
  ],
  beltDetails: {
    tiers: [
      {
        series: 'Gates CDX / CDX:EXP / CDX:ST',
        target: 'E-Bike / E-Trekking / E-MTB / 重載通勤 / Pinion',
        material: '碳纖維拉線 + 聚氨酯本體 + 中央導槽 (CenterTrack) + 不鏽鋼/硬化鋼齒輪',
        notes: '最高階與 E-Bike 必選等級。CDX:EXP / CDX Steel (ST) 齒盤專為 60–100+ Nm 高扭力中置馬達設計，搭配 XMN-U 45.5 mm (取代舊款 43.7 mm)。'
      },
      {
        series: 'Gates CDN',
        target: '平價城市車 / 輕度通勤 (純人力或輪轂馬達)',
        material: '碳纖維拉線 + 複合材料皮帶輪 (Polymer)',
        notes: '【Gates 官方明文禁用範圍】CDN 不核准用於 MTB、中置馬達 E-Bike、變速箱 (Pinion)、死飛或長途高里程旅行車！'
      }
    ],
    frameDesigns: [
      {
        name: '1. 後上叉開口 (Seatstay Split / Coupler)',
        pros: '外觀整潔、不影響後勾爪精度與碟煞座剛性。',
        cons: '開口處須設計精密 CNC 接合件與雙螺絲鎖固，鋁/碳車架皆須驗證疲勞應力。'
      },
      {
        name: '2. 勾爪整合開口 (Dropout Split)',
        pros: '直接將開口整合在後勾爪 CNC 件上，製程與公差最容易控制，大量產首選。',
        cons: '須確保拆裝輪組與調整張力時不會誤鬆開口螺絲。'
      },
      {
        name: '3. 高架後下叉 (Elevated Chainstay)',
        pros: '車架無需切開（一體成形高剛性），全避震 E-Bike 搭配皮帶時特別常見。',
        cons: '造型較特殊、五通周邊空間規劃較緊湊，需確認前齒盤與前輪泥水干涉。'
      }
    ],
    ighPairing: [
      {
        hub: 'Shimano Nexus Inter-5E (SG-C7000-5)',
        range: '263%',
        maxTorque: '對應中置馬達強化 (最高 60–85 Nm 視檔位控制)',
        beltline: '45.5 mm (依偏移飛輪)',
        snubber: '強烈建議加裝防跳齒導輪 (Snubber)',
        categories: ['etrekking', 'urban']
      },
      {
        hub: 'Shimano Alfine 8 / 11 (SG-S7001)',
        range: '307% (8s) / 409% (11s)',
        maxTorque: 'Alfine 8 建議 ≤ 50–60 Nm；Alfine 11 限純人力或輕輔助',
        beltline: '45.5 mm',
        snubber: 'E-Bike 建議加裝',
        categories: ['urban', 'etrekking']
      },
      {
        hub: 'Enviolo Heavy Duty / Automatiq (CVT 無段變速)',
        range: '380% 無段連續變速',
        maxTorque: 'Heavy Duty 版可達 100 Nm（Cargo / E-SUV 首選！）',
        beltline: '45.5 – 50 mm (依飛輪型號)',
        snubber: '高扭力車款建議加裝',
        categories: ['etrekking', 'urban']
      },
      {
        hub: 'Rohloff Speedhub 500/14 (14 速)',
        range: '526%',
        maxTorque: '最高 130 Nm 輸入（探險/重載神級花鼓）',
        beltline: '54.0 – 57.5 mm',
        snubber: '依原廠扭力臂與張力規格配置',
        categories: ['etrekking', 'emtb']
      },
      {
        hub: 'Pinion MGU (E1.9 / E1.12 中置變速箱)',
        range: '568% (9s) / 600% (12s)',
        maxTorque: '85 Nm 馬達一體整合，後輪僅需單速高強度花鼓',
        beltline: '52.5 / 55.0 mm',
        snubber: '標配皮帶張力輪（支援全避震車架！）',
        categories: ['etrekking', 'emtb', 'urban']
      }
    ]
  },
  chainlineStandards: [
    {
      category: 'Road 2x (12s 碟煞)',
      categories: ['road'],
      rearOld: '142 × 12 mm',
      chainline: '44.5 mm (Shimano 12s) / 45.0 mm (SRAM DUB)',
      notes: '相較舊款 11s (43.5 mm) 外移 1 mm，以容納 32–34 mm 寬胎與碟煞後三角。'
    },
    {
      category: 'Gravel 1x / 2x',
      categories: ['gravel'],
      rearOld: '142 × 12 mm',
      chainline: '47.0 – 47.5 mm (GRX 2x / SRAM DUB Wide) · 49.7 mm (GRX 1x)',
      notes: '外移鏈線是為了讓後下叉在 45–50 mm 寬胎與大盤之間保留足夠泥土與結構壁厚空間。'
    },
    {
      category: 'MTB Boost 148 (傳統 1x12)',
      categories: ['mtb', 'emtb'],
      rearOld: '148 × 12 mm',
      chainline: '52.0 mm',
      notes: '標準 Boost 規格，支援 3 mm offset 齒盤與 2.4"–2.6" 輪胎。'
    },
    {
      category: 'MTB / E-MTB 寬鏈線 (SRAM T-Type / Shimano 55mm)',
      categories: ['emtb', 'mtb'],
      rearOld: '148 × 12 mm (UDH)',
      chainline: '55.0 mm',
      notes: 'SRAM Eagle Transmission 強制標準，亦為現代全避震 E-MTB 首選（大幅改善馬達周邊與後下叉主轉點空間！）。'
    },
    {
      category: 'Super Boost Plus 157',
      categories: ['mtb', 'emtb'],
      rearOld: '157 × 12 mm',
      chainline: '56.5 mm',
      notes: '常見於長行程 Enduro / DH 與特定品牌 (Pivot / Evil) 車架，提升後輪幅條張力對稱性與輪胎間隙。'
    },
    {
      category: 'E-Trekking / Urban (外變或 IGH 皮帶)',
      categories: ['etrekking', 'urban'],
      rearOld: '135 mm (螺帽/快拆) 或 142/148 × 12 mm',
      chainline: '45.5 – 50.0 mm (IGH/皮帶) · 50 – 53 mm (中置馬達外變)',
      notes: '設計皮帶車架時，務必由「後花鼓 Beltline」反推「中置馬達前齒盤 Offset」，確保前後誤差 ≤ ±0.5 mm！'
    }
  ]
};
