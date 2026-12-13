window.BIKE_GUIDE_VIEWS = window.BIKE_GUIDE_VIEWS || {};

// Module 10: MTB 連桿性能曲線模擬器 (Rear Suspension Linkage Simulator)
// The simulator is a self-contained app (tools/linkage-simulator/index.html, built from src/ via build.sh).
// It is embedded in a same-origin iframe so its global CSS / JS never collide with the handbook shell.
window.BIKE_GUIDE_VIEWS.linkage = (function () {
  const SIM_URL = 'tools/linkage-simulator/index.html';

  const TABS = [
    { name: '連桿模擬', en: 'Maestro Kinematics', desc: 'V9 / V9 (James) / V9-2 (Fedde) pivot 表可編輯，整車與連桿放大動畫、行程游標、sag 參考線與 PPT 原始曲線疊加。' },
    { name: '競品分析：Orbea Wild LT', en: 'Competitor Linkage', desc: 'DJI Avinox M2S 的 Wild LT 與 GGTA_MY27 並排連桿動畫、曲線（推估機構）與規格幾何對照。' },
    { name: '指引式連桿分析', en: 'Guided Wizard', desc: '雙短連桿 / 連桿驅動單樞紐 / Horst (FSR) / 單樞紐，逐步輸入 pivot、避震器與分析條件，可釘選比較並 JSON 匯入匯出。' },
    { name: '逆向分析', en: 'Photo Reverse Engineering', desc: '上傳側視照片，在照片上拖曳標點校正 pivot 後產生動畫、曲線與評價，並可送到指引式分析。' }
  ];

  const METRICS = [
    ['Leverage Ratio', '槓桿比 = d(後輪垂直行程) / d(避震器長度)；搭配 SRAM 計算表檢核 30–95% 行程遞減率。'],
    ['Anti-squat', '上鏈段與後軸瞬心線交點高度 ÷ 重心高；決定踩踏時避震下沉程度。'],
    ['Anti-rise', '後輪接地點經煞車構件瞬心連線高度 ÷ 重心高；決定煞車時後避震伸展或下壓。'],
    ['Chain Growth / Axle Path', '鏈條伸長量與後軸軌跡；影響 pedal kickback 與齒數選擇。']
  ];

  function syncTheme(frame) {
    try {
      const doc = frame.contentDocument;
      if (!doc) return;
      const dark = document.documentElement.getAttribute('data-theme') === 'dark';
      doc.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    } catch (e) { /* cross-origin fallback: leave simulator theme alone */ }
  }

  function render(container) {
    container.innerHTML = `
      <div class="section-header">
        <div>
          <div class="section-kicker">10 · LINKAGE SIMULATOR</div>
          <h1>MTB 連桿性能曲線模擬器 (Rear Suspension Kinematics)</h1>
          <p class="section-desc">以 BB 為原點（x 向前、y 向上，mm）求解後避震連桿，即時繪出 Leverage Ratio、Anti-squat、Anti-rise、Chain Growth 與後輪軌跡，並附工程評價與 SRAM 槓桿比檢核。</p>
        </div>
        <a class="btn-secondary" href="${SIM_URL}" target="_blank" rel="noopener" style="text-decoration:none;">↗ 新分頁全螢幕開啟</a>
      </div>

      <div class="linkage-tab-cards">
        ${TABS.map((t, i) => `
          <div class="linkage-tab-card">
            <div class="module-card-num">TAB ${i + 1} · ${t.en}</div>
            <h3>${t.name}</h3>
            <p>${t.desc}</p>
          </div>
        `).join('')}
      </div>

      <div class="linkage-frame-wrap surface">
        <iframe id="linkage-sim-frame" class="linkage-frame" src="${SIM_URL}" title="MTB 連桿性能曲線模擬器" loading="lazy"></iframe>
      </div>

      <div class="grid-2" style="margin-top:18px;">
        <div class="surface surface-pad">
          <div class="sub-heading">曲線定義 (Kinematic Metrics)</div>
          <ul class="dt-warnings">
            ${METRICS.map(([k, v]) => `<li><strong>${k}</strong>：${v}</li>`).join('')}
          </ul>
        </div>
        <div class="callout warn">
          <div class="callout-title">模型限制 (Limitations)</div>
          <ul class="dt-warnings">
            <li>連桿受力只計後輪垂直荷重靜力平衡，不含鏈條力、煞車力與動態。</li>
            <li>Orbea Wild LT pivot 為依公開數值擬合的推估機構；Horst 與單樞紐範例為示範佈局。</li>
            <li>工程評價判準為一般設計參考範圍，非原廠內部規範。</li>
            <li>逆向分析的 AI 辨識需在 claude.ai 成品頁執行；本站離線版可用手動標點校正。</li>
            <li>6-bar（Specialized Horst 6-bar、Trek ABP）尚未支援。輸入參數存在瀏覽器 localStorage。</li>
          </ul>
        </div>
      </div>
    `;

    const frame = container.querySelector('#linkage-sim-frame');
    frame.addEventListener('load', () => syncTheme(frame));

    // Keep simulator theme in sync with the handbook theme toggle
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn && !themeBtn.dataset.linkageBound) {
      themeBtn.dataset.linkageBound = '1';
      themeBtn.addEventListener('click', () => {
        const f = document.getElementById('linkage-sim-frame');
        if (f) syncTheme(f);
      });
    }
  }

  return { render };
})();
