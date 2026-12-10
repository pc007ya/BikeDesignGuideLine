# BikeDesignGuideLine — 自行車設計工程手冊

純靜態原生 HTML / CSS / JavaScript 打造的自行車 R&D 零件規格與車架設計查詢系統，專為新進工程師快速掌握全車種（**E-MTB / E-Trekking / MTB / Gravel / Road / Urban**）開發規範而建置。

## 功能模組

1. **車架幾何互動圖解 (`data/geometry.js`)**：12 項核心車架幾何參數互動 SVG 標註、量測定義、正負效應與全車種建議區間。
2. **變速器匹配 Map (`data/drivetrain.js`)**：Shimano（HG+ 12s / CUES LINKGLIDE / Road 12s / GRX 12s / Alfine & Nexus IGH）與 SRAM（Eagle Transmission T-Type / Legacy Eagle / Road & Gravel AXS / XPLR 13s）相容鏈、混搭禁忌與棘輪座總表。
3. **E-Bike 電機規格庫 (`data/ebike.js`)**：Bosch CX Gen 5 / SX、DJI Avinox M1、Shimano EP801 / EP6、TQ HPR50、Pinion MGU 並排比較與車架整合設計要點。
4. **皮帶 vs. 鏈條驅動 (`data/drive-systems.js`)**：互動式 Chainline / Beltline 上視剖面圖、皮帶張力機構（-10 mm / +2 mm 行程）、Snubber 1.0–1.5 mm 規範、高扭力電動車起步防打滑 6 大對策、DJI Avinox (105–120 Nm) 55T / 22T vs. 25T / 122T 案例分析、Gates CDX / CDN 車架開口結構與內變速花鼓搭配表。
5. **車架介面標準速查 (`data/standards.js`)**：五通 (BB)、頭碗 SHIS 與全內走線 (ICR)、Flat/Post Mount 碟煞座、貫通軸與 SRAM UDH、座管與輪胎間隙規範。
6. **工程試算小工具 (`js/calculators-view.js`)**：Trail 拖曳距計算機、齒比/展開距/時速試算、Gates 11 mm 節距皮帶中心距 (RC) 與滑動勾爪行程、高扭力 E-Bike 起步皮帶瞬間拉力 ($F = T / R$)、後花鼓輸入扭力與 Avinox 55T 案例一鍵預設，外加鏈條目數估算器。
7. **3D 開模設計檢核清單 (`data/checklist.js`)**：支援依車種篩選、自動記憶勾選進度與直接列印 / 匯出 PDF。
8. **原廠技術文件圖庫 (`data/tech-docs.js` + `assets/docs/`)**：內嵌 21 張擷取自 Shimano（2026–2027 Compatibility Ver 2.9）、SRAM（© 2026 Frame Fit Specifications / AXS Compatibility Map / UDH Manual）與 Gates Carbon Drive 原廠手冊的高清截圖，支援點擊全螢幕縮放檢視 (Zoom Lightbox) 與原檔連結。
9. **參考市售產品 (`data/market-bikes.js` + `js/market-view.js` + `assets/bikes/`)**：仿 99spokes 互動比較介面，經 14 大品牌官方網站交叉稽核收錄 51 款 2025–2027 最新 E-MTB / MTB / Urban E-Bike / Road 車款，具備獨角獸 Add to Compare 飛入右上角動畫、最多 3 台並列對比、Spec Level 等級熱力圖、BB 對齊幾何疊圖與多尺寸規格表。

## 使用方式

- **本機直接開啟**：無需安裝 Node.js 或任何伺服器，直接雙擊 `index.html` 即可於瀏覽器離線使用。
- **GitHub Pages 部署**：於 GitHub Repository 的 `Settings → Pages` 選擇 `main` 分支根目錄即可發佈給全團隊使用。
- **快速搜尋**：按 `Ctrl + K`（Mac 為 `Cmd + K`）可即時搜尋任何規格、型號、官方文件編號或工程名詞（例如：`Avinox`、`UDH`、`C-558`、`C-649`、`CUES`、`55mm`、`T47`、`Gates`、`Snubber`、`Vala`、`Madone`）。

## 如何擴充或更新零件資料

所有工程規格與圖庫索引皆獨立於 `data/` 與 `assets/`，更新年度新規格時無需修改 UI 程式碼：

```text
assets/
├── docs/             # Shimano / SRAM / Gates 官方技術手冊截圖 (21 張)
└── bikes/            # 14 品牌 2025–2026 市售參考車款實拍圖
data/
├── categories.js     # 車種分類定義
├── geometry.js       # 車架幾何定義與各車種區間
├── drivetrain.js     # Shimano / SRAM 相容性資料與棘輪座表
├── ebike.js          # E-Bike 馬達與電池整合規格
├── drive-systems.js  # 皮帶 vs 鏈條與 Chainline 資料
├── standards.js      # BB / 頭碗 / 碟煞 / UDH / 座管標準
├── checklist.js      # 3D Freeze 設計審查檢核項目
├── tech-docs.js      # 原廠技術文件圖庫索引與公差摘要
└── market-bikes.js   # 2025–2026 市售車款規格、等級分數與多尺寸幾何
```
## 市售車款歷史擴充（2022–2027）

各年式、不同實裝配置分開，純配色與尺碼不重複。原始資料仍在 `data/market-bikes.js`；可核對的歷史與新增配置以相同欄位附加在 `data/market-bikes-archive.js`。見 [逐年覆蓋與資料缺口](docs/market-bike-archive-2022-2027.md)。未公布的價格、重量和幾何不以推估補齊，未評級或非美元標價不進等級熱力圖。
