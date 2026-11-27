window.BIKE_GUIDE_DATA = window.BIKE_GUIDE_DATA || {};

window.BIKE_GUIDE_DATA.checklist = {
  intro: '新案開模前 / 3D Freeze 前的工程檢核清單（Design Review Checklist）。勾選進度會自動儲存於瀏覽器本機，並可依車種篩選或直接列印成 PDF 附於設計審查報告中。',
  groups: [
    {
      id: 'chk-geo',
      title: '1. 車架幾何與人體工學檢核 (Geometry & Ergonomics)',
      items: [
        {
          id: 'geo-1',
          text: '已確認各尺寸 (XS–XL) 的 Stack / Reach 遞增曲線平順，且已標明前叉 Axle-to-Crown 與 Offset 基準。',
          categories: ['emtb', 'etrekking', 'mtb', 'gravel', 'road', 'urban']
        },
        {
          id: 'geo-2',
          text: '已以 170/175 mm 曲柄 + 騎乘鞋模型驗證「鞋尖干涉 (Toe Overlap)」，符合 ISO 4210 規定（特別是小尺寸 Road / Gravel 與裝土除的 E-Trekking）。',
          categories: ['road', 'gravel', 'etrekking', 'urban']
        },
        {
          id: 'geo-3',
          text: '全避震車已檢核 25%–30% Sag 動態幾何（HTA / STA / BB Height）與 100% 壓縮到底時的輪胎–立管 / 輪胎–座墊干涉。',
          categories: ['emtb', 'mtb']
        },
        {
          id: 'geo-4',
          text: '已驗證各尺寸立管最大直段插入深度 (Max Seatpost Insertion)，確認可容納目標行程之升降座管 (Dropper Post)。',
          categories: ['emtb', 'mtb', 'gravel']
        }
      ]
    },
    {
      id: 'chk-drive',
      title: '2. 傳動系統、鏈線與皮帶檢核 (Drivetrain & Clearance)',
      items: [
        {
          id: 'drv-1',
          text: '已確認「後變速器 + 飛輪 + 鏈條 + 大盤 + 花鼓棘輪座 (HG / Micro Spline / XD / XDR)」五項完全同屬相容生態（嚴防 CUES 混 HG、T-Type 混舊 Eagle）。',
          categories: ['emtb', 'etrekking', 'mtb', 'gravel', 'road', 'urban']
        },
        {
          id: 'drv-2',
          text: '車架後勾爪已優先採用 SRAM UDH 規範（確認壁厚 12.5±0.2 mm、M12×P1.0 牙距與防轉面公差）。',
          categories: ['emtb', 'mtb', 'gravel']
        },
        {
          id: 'drv-3',
          text: '已確認最大齒盤外徑 (Max Chainring Clearance) 與目標 Chainline（如 E-MTB 55 mm / Gravel 47.5 mm）對後下叉的靜態間隙 ≥ 4 mm。',
          categories: ['emtb', 'mtb', 'gravel', 'road', 'etrekking']
        },
        {
          id: 'drv-4',
          text: '【皮帶車專用】已設計後三角開口 (Frame Split) 或高架後下叉、驗證 Beltline 對齊誤差 ≤ ±0.5 mm、規劃張力調整行程 (±12 mm) 並以 Gates 11 mm 節距反算 RC 長度。',
          categories: ['etrekking', 'urban', 'emtb']
        },
        {
          id: 'drv-5',
          text: '【皮帶/內變車專用】高扭力中置馬達已確認 IGH 扭力上限（如選 Nexus Inter-5E / Enviolo HD / Rohloff / Pinion）並評估加裝防跳齒導輪 (Snubber)。',
          categories: ['etrekking', 'urban']
        }
      ]
    },
    {
      id: 'chk-ebike',
      title: '3. E-Bike 電機與電池整合檢核 (E-Bike Integration)',
      items: [
        {
          id: 'eb-1',
          text: '馬達安裝座鎖點（Bosch Gen5 2-Bolt / Avinox / Shimano 6-Bolt / Pinion Bridge）之同軸度、平面度與鎖固扭力規格皆已與馬達廠最新 3D STEP 核對無誤。',
          categories: ['emtb', 'etrekking', 'urban']
        },
        {
          id: 'eb-2',
          text: '電池拆裝路徑（下抽 / 側開 / 上取）已做 3D 動態抽出包絡線檢核，不與前叉肩蓋、土除或水壺架干涉，且鎖具鑰匙孔易於操作。',
          categories: ['emtb', 'etrekking', 'urban']
        },
        {
          id: 'eb-3',
          text: '上管螢幕/控制器開孔（如 Avinox 2" OLED / Bosch System Controller）已完成碳纖/鋁管補強設計與防水墊片壓合驗證。',
          categories: ['emtb', 'etrekking']
        },
        {
          id: 'eb-4',
          text: '已規劃主電線、充電座 (防水 IP56+)、速度感測器（Rim Magnet 或碟盤磁鐵）與 Di2/燈組線束的過孔直徑、防磨橡膠塞與固定扣。',
          categories: ['emtb', 'etrekking', 'urban']
        },
        {
          id: 'eb-5',
          text: '已確認低跨點 (Step-Through) 或大開口下管車架通過 EN 15194 / ISO 4210 疲勞與高總重 (System Weight 130–150 kg) 測試標準。',
          categories: ['etrekking', 'urban']
        }
      ]
    },
    {
      id: 'chk-std',
      title: '4. 標準介面、煞車與配件檢核 (Standards, Brakes & Accessories)',
      items: [
        {
          id: 'std-1',
          text: '已核對頭碗 SHIS 編碼、全內走線 (ICR) 穿線空間、以及前叉肩蓋轉向時不撞擊下管（或配置轉向限位頭碗 BlockLock）。',
          categories: ['emtb', 'etrekking', 'mtb', 'gravel', 'road', 'urban']
        },
        {
          id: 'std-2',
          text: '已確認碟煞座原生尺寸（FM 140/160 或 PM 160/180/200）、後三角容納最大碟盤外徑（E-MTB 建議支援至 203/220 mm）與油管彎折半徑。',
          categories: ['emtb', 'etrekking', 'mtb', 'gravel', 'road', 'urban']
        },
        {
          id: 'std-3',
          text: '已確認前後輪胎於最大標稱寬度（加寬框膨脹 +2–4 mm）時，左右與頂端保留 ≥ 6 mm 間隙（土除車保留 ≥ 10 mm）。',
          categories: ['emtb', 'etrekking', 'mtb', 'gravel', 'road', 'urban']
        },
        {
          id: 'std-4',
          text: '已規劃水壺架孔位（確認全避震車裝 600–750 ml 水壺或增程電池不撞後避震氣瓶）、停車柱鎖點 (KSA 18/40 mm) 與貨架/土除鎖孔。',
          categories: ['emtb', 'etrekking', 'gravel', 'urban']
        }
      ]
    }
  ]
};
