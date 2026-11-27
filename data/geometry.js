window.BIKE_GUIDE_DATA = window.BIKE_GUIDE_DATA || {};

window.BIKE_GUIDE_DATA.geometry = {
  intro: '車架幾何（Frame Geometry）決定了車輛的操控靈敏度、高速穩定性、爬坡重心分配與騎乘姿勢。點選下方圖面上的任意標註或參數卡片，即可檢視量測基準、工程意義與各車種建議區間。',
  sagNotes: [
    {
      title: '避震車動態幾何變化 (Dynamic Geometry at Sag)',
      body: '設計全避震 MTB / E-MTB 時，必須同時檢核靜態 (Static) 與 25%–30% 預壓 (Sag) 狀態下的幾何：前叉下壓會使頭管角 (HTA) 變陡約 1°–1.5°、Reach 變長、BB 高度下降（需確認曲柄踏板離地間隙 Pedal Clearance，通常靜態 BB Height 建議 ≥ 335–345 mm）。'
    },
    {
      title: '車架尺寸放大原則 (Size-Specific Geometry)',
      body: '現代車架不僅拉長 Reach，高階 E-MTB 與 MTB 亦常導入「隨尺寸變化的後下叉長 (Size-Specific Chainstay / RC)」，確保 XS 到 XL 騎士的前後輪配重比例一致。'
    }
  ],
  params: [
    {
      id: 'reach',
      name: '前伸量',
      en: 'Reach',
      abbr: 'R',
      unit: 'mm',
      svgGroup: 'svg-reach',
      definition: '五通中心 (BB Center) 至頭管頂部中心 (Top of Head Tube Center) 的「水平距離」。',
      meaning: '現代選尺寸與評估站姿騎乘空間的最核心指標，不受立管角度 (STA) 影響。Reach 越長，站姿重心越穩定、下坡容錯高；過長則會讓騎士過度前傾、手腕負擔大。',
      designTip: '比較不同車架尺寸時，務必將 Reach 與 Stack 一起看（Stack 每增加 10 mm，有效水平座艙約縮短 3 mm）。',
      effects: {
        increase: '站姿更穩定、高速下坡信心提升、轉彎需更主動壓車',
        decrease: '操控更靈活、姿勢更直立、適合窄彎或休閒通勤'
      },
      ranges: {
        emtb: '450 – 495 mm (M/L)',
        etrekking: '390 – 440 mm',
        mtb: '455 – 500 mm (Trail/Enduro M/L)',
        gravel: '385 – 415 mm',
        road: '375 – 400 mm',
        urban: '370 – 420 mm'
      }
    },
    {
      id: 'stack',
      name: '堆高',
      en: 'Stack',
      abbr: 'S',
      unit: 'mm',
      svgGroup: 'svg-stack',
      definition: '五通中心 (BB Center) 至頭管頂部中心 (Top of Head Tube Center) 的「垂直距離」。',
      meaning: '決定車頭高低與騎乘上半身俯角的核心參數。相較於只看頭管長 (Head Tube Length)，Stack 已納入前叉長 (Axle-to-Crown) 與 BB Drop，是最準確的跨車種比較基準。',
      designTip: 'Stack / Reach 比值 (STR)：< 1.42 偏競賽趴姿；1.45–1.55 屬耐力/礫石舒適區間；> 1.58 偏休旅直立。',
      effects: {
        increase: '上半身更直立舒適、減少下坡翻車感 (OTB)、減少頭碗墊片需求',
        decrease: '風阻更低、爬坡前輪更貼地不易浮頭、更具競技侵略性'
      },
      ranges: {
        emtb: '620 – 655 mm',
        etrekking: '610 – 670 mm',
        mtb: '610 – 645 mm',
        gravel: '565 – 610 mm',
        road: '520 – 575 mm',
        urban: '590 – 660 mm'
      }
    },
    {
      id: 'hta',
      name: '頭管角度',
      en: 'Head Tube Angle (HTA)',
      abbr: 'HTA',
      unit: '°',
      svgGroup: 'svg-hta',
      definition: '頭管中心軸線與水平地面所形成的夾角。',
      meaning: '決定轉向靈敏度、軸距與高速下坡穩定性的關鍵角度。角度越趴（數值越小），Trail 越大，高速與陡坡穩定度越高；角度越陡（數值越大），低速轉向越輕快。',
      designTip: '變更前叉行程 ±10 mm，約會改變頭管角 ±0.5°（並連帶改變 STA 與 BB 高度）。',
      effects: {
        increase: '（角度變陡）轉向更靈敏迅速、低速過彎不遲鈍、爬坡不易晃頭',
        decrease: '（角度變趴）高速與陡降穩定性大增、輪胎更易滾過障礙物、軸距拉長'
      },
      ranges: {
        emtb: '63.5° – 65.5°',
        etrekking: '67.0° – 69.5°',
        mtb: '63.5° (Enduro) – 67.5° (XC)',
        gravel: '69.5° – 71.5°',
        road: '72.0° – 73.5°',
        urban: '69.0° – 71.5°'
      }
    },
    {
      id: 'sta',
      name: '有效立管角度',
      en: 'Effective Seat Tube Angle (eSTA)',
      abbr: 'STA',
      unit: '°',
      svgGroup: 'svg-sta',
      definition: '五通中心連線至「與頭管頂部同高之座管中心點」與水平面的夾角。',
      meaning: '決定騎士坐姿踩踏時骨盆相對於五通的前後位置。角度越陡，重心越靠前，陡坡坐踩發力更直接且前輪不易翹頭（對 E-MTB 高扭力陡坡爬升極關鍵）。',
      designTip: '全避震或彎曲立管車架必須區分「實際立管角 (Actual STA)」與「有效立管角 (Effective STA)」，設計時須檢核座墊拉高後的有效角度變化與避震器干涉。',
      effects: {
        increase: '（角度變陡）陡坡踩踏效率高、前輪抓地力佳、縮短有效上管長 (ETT)',
        decrease: '（角度變緩）平路長途手部壓力較輕、重心較偏後輪'
      },
      ranges: {
        emtb: '76.5° – 78.5°',
        etrekking: '73.5° – 75.5°',
        mtb: '75.5° – 78.0°',
        gravel: '73.0° – 74.5°',
        road: '73.0° – 74.5°',
        urban: '72.5° – 74.5°'
      }
    },
    {
      id: 'trail',
      name: '拖曳距',
      en: 'Trail',
      abbr: 'TR',
      unit: 'mm',
      svgGroup: 'svg-trail',
      definition: '頭管軸線延伸至地面的交點，與前輪接地點之間的水平距離。',
      meaning: '由「頭管角 (HTA) + 前叉偏移量 (Fork Offset / Rake) + 輪胎外徑」共同決定，類似賣場推車前輪的自動回正效應。Trail 越大，直線越穩；越小則轉向越輕巧。',
      designTip: '增加 Fork Offset 會「減少」Trail（不要搞反！）。可用本手冊的「工程計算機」即時驗證不同胎寬對 Trail 的影響。',
      effects: {
        increase: '高速直線穩定度高、雙手放把回正力強、低速轉向有沉重感 (Wheel Flop)',
        decrease: '轉向輕快敏捷、低速靈活，但過小 (< 50 mm) 高速容易神經質'
      },
      ranges: {
        emtb: '115 – 135 mm',
        etrekking: '80 – 100 mm',
        mtb: '105 (XC) – 135 mm (Enduro)',
        gravel: '65 – 80 mm',
        road: '55 – 63 mm',
        urban: '60 – 85 mm'
      }
    },
    {
      id: 'offset',
      name: '前叉偏移量',
      en: 'Fork Offset / Rake',
      abbr: 'FO',
      unit: 'mm',
      svgGroup: 'svg-offset',
      definition: '前輪軸心與頭管中心軸線之間的垂直偏移距離。',
      meaning: '用來微調 Trail 與前中心距 (Front-Center) 的關鍵參數。現代 29" MTB / E-MTB 普遍採用短偏移 (44 mm) 以搭配趴頭管角，提供沉穩前輪抓地感。',
      designTip: '確認採購前叉規格時，務必同步確認 Offset（如 RockShox / Fox 29" 常見 44 mm 或 51 mm；Road/Gravel 常見 45–50 mm）。',
      effects: {
        increase: 'Trail 變小（轉向變輕快）、Front-Center 變長（減少鞋尖干涉）',
        decrease: 'Trail 變大（高速穩定與前輪抓地感增加）'
      },
      ranges: {
        emtb: '44 mm (29" 主流)',
        etrekking: '44 – 51 mm',
        mtb: '44 mm (Trail/Enduro) / 44–51 mm (XC)',
        gravel: '45 – 52 mm',
        road: '43 – 50 mm',
        urban: '45 – 55 mm'
      }
    },
    {
      id: 'bbdrop',
      name: '五通下沉量',
      en: 'BB Drop',
      abbr: 'BBD',
      unit: 'mm',
      svgGroup: 'svg-bbdrop',
      definition: '前後輪軸心連線低於五通中心的垂直距離（正值代表 BB 低於輪軸線）。',
      meaning: '決定全車重心高低。BB Drop 越大（重心越低），騎士有「坐在車內」的包覆感，過彎穩定度大增；但過低在越野或 E-MTB 爬坡踩踏時容易發生曲柄打石頭 (Pedal Strike)。',
      designTip: 'E-MTB 因應高扭力爬坡與短曲柄趨勢（160–165 mm），BB Height 通常抓 340–350 mm；若改用 Mullet 輪組 (前 29" / 後 27.5")，須注意 BB 高度會降低約 10–12 mm。',
      effects: {
        increase: '重心更低、過彎貼地性與穩定感大幅提升',
        decrease: '離地間隙大、越野越障與壓彎踩踏不易打地'
      },
      ranges: {
        emtb: '20 – 35 mm (29" / Mullet)',
        etrekking: '45 – 60 mm',
        mtb: '25 – 45 mm (視輪徑與行程)',
        gravel: '68 – 78 mm',
        road: '68 – 75 mm',
        urban: '55 – 70 mm'
      }
    },
    {
      id: 'chainstay',
      name: '後下叉長 / 後中心距',
      en: 'Chainstay Length (RC)',
      abbr: 'RC',
      unit: 'mm',
      svgGroup: 'svg-rc',
      definition: '五通中心至後輪軸心的距離（實務設計常用水平投影或中心直線距，需於圖面標明）。',
      meaning: '控制後輪抓地力、爬坡抗翹頭與過彎靈活度。E-MTB 因中置馬達殼體佔位與陡坡防翹頭需求，RC 通常比純人力 MTB 稍長。',
      designTip: '皮帶驅動 (Gates) 車架的 RC 必須精確匹配 11 mm 節距皮帶長度；雙避震車還須檢核壓縮全程的輪胎與立管間隙 (Tire-to-Seat-Tube Clearance)。',
      effects: {
        increase: '陡坡爬升前輪不易浮頭、高速穩定、寬胎/土除空間充裕',
        decrease: '拉車頭 (Manual) 輕鬆、急彎靈活俐落、加速反應直接'
      },
      ranges: {
        emtb: '440 – 465 mm',
        etrekking: '455 – 485 mm',
        mtb: '428 – 445 mm',
        gravel: '420 – 440 mm',
        road: '405 – 418 mm',
        urban: '435 – 465 mm'
      }
    },
    {
      id: 'wheelbase',
      name: '軸距',
      en: 'Wheelbase (WB)',
      abbr: 'WB',
      unit: 'mm',
      svgGroup: 'svg-wb',
      definition: '前輪軸心至後輪軸心的水平總距離（WB ≈ Front-Center + Rear-Center 水平分量）。',
      meaning: '決定車輛整體穩定度與迴轉半徑的綜合指標。長軸距如高速列車般平穩，短軸距則像卡丁車般靈巧。',
      designTip: '設計 E-Trekking 與城市車時，也要考量電梯尺寸、汽車攜車架與歐洲停車架的總長限制。',
      effects: {
        increase: '高速與碎石路面極穩定、減少前後俯仰感',
        decrease: '窄彎與都會巷弄迴轉半徑小、車身更緊湊'
      },
      ranges: {
        emtb: '1220 – 1290 mm (M/L)',
        etrekking: '1120 – 1200 mm',
        mtb: '1180 – 1270 mm',
        gravel: '1020 – 1070 mm',
        road: '980 – 1015 mm',
        urban: '1050 – 1140 mm'
      }
    },
    {
      id: 'frontcenter',
      name: '前中心距',
      en: 'Front-Center (FC)',
      abbr: 'FC',
      unit: 'mm',
      svgGroup: 'svg-fc',
      definition: '五通中心至前輪軸心的距離。',
      meaning: '直接影響「鞋尖干涉 (Toe Overlap)」與下坡抗前翻能力。小尺寸 Road / Gravel 車架最常遇到鞋尖打到前輪或土除的問題。',
      designTip: 'ISO 4210 安全法規對城市/登山/公路車皆有 Toe Clearance 規定：設計土除車 (E-Trekking / Urban) 時，建議 FC ≥ 610 mm 以上並以 170/175 mm 曲柄 + 鞋長實測 3D 干涉！',
      effects: {
        increase: '消除鞋尖干涉、陡坡下衝不易前翻 (OTB)',
        decrease: '前輪負重增加（過彎抓地直接），但小尺寸易有 Toe Overlap'
      },
      ranges: {
        emtb: '785 – 840 mm',
        etrekking: '660 – 730 mm',
        mtb: '760 – 830 mm',
        gravel: '605 – 645 mm',
        road: '575 – 605 mm',
        urban: '620 – 680 mm'
      }
    },
    {
      id: 'standover',
      name: '跨高',
      en: 'Standover Height',
      abbr: 'SO',
      unit: 'mm',
      svgGroup: 'svg-standover',
      definition: '地面至上管中點（或 BB 前方特定基準點）上緣的垂直高度。',
      meaning: '影響騎士停車雙腳著地與越野緊急跳車時的安全性。現代登山車與 E-Trekking 普遍採用壓縮上管 (Sloping Top Tube) 或低跨點 (Step-Through / Mid-Step) 設計。',
      designTip: '設計低跨點 E-Trekking 車架（無上管或低上管）時，單一下管須同時容納內藏電池並承受極高抗扭與疲勞載重，頭管與馬達座交界處需重點做 FEA 應力補強。',
      effects: {
        increase: '前三角空間較大（可放水壺/較長電池），但身材嬌小騎士不易上下車',
        decrease: '上下車輕鬆安全、越野重心移動空間大（可搭配更長行程升降座管）'
      },
      ranges: {
        emtb: '720 – 775 mm',
        etrekking: '450 (低跨) – 780 mm (高跨)',
        mtb: '700 – 760 mm',
        gravel: '740 – 800 mm',
        road: '740 – 795 mm',
        urban: '440 (低跨) – 770 mm'
      }
    },
    {
      id: 'ett',
      name: '有效上管長',
      en: 'Effective Top Tube (ETT)',
      abbr: 'ETT',
      unit: 'mm',
      svgGroup: 'svg-ett',
      definition: '頭管頂部中心沿水平線延伸至立管中心軸線的距離。',
      meaning: '決定「坐姿」狀態下座墊到龍頭的水平伸展距離。相較於 Reach 看站姿，ETT 則是評估公路、礫石、旅行車長途坐姿舒適度的重要指標。',
      designTip: 'ETT 與 Reach、STA 存在幾何連動：同樣 Reach 下，立管角越陡，ETT 反而越短。',
      effects: {
        increase: '坐姿伸展更長、呼吸較順暢但腰背負擔增',
        decrease: '坐姿緊湊直立，適合短途或休閒騎乘'
      },
      ranges: {
        emtb: '590 – 630 mm (M/L)',
        etrekking: '585 – 625 mm',
        mtb: '595 – 635 mm',
        gravel: '545 – 575 mm',
        road: '530 – 565 mm',
        urban: '560 – 610 mm'
      }
    }
  ]
};
