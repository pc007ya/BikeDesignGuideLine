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
    },
    {
      category: 'Shimano 內變速花鼓 IGH (Alfine / Nexus 鏈條對齊)',
      categories: ['etrekking', 'urban'],
      rearOld: '135 mm（勾爪厚度 4.0–7.5 mm，槽寬 10 mm）',
      chainline: '41.7 – 45.5 mm（鏈條允許偏差 |A - B| ≤ 5 mm；≤ 24" 輪徑須 ≤ 3 mm）',
      notes: '鏈條版容許前後鏈線差 ≤ 5 mm（小輪徑 ≤ 3 mm）；若改搭 Gates CDX 皮帶則須收嚴至 ±0.5 mm（±0.3°），並驗證防轉華司 ± 雙向反扭力強度。'
    }
  ],
  tensionDesign: {
    adjustmentRules: [
      {
        label: '單一齒比最低調整行程 (Gates p.6)',
        value: '≥ 12 mm（-10 mm 安裝餘裕 / +2 mm 拉緊公差）',
        detail: '皮帶必須在無張力狀態徒手套入，嚴禁撬上或靠轉曲柄硬捲（會直接折斷碳纖拉線）。'
      },
      {
        label: '多齒比 / Rohloff 車架建議行程 (Gates Rohloff p.34)',
        value: '16 – 30 mm',
        detail: '讓同款車架能相容不同前後齒數配置；後三角開口 (Frame Break) 間隙至少需 ≥ 8 mm。'
      },
      {
        label: 'Snubber 防跳齒導輪間隙 (Gates Rohloff p.27)',
        value: '1.0 – 1.5 mm（運轉中嚴禁接觸皮帶！）',
        detail: '裝於後皮帶輪鬆邊入口，正常騎乘不接觸零阻力，僅在高扭力起跳瞬間擋住皮帶；開檔 > 142 mm 須加 CDESK 墊片組。'
      },
      {
        label: '初次裝配沉降補償 (Initial Settling)',
        value: '調至建議區間偏上限（如 IGH 45–50 Hz）',
        detail: '新皮帶前 100–200 km 會有一次性貼合沉降；曲柄每轉 90° 量 1 次、至少量 3–4 點確認偏擺公差。'
      }
    ],
    mechanisms: [
      {
        name: '滑動式垂直勾爪 (Sliding Vertical Dropout)',
        bestFor: 'E-Trekking / Urban / 硬尾 MTB / 中置馬達量產首選',
        pros: '張力與對齊鎖定後，拆裝後輪補胎免重調；將碟煞座整合在滑動塊上可保持卡鉗相對位置不變。',
        cons: '高扭力 E-Bike 必須設計止退頂絲 (Positive Stop) 與雙螺絲鎖固，防止起步拉力造成滑塊前移。'
      },
      {
        name: '偏心五通 (Eccentric BB / EBB)',
        bestFor: '純人力都會車 / 旅行車',
        pros: '外觀簡潔且後勾爪維持固定垂直式，無滑動勾爪視覺外露件。',
        cons: '調整範圍有限（受偏心距限制，需精準反算後下叉長）；無法用於中置馬達 E-Bike。'
      },
      {
        name: '水平勾爪 (Horizontal Dropout)',
        bestFor: '僅限入門低扭力單速車（Gates p.8 明示不理想）',
        pros: '車架加工成本最低。',
        cons: '每次拆後輪都須重調張力與偏擺；傳統 5 mm 快拆鎖固力不足，高扭力 E-Bike 嚴禁單靠快拆固定。'
      },
      {
        name: '彈簧張力輪 (Spring Tensioner + Snubber)',
        bestFor: '全避震 E-MTB / E-SUV（如 Pinion MGU 全避震）',
        pros: '唯一可吸收避震壓縮造成之後中心距變化 (Chain Growth) 的方案。',
        cons: 'Gates p.11 嚴格規定全避震張力輪須經 Gates 原廠審核，不可隨意沿用一般鏈條張力器，且後輪強制配 Snubber。'
      }
    ],
    highTorqueAntiSlip: [
      {
        num: '01',
        title: '放大前齒盤齒數，直接降低皮帶拉力（F = T / R）',
        tag: '治本首選',
        body: '高扭力中置馬達 (85–120 Nm) 加上騎士站踩瞬間總扭力可達 180–240 Nm。前齒盤從 39T 放大至 50T–55T（後輪等比放大維持同齒比），力臂半徑增加可直接降低皮帶拉力 22%–30%，同時增加嚙合齒數。搭配 IGH 亦須遵守最小初級齒比（如 Rohloff 強制 ≥ 1.9）。'
      },
      {
        num: '02',
        title: '後三角剛性留足餘裕，防瞬間前縮失壓',
        tag: '車架結構',
        body: '250–300 kgf 起步瞬間拉力若讓傳動側後下叉前彎或內縮 1–2 mm，皮帶鬆邊張力會瞬間歸零並直接跳齒。85–120 Nm E-Bike 不可只壓線通過 Gates 門檻（X ≥ 5.0 / Y ≥ 26.5 kg/mm），尤其低跨點 (Step-Through) 或開口式後三角須做高載重剛性加強。'
      },
      {
        num: '03',
        title: '配置後側防跳齒導輪 (Snubber，間隙 1.0–1.5 mm)',
        tag: '安全防線',
        body: '在後皮帶輪鬆邊入口加裝 Snubber，可在大扭力起步瞬間物理阻擋皮帶爬齒，同時避免被迫過度拉緊皮帶而提早壓壞內變速花鼓或馬達培林。確認拆輪時滾輪具外側退位卡槽。'
      },
      {
        num: '04',
        title: '滑動勾爪採「止退頂絲 + 雙螺絲」防微滑移',
        tag: '機構防呆',
        body: '許多 E-Bike 交車百公里後開始起步打滑，元兇是純靠夾緊摩擦力的滑動勾爪在 100 Nm 起步下前移了 1–2 mm。務必設計正推止退螺絲直接頂住滑塊、雙 M6/M8 鎖固螺絲配防鬆膠（12–15 Nm），並加雷雕刻度防止左右偏斜。'
      },
      {
        num: '05',
        title: '嚴格限定 CDX + 鋼質齒盤，張力調至建議上限',
        tag: '料件與產線',
        body: 'Gates 手冊明定 CDN 禁用於中置 E-Bike、CDC 僅限 ≤ 50 Nm。高扭力車必選 CDX 皮帶與 CDX 鋼/不鏽鋼齒盤，張力調至 IGH 上限 45–50 Hz（35–40 lbs），曲柄徑向跳動嚴控 ≤ 0.25 mm（每 90° 量 4 點消除鬆點）。'
      },
      {
        num: '06',
        title: '電控軟起步調校 + 停車自動退檔',
        tag: '電控整合',
        body: '與馬達廠（Bosch / Avinox / Shimano / Pinion）合作調校 0 RPM 起步扭力爬升斜率（Soft Start / Torque Ramp），避免靜止重檔一踩即爆發 120 Nm 衝擊；並優先搭配 Enviolo Automatiq、Shimano Auto-Shift 或 Pinion Start-Select，紅燈停車自動退回輕起步檔。'
      }
    ],
    avinoxCaseStudy: {
      title: '自研皮帶車架案例：DJI Avinox 馬達（105–120 Nm）+ 55T 前齒盤 + 122T 皮帶（22T vs. 25T）',
      subtitle: '此為採用 DJI Avinox 中置馬達之「新開模皮帶車架」試算（非 Amflow PL / PX / PR 市售鏈條車）；以 Gates CDX 55T（CT11554AA，OD 190.7 mm / 節圓半徑 96.29 mm）與 122T 皮帶（1,342 mm）實算比較兩種後齒比對拉力、花鼓耐扭與滑動勾爪的影響',
      forceReduction: [
        { teeth: '39T', radius: '68.3 mm', forceN: '3,222 N', forceKgf: '328.6 kgf', delta: '基準（極易跳齒）' },
        { teeth: '46T', radius: '80.5 mm', forceN: '2,732 N', forceKgf: '278.6 kgf', delta: '-15.2%' },
        { teeth: '50T', radius: '87.5 mm', forceN: '2,513 N', forceKgf: '256.3 kgf', delta: '-22.0%' },
        { teeth: '55T (本案)', radius: '96.3 mm', forceN: '2,285 N', forceKgf: '233.0 kgf', delta: '-29.1%（顯著降載）', highlight: true }
      ],
      variants: [
        {
          metric: '初級齒比 (Primary Ratio)',
          v22: '2.50 : 1（符合 Rohloff 重載/雙人 ≥ 2.50 標準）',
          v25: '2.20 : 1（高於 Rohloff 最低 1.90，但偏輕）'
        },
        {
          metric: '122T 皮帶名義中心距 (Nominal RC)',
          v22: '455.6 mm',
          v25: '447.9 mm（較 22T 短 7.7 mm）'
        },
        {
          metric: '單齒比滑動勾爪包絡線 (-10 / +2 mm)',
          v22: '445.6 – 457.6 mm（淨行程 12.0 mm）',
          v25: '437.9 – 449.9 mm（淨行程 12.0 mm）'
        },
        {
          metric: '後皮帶輪包角與嚙合齒數',
          v22: '165.4° · 約 10.1 齒嚙合（OD 75.3 mm）',
          v25: '166.5° · 約 11.6 齒嚙合（+15% 嚙合齒，抗跳齒更佳）'
        },
        {
          metric: '皮帶起步拉力 @ 220 Nm（120 Boost + 100 站踩）',
          v22: '2,285 N（233.0 kgf）',
          v25: '2,285 N（233.0 kgf，前輪同為 55T 故拉力相同）'
        },
        {
          metric: '皮帶極端拉力 @ 240 Nm（120 Boost + 120 重踩）',
          v22: '2,493 N（254.2 kgf）',
          v25: '2,493 N（254.2 kgf）'
        },
        {
          metric: '後花鼓承受輸入扭力 @ 220 / 240 Nm',
          v22: '88.0 Nm / 96.0 Nm（Enviolo HD 100 Nm 與 Rohloff 130 Nm 皆安全！）',
          v25: '100.0 Nm / 109.1 Nm（已觸及/超越 Enviolo HD 100 Nm 上限，僅 Rohloff 130 Nm 或單速安全！）'
        },
        {
          metric: '80 RPM 對應時速（28"/700×50c Ø722 mm）',
          v22: '1:1 直驅 27.2 km/h · Rohloff 7.6–39.9 km/h · Enviolo 13.6–51.7 km/h',
          v25: '1:1 直驅 24.0 km/h · Rohloff 6.7–35.1 km/h · Enviolo 12.0–45.5 km/h'
        },
        {
          metric: 'Gates CDX 原廠標準料號供應狀態',
          v22: '【標準量產件】Rohloff (CT1122RSMN)、Enviolo (CT1122VMN)、Shimano (CT1122XMN-U)、9-Spline (CT1122SMN)',
          v25: '【採購警訊】Gates CDX 型錄無標準 25T！大於 23T 以偶數跳號：實務最近現貨為 24T（RC 450.5 mm）或 26T（RC 445.4 mm），選 25T 須客製開模或確認非標準料。'
        }
      ],
      frameFindings: [
        {
          title: '共用單一車架與同一條 122T 皮帶之滑動勾爪行程',
          level: 'ok',
          text: '若想讓同一支車架免換皮帶直接切換 22T 與 25T，滑動勾爪中心距必須涵蓋 437.9 mm（25T 安裝）至 457.6 mm（22T 張緊），總行程至少 19.7 mm（工程設計建議抓 ≥ 22 mm，正好符合 Gates 多齒比 16–30 mm 建議區間）。'
        },
        {
          title: '【致命陷阱】DJI Avinox 55 mm Chainline 與後花鼓 Beltline 匹配',
          level: 'danger',
          text: 'DJI Avinox 原廠 4-Bolt 104 BCD 爪片基準為 55 mm（可直接鎖 Gates CT11554AA 55T）。後花鼓首選 Rohloff 135/142（54.7 mm，幾乎零誤差 Δ0.3 mm！）或 Boost 148 單速花鼓（墊片調至 55 mm）。若搭 Enviolo Boost 148（48.7 mm）或 Shimano IGH（45.5 mm），前盤須內縮 6.3–9.5 mm，極高機率直接撞到 Avinox 馬達殼體或後下叉！'
        },
        {
          title: '【3D 干涉必查】55T 大外徑（OD 190.7 mm）後下叉與離地間隙',
          level: 'warn',
          text: 'Gates CDX 55T 齒頂外徑達 190.7 mm（半徑 95.35 mm），比一般 Avinox 34T 齒盤大近 45 mm！依 Gates p.21 最小 2.0 mm 間隙規範，後下叉避讓半徑須 ≥ 97.4 mm（建議預留 ≥ 100 mm），且強烈建議加裝結構式護盤（Bash Guard）防止越野托底撞擊皮帶。'
        },
        {
          title: '選型結論：22T vs. 25T（或現貨 24T）怎麼挑？',
          level: 'ok',
          text: '追求 120 Nm Boost 全功率耐久性、標準料號與較高極速（> 35 km/h）→ 優先選 55T / 22T（花鼓扭力 88–96 Nm 餘裕足、現貨全支援）。若偏向重度爬坡與增加後輪嚙合齒數防跳齒 → 實務建議改用 Gates 現貨 24T（RC 450.5 mm、齒比 2.29）或 26T（RC 445.4 mm），並強制搭 Rohloff（130 Nm）+ Snubber（1.0–1.5 mm）與止退頂絲！'
        },
        {
          title: '實車對照：Amflow TL Carbon（RC = 470 mm · 勿與其他 Amflow 鏈條車混用）',
          level: 'warn',
          text: 'Amflow TL Carbon 官方全尺碼後下叉長為 470 mm（Avinox M2 110/125 Nm、全避震 190×45 mm）；若針對 RC = 470 mm 評估 55T 皮帶，須改用 Gates 125T（55T/22T = 472.2 mm、55T/24T = 467.1 mm、55T/25T = 464.5 mm）並搭全避震張力輪。其餘 Amflow 市售 E-MTB（PL / PX / PR）皆為純鏈條車架，請勿混用皮帶車架參數；Amflow 原廠唯一量產皮帶車為 UE Carbon Pro（RC 427 mm / Gates CDX 111T）。'
        }
      ]
    }
  }
};

