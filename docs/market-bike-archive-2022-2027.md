# 市售車款 2022–2027 擴充稽核

核對日：2026-12-10。此表統計已收錄且有證據的配置，**不是全球全產品總表**。零筆表示本次沒有收錄，不能解讀成品牌沒有發售。

## 範圍

- 場景：E-MTB、MTB、Urban E-Bike、Road。純色彩與單純尺碼差異合併；不同傳動、電池、車架或輪組配置分列。
- 優先使用原廠年式表、商城、規格書與技術手冊；獨立歷年檔案用於補足原廠下架頁。只標示上市時間的車在網頁上明標「上市」，不把上市年當成原廠 MY。
- 來源地與幣別保留原樣。歷史零售價不當作新車當期售價、二手價不冒充 MSRP。未查得的幾何、重量、定價或評級留空。
- 部分配置只核對到年式與配備名稱，沒有可比數字；有明確同款資料後再補，不用相近款估算。
- 缺照片不拿同車架但不同規格的側照代替。官網照片依可用性核對；網頁原圖失效時可查看報告來源。
- 安全資訊：Norco MY2027 Fluid 有 [原廠召回](https://www.norco.com/now/notice/2027-fluid-safety-recall/)，這批未當作一般可買新車補錄；已持有或購買二手請先查 [Norco 召回頁](https://www.norco.com/support/safety-recalls/)。

## 逐年覆蓋（含既有資料）

| 品牌 | 2022 | 2023 | 2024 | 2025 | 2026 | 2027 | 合計 |
|---|---:|---:|---:|---:|---:|---:|---:|
| Amflow | 0 | 0 | 0 | 2 | 5 | 2 | 9 |
| Aventon | 5 | 4 | 0 | 4 | 11 | 0 | 24 |
| BH | 4 | 5 | 4 | 7 | 5 | 14 | 39 |
| Canyon | 8 | 7 | 10 | 3 | 8 | 4 | 40 |
| Cannondale | 6 | 6 | 3 | 4 | 12 | 2 | 33 |
| Cube | 41 | 51 | 59 | 25 | 21 | 17 | 214 |
| Norco | 4 | 2 | 27 | 2 | 0 | 3 | 38 |
| Orbea | 0 | 0 | 0 | 4 | 1 | 3 | 8 |
| Santa Cruz | 13 | 3 | 6 | 29 | 27 | 28 | 106 |
| Scott | 15 | 37 | 24 | 23 | 4 | 1 | 104 |
| Specialized | 23 | 14 | 34 | 61 | 29 | 4 | 165 |
| Unno | 1 | 3 | 0 | 4 | 5 | 0 | 13 |
| Trek | 5 | 2 | 2 | 4 | 3 | 10 | 26 |
| Yeti | 4 | 2 | 59 | 2 | 1 | 11 | 79 |

既有 **51** 筆，新增 **847** 筆，合計 **898** 筆。新增中 **47** 筆是上市年。

| 車種 | 既有 | 新增 | 合計 |
|---|---:|---:|---:|
| E-MTB | 23 | 257 | 280 |
| MTB | 10 | 342 | 352 |
| Urban E-Bike | 9 | 98 | 107 |
| Road | 9 | 150 | 159 |

## 新增資料欄位完整度

- 已有區域價格（含來源原幣）：282 筆。
- 已有整車重量：142 筆。
- 已有至少一尺碼幾何表：72 筆。
- 已有配置對應圖片來源：291 筆。
- 已有核定數值評級：0 筆。空白代表須依同一評分口徑再核定。

優先缺口：Orbea／Unno 的 2022–2024 歷史零售配置、Norco 2022–2023 其餘配置；Aventon 的未定 MY 2027；Cannondale 舊年式及年式不明的同名配置。不能從這一批推論未收錄的年式或區域版不存在。

## 更新接點

保留 `data/market-bikes.js` 的原資料。新增車仍採相同核心欄位，放 `data/market-bikes-archive.js` 從原陣列附加，維持本機離線開啟、年式篩選和比較方式（新照片來源可能需網路）。GDrive 壓縮包內沿用「年式 品牌 型號」資料夾，每台 .md 檔，取得了同款的側照則另附 JPG。

## 第二批：Norco MY2024

- 原廠 [2024 歷史檔案](https://www.norco.com/bike-archives/2024/) 與車系規格頁補入 27 台整車配置（不含車架套件）：Sight 10、Optic 6、Fluid VLT 6、Range VLT 3、Sight VLT 1、Shore 1。首批 871 筆原樣保留。
- Fluid VLT C2 140 的 Lyrik、Performance、Rhythm 採不同前叉，分 3 筆；Sight／Optic 的 MX 與 29 吋版幾何不同，取各自的原廠輪徑欄。前／後輪基準的五通下沉不一致時，保留雙值註記，不當單一數值匯入。
- 有官方技術手冊但未核到對應歷史銷售配置的項目留待確認。例如 Orbea [Occam 2024–2025](https://www.orbea.com/en-us/support/manual-list/bike/mtb/occam-sl-carbon/211) 與 [Wild Carbon 2023–2024](https://www.orbea.com/en-gr/support/manual-list/bike/mtb/wild-carbon/263) 可確認車架世代，不能代填現行同名配備；未把目前的 UNNO 商品頁套作 2024 年式。
- 加拿大原廠頁面價格標原幣與來源，不當原始上市建議價或美元熱力圖資料。

## 第三批：Aventon 資料品質修正

- 原先 898 筆中有 335 筆同時缺少照片與基本零件配置；年式／相容性證據不等於已取得整車規格。未把空缺編成假規格或用別代同名照片取代。
- 保留 898 個車型 ID 並原位更新其中 21 筆 Aventon 的原廠配置資料，其中 12 筆有原廠商品規格表，10 筆取到原廠幾何表，15 筆有已核對的車照。2022–2023 部分僅可取到上市公告，屬部分資料；沒有可辨識配置的產品照就保留缺照提示。
- 車款列表直接顯示關鍵規格，並可選「只看有規格和車照」。這是篩選，不會刪除未完成的歷史車款。
- 第三批壓縮 WebP 圖片在網站同網域提供；原檔和逐款 Markdown 獨立放 Google Drive。接續優先補 Scott、Cube、Yeti 的舊年式，未核對整車配置前不代填。

## 第四批：Gravel 意向篩選

- 「Brand 品牌」集中原本獨立的一排品牌，提供多選與結果筆數。新增價格、身高與幾何、電輔／馬達、輪組與材質四組篩選；手機用底部面板，先選後套用。每組可清除，不刪資料。
- 價格滑桿與分布只取原始 USD 報價，外幣不換算。身高、Stack、Reach 需同一原廠尺碼同時符合；沒有原廠對應值時不列入此條件結果。
- 依指定 14 品牌範圍，Giant／Liv 試作 8 筆已移出公開比較；舊備份留在 Drive。公開 Gravel 改用 CUBE 兩筆 MY2026 精確料號配置。
- 市售模型總數以後續批次累計為準；原有 898 筆資料保留。

## 第五批：限制在指定品牌並補齊 CUBE 規格

- 公開比較限 Amflow、Aventon、BH、Canyon、Cannondale、Cube、Norco、Orbea、Santa Cruz、Scott、Specialized、Unno、Trek、Yeti。Gravel 新增 CUBE MY2026 Nuroad C:62 Pro（130200）與 Race（130400），全站 900 筆。
- 同步用 CUBE MY2026 原廠料號補齊既有 5 筆：Litening AIR C:68X Pro（128100）、Editor Hybrid Pro／SLX／SLT（123100／123200／123300 Classic）、Stereo Hybrid ONE44 HPC Race（102350）。維持原 ID；不以 Mid／FE 代填。
- 上述 7 筆具原廠照片與同號零件、幾何表。CUBE Gravel 兩車原配 45 mm、標示最大 50 mm，不混用。未核實的區域價格與身高建議不推測。

## 第六批：Gravel 車款

- 900 筆既有目錄缺少 Trek、Specialized、Canyon 的 Gravel 車，並非畫面把資料藏起來。加上 8 台整車（Trek 3、Specialized 2、Canyon 3）；含既有 CUBE，Gravel 10 台、全站 908 台。各車原廠照片、規格與各尺碼幾何已對應；不同配置與年式分開，不混用促銷價、在售價及封存價格。
- 依型號頁、年式來源與原廠照片核對後寫入 `data/market-bikes-gravel.js`。尚未宣稱補齊 2022–2027。未公布的權威價格、尺寸或規格不代填。
- 01–09 各有 `modules/<slug>/` 直連。首頁不載入模組資料或車款庫；維護側欄後執行 `node scripts/build-module-pages.cjs`，並提交更新的 HTML。

## 第七批：Specialized Gravel MY2022–2024

- 原廠美規歷史商品頁共核實 6 台：2022 Crux Comp（199962）、Diverge Sport Carbon（199964）、Diverge Comp Carbon（199965）；2023 Diverge STR Expert（200578）；2024 Diverge STR Comp（200579）、Crux Comp（221364）。同名 Crux Comp 的 SRAM 與 Shimano 配備確為不同年式及料號。
- 全站 914 筆，其中 Gravel 16 筆。各台均有原廠整車側照、配置及尺碼幾何；歷史美國報價不是當期售價。2022 Diverge Comp E5（199975）的尺碼表欄數不一致（含軸距），本批不收錄，避免對錯欄。

## 第八批：Trek Checkpoint Gravel MY2023–2024

- 新增 MY2023 ALR 5 Driftless（5268087）、MY2024 ALR 5 AXS（5307804）、MY2024 SL 5 Gen 2（5298078）。原廠側照逐款精確對應料號，六尺碼幾何與零件配置從各料號的 Trek 官方資料核對。全站累計 917 筆，Gravel 19 筆。
- 三車尺碼 56 的 Stack／Reach／軸距同為 592／407／1048 mm，車架材質或傳動不同，不合併。同名 SL 5 Gen 2 的早期 GRX 2×11 配置不套用；Driftless 用 MY23 原廠資料確認年份，不從舊圖檔名推定 MY2022。未確認原廠售價／最大胎寬留空。
- 回歸測試按 Gravel 全類別檢查實際 WebP、基本配備與幾何；只在 CUBE 130200／130400 檢查對應胎寬及尺碼案例。

### Canyon 2022–2027 增補｜2026-12-11 第一批：Grizl AL R124
- 增補前：Canyon 43 筆，按年度 2022–27 為 8／7／10／3／10／5；30 筆無照片、36 筆無幾何，不能以名稱筆數當成驗收完成。
- 缺口優先：既有 Canyon 公路只兩筆（Aeroad、Endurace AllRoad），2022/23 無 Gravel、無傳統 MTB，2024 僅 Lux Trail／Neuron:ONfly。續按 Aeroad、Ultimate、Endurace；Grail、Grizl；Exceed、Lux、Neuron、Spectral；Spectral:ON、Neuron:ON、Torque:ON；Commuter／Precede／Pathlite／Roadlite／Citylite 各世代及地區配置查證，不跨年複用規格。再對 99spokes 與原廠資料逐款補漏。
- 2027 R124 Grizl 5（4443）、Grizl 6（4444）、Grizl 7 ESC（4445）是[原廠發表的三個配置](https://media-centre.canyon.com/en-INT/265595-canyon-presents-all-new-radically-refined-grizl-al/)。年式來自相同 SKU 的原廠 2027 圖片資產名稱；上市年為 2026。每筆含德國站價格（不轉 USD）、M 車重、正確鏈條與配備、七尺碼幾何、約 60 KB 本站 WebP。Grizl 6 德國站 12/11 €1,399 和原廠上市公告 €1,799 分開，無台灣價換算。每款 Drive 留未轉檔原廠 PSD、JPG 預覽、MD。
- 公開資料預期全站 920 筆、Canyon 46 筆、Gravel 22 筆。Canyon 這批只完成 R124 一個世代，其他年份與配置仍待查。

### Canyon 2022–2027 增補｜2026-12-11 第二批：MTB Lux World Cup M195
- 增補前 Canyon MTB 只有 6 筆，全部是 MY2024 Lux Trail；和 E-MTB 分開統計，數量不同。
- 新增 [原廠首發的五個配置](https://media-centre.canyon.com/en-INT/264438-no-limits-on-the-limit-canyon-launches-new-lux-world-cup-cfr/)：2027 Lux World Cup CF 9（4406）、CFR XT Di2（4407）、CFR X0 AXS（4408）、CFR XTR Di2（4409）、CFR XX SL AXS（4410）。以原廠同 SKU 的圖片資產核對 2027 年式；上市於 2026 年。五款各有獨立的配備、原廠圖、五尺碼幾何、M 車重與德國站價格；WebP 每張低於 80 KB，Drive 存原始 PSD＋JPG 預覽＋MD。
- 尺碼 M 的 Stack／Reach／軸距為 597／455／1185 mm；L 車款官方有 609 mm（CF 9）與 607 mm（四款 CFR）之差，保留原始值，不以共用幾何覆蓋。Shimano Di2／SRAM AXS 電池不是電輔馬達。
- 現為全站 925 筆、Canyon 51 筆（MTB 11、E-MTB 21）。後發的 CFR Ltd Flight Attendant 為另一配置；舊年式與新版 Lux Trail、Exceed、Grand Canyon、Neuron、Spectral、Stoic、Strive、Torque、Sender 尚待逐款核對。優先確認 E-MTB 改款的原始馬達與電池，禁止從同名舊款抄規格。

### Canyon 2022–2027 增補｜第三批：Grand Canyon、Lux Trail、Spectral:ON
- 新增 2025 Grand Canyon AL 5／6／7／8（4158–4161），成人硬尾系列。採用 [原廠發表價與同一 SKU 官方照片](https://media-centre.canyon.com/en-INT/247500-find-your-freedom-with-canyon-s-new-grand-canyon-mtb/)，產品頁五尺碼；XS 27.5 吋，S–XL 29 吋。同名不同 SKU 4393 不是這一批的 AL 8。
- 新增 2027 [Lux Trail CF 6／7／8／9](https://media-centre.canyon.com/en-INT/267961-canyon-unveils-redesigned-lux-trail-built-to-play-the-trail/)（4402–4405，M194）。保留原有 2024 款，不混用其規格；四款獨立原廠照、五尺碼幾何，前後行程 140／125 mm。
- 原位補齊 2027 [Spectral:ON CF 8 AXS、CF 9 AXS、CF LTD](https://media-centre.canyon.com/en-INT/276251-canyon-boosts-e-mtb-line-up-with-avinox-powered-spectral-on-cf-8/)（4387–4389，M204）：加入各配置的照片和四尺碼幾何及德國頁價格，配備依各自的資料表；不沿用前一代電池與馬達。2027 年式均依同 SKU 影像標記而非文章日期。
- 全站 933 筆；Canyon 59 筆（非電輔 MTB 19、E-MTB 21、Gravel 6、公路 2、都會電輔 11）。追加 11 張公網 WebP 共約 0.73 MB；Drive 按年式、品牌、車款保存原廠檔與可讀預覽／規格 MD。未寫入沒有來源的分數、價格換算或尺碼。
- 後續優先補 Canyon Exceed、Neuron、非電輔 Spectral、Sender 與其餘缺口。首發配置完成不代表整個系列的所有年份與地區配置完成。

### Canyon 2022–2027 增補｜第四批：Neuron 與 Exceed
- 加入 [2025 Neuron 原廠六款配置](https://media-centre.canyon.com/en-INT/240831-adventure-updated-canyon-refreshes-the-neuron-its-ultimate-mtb-all-rounder/)（4003/4004/4005/4006/4007/4009）。獨立核對六張同料號原廠 PNG、六張尺碼與配備表。XS 與 S 皆為 27.5 吋，M–XL 為 29 吋。採原廠發表價，非現行售價；CF 9 找不到可信的 M 車重，保留空欄。
- 加入 [2027 Exceed CFR 4401 與 CFR Gravel 4583](https://media-centre.canyon.com/en-INT/267627-beyond-the-tape-canyon-expands-exceed-family-into-a-comprehensive-racing-lineup-that-covers-all-distances/)。兩款原廠產品照片標為 2027；新聞稿發表於 2026 年。同平台分開記錄：平把 MTB、100 mm 前叉、M 軸距 1156 mm；彎把 Gravel、60 mm 前叉、M 軸距 1126 mm。兩款皆使用量產 SKU 產品照，不採新聞稿的 Gravel 原型車照片。
- 全站 941 筆，Canyon 67 筆（非電輔 MTB 26、E-MTB 21、Gravel 7、公路 2、都會電輔 11），全站 Gravel 23 筆。99spokes 搜尋未提供足以驗證的逐款結果，新增資料以原廠核對。
- 下一批包含非電輔 Spectral 各輪徑與 Sender；同料號的 Mullet 與 29er 不能共用幾何，重量只標在原廠明示的輪徑、尺碼。

### Canyon 2022–2027 增補｜第五批：Spectral M179 與輪徑疊圖
- [2024 Spectral CF 技術手冊第 17 頁](https://d21buns5ku92am.cloudfront.net/69671/documents/54056-1708603055-240222_Canyon_Presskit_Spectral_CF_EN-e02d51.pdf) 的 CF 7、CF 8 CLLCTV、CF 9、CF LTD 擴為 8 筆輪徑配置。每筆各自採同 SKU、同輪徑的官方產品照和尺碼表，並保留共同料號；CF 9 的原廠新聞與技術手冊對變速器說法不同，兩者列註。
- Mullet M：後下叉／軸距 429／1243 mm，XS–XL；29er M：437／1251 mm，S–XL。發表車重只列於 M 29er，不套給 Mullet。採原廠發表價格，非當前售價。全站 949 筆；Canyon 75 筆，其中非電輔 MTB 有 34 筆車款／輪徑配置。
- 幾何疊圖前後輪分開處理，單一 27.5 不當成混輪。輪胎外徑是示意，不當成量測值；未公布五通高度不畫精確紅線，已公布的一律照官方值。選擇五通或地面對齊後，點選尺寸列不再偷偷改對齊。原始尺寸表不作改寫。
- 375×667 與 1440×900 Chromium：檢查 27.5 小尺碼雙輪、Exceed 跨分類比較、Turbo Levo SL 2 S1 的五通高度 343 mm、以及 Spectral 雙輪徑的尺寸／輪廓和比較。

### Canyon 2022–2027 增補｜第六批：Sender 與身高篩選
- 新增四款官方 Sender CFR：MY2025 Underdog 3651、Team 3655；MY2027 CLLCTV 4447、Underdog 4448。用官方圖片檔名及同料號配備表分開判定年式與版本。同名 Underdog 分別為 Fox 40 Performance / DHX2 Performance 與 RockShox Boxxer Select / Vivid Coil，不能互換。
- 各 SKU 原廠 S–XL 幾何與 M 車重獨立查核；M 軸距皆 1273 mm，原廠表頭角 63°，未合成 62.7° 低設定表。價格保留官方市場與幣別：紐西蘭、德國、美國、英國，不互相換算。網頁採個別 WebP，Drive 保存各自原廠 PSD 與 MD。
- 按確切 SKU 與輪徑配置確認 38 筆既有 Canyon 配置的 72 個單邊尺碼區間。≤／≥ 以空端表示，仍須讓身高、Stack、Reach 由同一尺碼同時符合。Spectral Mullet 有 XS，29er 沒有，不把官網共用圖欄當成 29er 生產尺碼。這批不更改原有幾何。
- 全站 953 筆，Canyon 79 筆，其中非電輔 MTB 38 筆。Canyon 歷史系列與其他品牌仍有缺口；這是已查核新增量，不是全目錄完成宣告。

### Canyon 2022–2027 增補｜第七批：2027 Torque AL
- 新增 [Torque AL 四款](https://media-centre.canyon.com/en-INT/264505-canyon-unveils-all-new-torque-al-long-travel-bruiser/)：7（4321）、DH（4322）、8（4323）、9（4324）。使用各自英國原廠配備與價格、M 車重、同料號幾何和 MY2027 原廠產品圖。
- DH 是 S–XL、190 mm 雙肩前叉與 20×110 mm 前軸；7／8／9 為 180 mm 單肩前叉，XS 前後 27.5 吋、後行程 170 mm；其餘 29／27.5 吋、後行程 180 mm。四款的 M 軸距表列 1254 mm，未把車架共用尺寸拿來替換配備。AL 8 的原廠安裝尺寸只有 250×70 的標示，不從 7／9 補寫。
- 全站 957 筆，Canyon 83 筆（非電輔 MTB 42、E-MTB 21、Gravel 7、Road 2、都會電輔 11）。舊年式仍待逐款驗證；後續優先補 Strive:ON／Strive、Stoic 和其他山地系列，再進行公路確切料號批次。

### Canyon 2022–2027 增補｜第八批：2027 Strive:ON 與齒比
- [Strive:ON M188](https://media-centre.canyon.com/en-INT/264504-canyon-launches-new-more-powerful-strive-on/) 三款：CFR 4293、CF 9 4294、CF 8 4295。原廠同料號產品照、配備、德國牌價、M 車重和 S–XL 尺碼；混輪 29／27.5、前後行程 170／160 mm、Bosch PowerTube 750 Wh。CF 8／9 的查核日原廠促銷價與牌價分開。
- CFR 是 CX-R，[Bosch 公告](https://www.bosch-ebike.com/en/news/newfeatures-2026-05) 標準供應 100 Nm，非整車量測；CF 8／9 原廠標示 CX 85 Nm。最高 120 Nm 是相容條件內的可選升級。CFR 零件表重複的 SRAM 電池欄未採；CF 9 後輪軸欄與同車車架規格矛盾，未採用可疑的 15×110 mm 後軸。
- 比較頁用所選尺碼的原配後輪算 90 rpm 速域，後輪周長未核實則只列齒比；齒數不足則不顯示估算。沒有從車種類或可選輪組推測裝車輪徑。以 Exceed CFR Gravel、Amflow PL Carbon Pro 與 Neuron 5 的實際頁面比較驗證。圖中標稱輪徑速度不是量測極速、助力上限或道路建議。
- 全站 960 筆，Canyon 86 筆（非電輔 MTB 42、E-MTB 24）。2023 Strive:ON 歷史配置與其餘山地車仍待驗收。

### 單車詳情與比較分流
- 點卡片開啟獨立車款網址（?bike=車款 ID），全站搜尋舊連結 ?focus=ID 會進到同一頁；不會增加或更換比較清單。照片、售價、整車重量、概要、配備、可切換尺碼的原廠幾何與來源分開顯示。
- 「加入比較」只更新清單，最多三台且不覆蓋既有項目。以比較按鈕才進多車比較。返回清單保留類別、年式、搜尋、進階篩選、分頁及原捲動位置；外層車款卡片尺寸不改。
- 表格依該料號已有的核實欄位顯示，未取得原廠配備、幾何或照片時明示，不以其他車款代填。

### 單車詳情版型第二版
- 參考 [99 Spokes 的 Spectral CF 7 單車頁](https://99spokes.com/en/bikes/canyon/2024/spectral-cf-7)：上方固定段落列、桌面左大圖／右車名價格和摘要、下方依序為可用的齒比、尺碼、幾何、配備；手機改為上下排列。維持自有品牌與原廠資料，不引用廣告、評論或即時比價。
- 各尺碼幾何同列可橫向捲動，首欄固定；點尺碼欄更新示意圖與齒比，點尺寸名稱高亮示意圖。尺寸缺值不推估，不支援繪圖的車款仍可查已知原廠尺寸。

### 單車洞察與同類車
- 單車頁補齊騎乘感受、配置等級熱力圖和同年式同車種入口，不會改動比較清單。騎姿用所選尺碼的實際 Stack／Reach，與相同車種、相同尺碼標示（不等於相同適用身高）比較；操控與地形列頭管角、軸距、原配輪徑和已公布的避震行程。不把幾何推估當成實騎舒適度，也不估缺值。
- 熱力圖以同車種、同幣別的原幣售價與既有等級為兩軸，按格位筆數著色。轉換、區間或無法辨認的價格不猜；本車缺已核實評級、價格或同幣別樣本時不畫本車點。不同年式和市場只能參考，不作「性價比」結論。
- 同類車只連站內同年、同種類、已收錄照片的配置，不引入假評論、店家即時價格或使用者試騎筆記。

- 單車洞察已改用比較頁的既有熱力圖與騎乘體感元件：同一個霧狀密度、圓點樣式與雙分布圖，不維護另一套圖表。單車熱圖沿用同幣別取樣；點圓點只查資訊，不自動加入比較。所選尺碼缺必要欄位就不畫該定位。驗收會比對兩頁的 SVG 比例、漸層與本車標記色。
- 騎乘定位的計算也由兩頁共用。以各車所選尺碼為準；已確認的硬尾後行程為 0，不猜為前行程的 70%。Torque AL 7／8／9 按原廠標示分列 XS 後行程 170 mm、S–XL 180 mm；DH 為 180 mm。以 Exceed MTB／Gravel、Torque XS／M、Amflow M 驗證同車同尺碼的圖點相同；背景樣本可不同且明示。熱力圖少於五筆不畫示意斜線。
