# MTB 連桿性能曲線模擬器（GGTA_MY27 / Maestro）

依 `inputs/V9_check_Fedde.pptx` 的 Pivot Layout Review 參數建立的後避震連桿模擬網頁，可模擬 Leverage ratio、Anti-squat、Anti-rise、Chain growth、Rear wheel path，並做工程評價與 SRAM 槓桿比檢核。

線上版（claude.ai 成品頁）：https://claude.ai/artifact/B4LMzNVFLy4hpX8zmtDMhX
離線版：直接用瀏覽器開啟 `dist/MTB 連桿性能曲線模擬器.html`（單一檔案，不需安裝）。離線版除了「AI 辨識」之外的功能都可使用；AI 辨識需要在 claude.ai 成品頁上執行（呼叫 Claude，需檢視者同意，用量計入檢視者帳號）。輸入的參數存在瀏覽器 localStorage。

## 四個分頁
| 分頁 | 功能 |
|---|---|
| 連桿模擬 | V9 / V9 (James) / V9-2 (Fedde) 的 pivot 表可編輯；整車（GGMY27 M 號幾何，S–XL、flip-chip Low/Mid/High）與連桿放大動畫；行程游標、sag 參考線、前後齒數、連桿受力方向；PPT 原始曲線疊加；工程評價＋SRAM 檢核 |
| 競品分析：Orbea Wild LT | DJI Avinox M2S 的 Wild LT 與 GGTA_MY27 並排連桿動畫與曲線（推估機構）、規格幾何對照 |
| 指引式連桿分析 | 選系統類別（雙短連桿、連桿驅動單樞紐、Horst/FSR、單樞紐）→ 後輪與行程 → pivot → 避震器 → 分析條件 → 結果；可釘選比較、JSON 匯入匯出 |
| 逆向分析 | 上傳照片／網址／型號，AI 判斷系統與 pivot，照片上拖曳校正後產生動畫、曲線與評價；可送到指引式分析 |

## 專案結構
```
dist/        組好的單一 HTML（發佈版）
src/         原始碼：head.html、body.html（全部分頁 markup）與 JS
  kin.js       Maestro 機構求解（連桿模擬分頁，PPT 7 參數）
  wkin.js      通用四連桿求解器（四種系統類別）
  eval.js      工程評價 + SRAM 檢核（含包絡圖）
  app.js       連桿模擬分頁
  cmp_app.js   競品分析分頁 + 分頁路由
  wizard.js    指引式連桿分析
  reverse.js   逆向分析（照片校正、AI 辨識）
build.sh     src → dist 組建腳本
analysis/
  fitting/       Python 擬合腳本（後軸／避震器／重心擬合、Orbea pivot 擬合）與擬合結果 .npy
  tests_node/    Node 驗證腳本（曲線比對、評價、範例佈局）
  tests_browser/ Playwright 畫面檢查腳本（路徑寫死為 /home/claude/work，使用前請改）
data/reference_data.json  PPT 讀值、擬合假設、GGGGMY27 幾何、Orbea 數據、SRAM 判準與來源
inputs/      原始附件（PPT、SRAM 計算表）
docs/screenshots/  各分頁截圖
```
修改後執行 `bash build.sh` 重新產生 `index.html`（BikeDesignGuideLine 模組 10 以 iframe 內嵌此檔）。

## 模型與假設
- 座標原點 = BB，x 向前、y 向上，mm；所有點取 top-out 位置；車架固定、後輪垂直行程為橫軸。
- Leverage ratio = d(後輪垂直行程)/d(避震器長度)。Anti-squat：上鏈段與「後軸–瞬心線」交點，自後輪接地點連到前輪接地點垂線的高度 ÷ 重心高。Anti-rise：後輪接地點經煞車所在構件瞬心的連線高度 ÷ 重心高。
- PPT 未提供的值以 V9 (James) 三條曲線擬合：後軸 (−455.3, 13.5)、避震器 186.5×55.3（量產 185×55）、重心高 1148 mm（後輪 27.5″、軸距 1237）。
- James 吻合：LR 最大誤差 0.014、AS 2.9%、AR 2.3%。Fedde 不吻合（趨勢相反），需各版本的後軸、避震器眼距與下眼座標才能對齊。
- Orbea Wild LT 的 pivot 為依公開數值擬合的推估機構；Horst 與單樞紐範例為示範用虛構佈局。
- 工程評價判準為一般設計參考範圍，非 GG 內部規範；SRAM 檢核依附件計算表（30–95% 下限文字 0%、圖表 −3%：0 ～ −3% 標「注意」）。

## 限制
- 連桿受力只計後輪垂直荷重的靜力平衡，不含鏈條力、煞車力與動態。
- 逆向分析受照片透視、標點精度與規格假設影響；網址只用文字辨識型號。
- 6-bar（如 Specialized Horst 6-bar、Trek ABP）尚未支援。

建立日期：2026-12-11
