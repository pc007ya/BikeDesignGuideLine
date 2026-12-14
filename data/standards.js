window.BIKE_GUIDE_DATA = window.BIKE_GUIDE_DATA || {};

window.BIKE_GUIDE_DATA.standards = {
  intro: '車架介面標準（Frame Standards）是將零件順利裝上車架的契約。只要五通殼寬、頭碗編碼、貫通軸牙距或碟煞座差了 1 mm，整批樣車就無法組裝。以下整理 5 大必背工程標準表。',
  tabs: [
    {
      id: 'bb',
      title: '五通規格 (Bottom Bracket)',
      subtitle: '決定曲柄軸心相容性、異音風險與五通區結構剛性',
      columns: ['標準名稱', '介面型式', '五通殼寬 (Width)', '五通內徑 / 螺紋', '相容軸心', '適用車種與設計建議'],
      rows: [
        {
          name: 'BSA (英牙螺紋)',
          type: '螺紋 (左正牙 / 右反牙)',
          width: '68 mm (Road/Gravel/Urban) / 73 mm (MTB) · 公差 ±0.5 mm',
          bore: '1.37" × 24 TPI (≈ Ø34.8 mm) · 45° 端面內倒角 ≤ Ø37 mm',
          spindle: '24 mm (Shimano) / 28.99 mm (SRAM DUB) / 30 mm (極窄培林)',
          categories: ['road', 'gravel', 'mtb', 'urban'],
          notes: '【最推薦】維修最友善、零異音、全球備料充足。45° 端面倒角若超過 Ø37 mm 會造成卡式五通旋入過深導致鏈線偏移。'
        },
        {
          name: 'T47 Internal (內鎖式 · SRAM Spec p.58)',
          type: '大徑螺紋 (NDS: M47×1-4H RH / DS: M47×1-4H LH)',
          width: '85.5 mm (±0.5 mm，另有 77-A 非對稱 34/42.75) · MTB 92 mm',
          bore: '通孔 Ø45.5 mm MIN · 兩側牙深 14 mm MIN',
          spindle: '24 mm / 28.99 mm (DUB) / 30 mm (全軸心通吃！)',
          categories: ['road', 'gravel', 'mtb'],
          notes: '結合壓入式寬五通剛性（方便全內走線過 BB 下方）與螺紋式防異音優點，高階碳纖車首選（參照下方官方 CAD 圖）。'
        },
        {
          name: 'T47 External (外鎖式)',
          type: '大徑螺紋 (M47 × 1.0)',
          width: '68 mm (Road/Gravel) · 73 mm (MTB)',
          bore: 'M47 × 1.0 mm',
          spindle: '24 mm / 28.99 mm (DUB) / 30 mm',
          categories: ['road', 'gravel', 'mtb'],
          notes: '常見於金屬車架（鈦/鋼/鋁）與部分品牌碳車，培林外置拆裝工具咬合面積比 T47i 更好。'
        },
        {
          name: 'BB86 / BB92 (PF41)',
          type: '壓入式 (Press-Fit · Road 限對稱殼)',
          width: '86.5 ± 0.5 mm (LL = LR = 43.25 mm) · MTB 89.5/92 mm',
          bore: 'Ø41.0 mm (公差建議 +0 / -0.05 mm)',
          spindle: '24 mm (最佳) / 28.99 mm DUB（30 mm 培林珠極小不建議）',
          categories: ['road', 'gravel', 'mtb'],
          notes: '量產碳車常用，成本低且重量輕；若五通內有走線開孔須加裝防塵內套筒，且同軸度與圓度須嚴格管控防異音。'
        },
        {
          name: 'PF30 / BB386EVO',
          type: '壓入式 (Press-Fit)',
          width: '68/73 mm (PF30) · 86.5 mm (BB386EVO)',
          bore: 'Ø46.0 mm',
          spindle: '30 mm / 28.99 mm DUB / 24 mm (轉接)',
          categories: ['road', 'gravel', 'mtb'],
          notes: '大孔徑利於 30 mm 軸心與內走線，但新開案多數已被 T47 取代。'
        },
        {
          name: 'E-Bike 專用馬達介面',
          type: '中置馬達直接整合五通',
          width: '依馬達廠規範 (Bosch / Avinox / Shimano / Pinion)',
          bore: '專用鍛造鋁/碳纖馬達安裝座',
          spindle: 'ISIS / Shimano Hollowtech Spline / 專用花鍵',
          categories: ['emtb', 'etrekking', 'urban'],
          notes: '無傳統 BB 殼！設計重點轉移至馬達安裝耳同軸度、鎖點平面度與馬達散熱/走線空間。'
        }
      ]
    },
    {
      id: 'headset',
      title: '頭碗 SHIS 編碼與內走線 (Headset)',
      subtitle: 'SHIS 編碼公式：[型式 EC/ZS/IS] + [頭管內徑 mm] / [前叉舵管外徑 mm]',
      columns: ['SHIS 編碼範例', '型式說明', '頭管加工尺寸', '常見搭配前叉舵管', '適用車種與設計重點'],
      rows: [
        {
          name: 'IS42/28.6 | IS52/40',
          type: 'IS (Integrated 隱藏式，培林直放碳/鋁座)',
          width: '上 Ø42 mm (45° 倒角) / 下 Ø52 mm (45° 倒角)',
          bore: '1-1/8" → 1.5" 錐形舵管 (Tapered)',
          categories: ['road', 'gravel', 'mtb'],
          notes: '最常見於傳統碳纖公路、礫石與 XC 車架，重量最輕；倒角角度 (45°/36°) 與深度必須精準管控。'
        },
        {
          name: 'IS52/28.6 | IS52/40 (全內走線 ICR)',
          type: 'IS 放大上培林（供油管/線組從上培林內側穿過）',
          width: '上 Ø52 mm / 下 Ø52 mm',
          bore: '1-1/8" 圓管或 D-Shape 舵管 → 1.5" 下端',
          categories: ['road', 'gravel', 'emtb', 'etrekking'],
          notes: '【現代全內走線主力】如 FSA ACR / SMR、Acros ICR、Deda DCR。使用 1.5" 上培林搭配專用壓環，讓 2–4 條線組免鑽車架側孔直接由龍頭下穿頭管！'
        },
        {
          name: 'ZS44/28.6 | ZS56/40',
          type: 'ZS (Zero Stack 半隱藏壓入碗)',
          width: '上 Ø44 mm / 下 Ø56 mm',
          bore: '1-1/8" → 1.5" 錐形前叉',
          categories: ['mtb', 'emtb', 'etrekking', 'urban'],
          notes: '鋁合金登山車與 E-Trekking 經典標準；亦可選用 ZS56/56（上下同徑）以支援角度微調頭碗 (Angle-Set) 或 ICR 頭管內走線。'
        },
        {
          name: 'ZS56/28.6 | ZS56/40 (或 ZS66 下端)',
          type: 'ZS 大口徑頭管（E-MTB / Enduro 專用）',
          width: '上 Ø56 mm / 下 Ø56 mm (1.8" 舵管用 Ø66 mm)',
          bore: '1-1/8"→1.5" 或 E-MTB 強化 1.8" 錐形前叉 (Ø46 mm 下座)',
          categories: ['emtb', 'mtb', 'etrekking'],
          notes: '【E-MTB 必知】長行程高重量 E-MTB 常採用 1.8" (66 mm 頭管) 下頭碗增強車頭剛性，並可內建轉向限位器 (BlockLock 120°–150°) 防止前叉撞擊碳纖下管！'
        }
      ]
    },
    {
      id: 'brake',
      title: '碟煞鎖座標準 (Brake Mounts)',
      subtitle: '確認鎖孔距、原生碟盤尺寸 (Native Rotor Size) 與最大碟盤空間',
      columns: ['標準型式', '螺絲孔距', '原生對應碟盤', '最大建議碟盤', '適用車種與設計要點'],
      rows: [
        {
          name: 'Flat Mount (平鎖式 · SRAM Spec p.85)',
          type: '前叉 70 mm / 後下叉 34 mm (穿孔寬 5.2±0.1 mm，Boss ≥ Ø14 mm)',
          width: '原生 140 mm (A=16/B=36.5) 或 160 mm (A=21/B=45.0)',
          bore: '160 mm (Road) / 180 mm (Gravel) · C=7.05 mm (142/148/157)',
          categories: ['road', 'gravel', 'urban'],
          notes: '【官方 CAD 公差】後下叉厚度須為 10/15/20/25/30/35/40 ±0.5 mm、上下平面平行度 ≤ 0.15 mm、安裝面嚴禁上漆！'
        },
        {
          name: 'Post Mount 160 (PM6)',
          type: '74.2 mm (M6 牙孔)',
          width: '原生 160 mm (無需轉接座)',
          bore: '180 / 203 mm (加轉接座)',
          categories: ['mtb', 'etrekking', 'urban'],
          notes: 'XC MTB、硬尾登山車與 E-Trekking 常見。'
        },
        {
          name: 'Post Mount 180 (PM7)',
          type: '74.2 mm (M6 牙孔)',
          width: '原生 180 mm',
          bore: '203 / 220 mm (加轉接座)',
          categories: ['emtb', 'mtb', 'etrekking'],
          notes: 'Trail / Enduro MTB 與全功率 E-MTB 主流！E-MTB 車重高，後輪普遍標配 200 / 203 mm（甚至 220 mm）碟盤，設計後三角務必預留 203/220 mm 旋轉間隙與卡鉗避讓空間！'
        },
        {
          name: 'Post Mount 200 / 203 (PM8)',
          type: '74.2 mm (M6 牙孔)',
          width: '原生 200 或 203 mm',
          bore: '220 mm',
          categories: ['emtb', 'mtb'],
          notes: '長行程 Enduro / DH / 重載 E-MTB 專用；注意 SRAM 碟盤為 200 mm 而 Shimano/Magura 為 203 mm，PM200 座無法直接不加墊片裝 203 碟盤。'
        }
      ]
    },
    {
      id: 'axle',
      title: '貫通軸與勾爪介面 (Thru-Axle & UDH)',
      subtitle: '確認 O.L.D. 開檔寬度、軸徑、螺紋牙距 (Thread Pitch) 與勾爪標準',
      columns: ['位置 / 規格', 'O.L.D. 開檔寬度', '軸徑 × 常見牙距', '勾爪標準', '適用車種與防呆要點'],
      rows: [
        {
          name: '前輪 Road / Gravel',
          type: '100 mm',
          width: 'Ø12 mm × P1.5 或 P1.0',
          bore: '封閉式貫通軸 (Closed Dropout)',
          categories: ['road', 'gravel', 'urban'],
          notes: '務必於圖面與 BOM 明確標註「總軸長 (Total Length) + 牙長 (Thread Length) + 牙距 (Pitch) + 軸頭錐面/平面」！'
        },
        {
          name: '前輪 MTB / E-MTB / E-Trekking (Boost)',
          type: '110 mm',
          width: 'Ø15 mm × P1.5 (RockShox / Fox 標準)',
          bore: '避震前叉專用 (Torque Cap 相容)',
          categories: ['emtb', 'mtb', 'etrekking'],
          notes: '部分 E-Trekking 輕量避震前叉仍使用 100 × 15 mm 或 100 × 12 mm，採購前叉與前花鼓前須雙向確認。'
        },
        {
          name: '後輪 Road / Gravel',
          type: '142 mm',
          width: 'Ø12 mm × P1.0 (UDH 強制 P1.0) 或 P1.5 / P1.75',
          bore: 'UDH (新案強烈建議) 或 專屬吊耳',
          categories: ['road', 'gravel'],
          notes: '【重要趨勢】2025+ 新開模 Gravel 車架一律建議導入 UDH（牙距即統一為 M12×P1.0），同時相容 SRAM XPLR 13s、T-Type Mullet 與所有傳統後變。'
        },
        {
          name: '後輪 MTB / E-MTB (Boost 148 + UDH)',
          type: '148 mm',
          width: 'Ø12 mm × P1.0 (貫通軸正牙) · UDH 固定螺絲左旋反牙 25 N·m',
          bore: 'SRAM UDH (Universal Derailleur Hanger · Rev H)',
          categories: ['emtb', 'mtb', 'etrekking'],
          notes: '【SRAM UDH Rev C 官方 NOTICE】UDH 吊耳螺絲為「左旋反牙」須用雙向扭力扳手逆時針鎖至 25 N·m，且「嚴禁」於 UDH 吊耳內牙與螺絲外牙塗抹黃油！'
        },
        {
          name: '後輪 內變速花鼓 (IGH / 皮帶車)',
          type: '135 mm (部分 Rohloff 支援 142/148)',
          width: 'M10 實心軸槽寬 10 mm · 勾爪厚度 4.0–7.5 mm（CT-S500 需 5.0–9.0 mm）',
          bore: 'Sliding / Horizontal (20°–38° 斜勾爪) + Frame Split',
          categories: ['etrekking', 'urban'],
          notes: 'Shimano Alfine/Nexus 勾爪須承受防轉華司 ± 雙向反扭力（貫通軸版全由左側扭力臂與止轉銷承載）；另須預留皮帶張力行程（±10–15 mm）。'
        }
      ]
    },
    {
      id: 'seatpost',
      title: '座管、升降座管與輪胎間隙 (Seatpost & Clearance)',
      subtitle: '立管設計最容易忽略的「最大插入深度」與「ISO 輪胎安全間隙」',
      columns: ['設計項目', '常見規格值', '關鍵公差 / 檢核標準', '常見設計地雷', '適用車種'],
      rows: [
        {
          name: '圓形座管管徑',
          type: 'Ø27.2 mm (Road/Gravel) · Ø30.9 / Ø31.6 mm (MTB/E-MTB) · Ø34.9 mm (重載 E-MTB)',
          width: '立管內孔公差：+0.05 ~ +0.15 mm（確保不夾傷亦不滑落）',
          bore: '若立管彎折或內有避震轉點/水壺鉚釘，會嚴重限制長行程升降座管 (Dropper Post) 插入深度！',
          categories: ['emtb', 'mtb', 'etrekking', 'gravel', 'road', 'urban'],
          notes: '現代 M/L 號 E-MTB / MTB 應至少支援 170–200 mm 行程升降座管（立管直段插入深度目標 ≥ 260–290 mm）。'
        },
        {
          name: '輪胎安全間隙 (ISO 4210)',
          type: 'Road/Gravel: 單側 ≥ 4–6 mm · MTB/E-MTB: 單側 ≥ 6–8 mm (泥土餘裕)',
          width: '土除車 (E-Trekking / Urban) 輪胎與土除間隙建議 10–15 mm',
          bore: '不同品牌輪胎裝在寬輪框 (內寬 25–30 mm) 上實際寬度常比標示多 2–4 mm！',
          categories: ['emtb', 'mtb', 'etrekking', 'gravel', 'road', 'urban'],
          notes: '設計 3D 時須以「ETRTO 最大公差外徑 + 寬框膨脹係數」建模，全避震車須同時驗證「避震壓縮到底 (Full Bottom-Out)」時輪胎不磨立管。'
        },
        {
          name: '座管夾與防塵防水',
          type: '外露式管束 (34.9 / 36.4 / 38.6 mm) 或 隱藏式楔形迫緊 (Wedge)',
          width: '碳纖座管建議扭力 4–6 Nm',
          bore: '開槽方向建議避開後輪泥水直噴側（或加防水橡膠套），減少立管積水與異音。',
          categories: ['road', 'gravel', 'emtb', 'etrekking'],
          notes: 'E-Bike 車架若為內走線升降座管，須在馬達頂部與立管底部間預留平滑線管導槽，避免線管折死卡頓。'
        }
      ]
    }
  ]
};
