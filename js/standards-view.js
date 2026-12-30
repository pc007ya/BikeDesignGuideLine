window.BIKE_GUIDE_VIEWS = window.BIKE_GUIDE_VIEWS || {};

window.BIKE_GUIDE_VIEWS.standards = (function () {
  let activeTabId = 'bb';

  function render(container, activeCat, focusTabId) {
    const data = window.BIKE_GUIDE_DATA.standards;
    if (focusTabId && data.tabs.some(t => t.id === focusTabId)) {
      activeTabId = focusTabId;
    }

    const activeTab = data.tabs.find(t => t.id === activeTabId) || data.tabs[0];

    const tabsHtml = data.tabs.map(t => `
      <button type="button" class="tab-btn ${t.id === activeTab.id ? 'active' : ''}" data-std-tab="${t.id}">
        ${t.title}
      </button>
    `).join('');

    const filteredRows = activeTab.rows.filter(r =>
      activeCat === 'all' || !r.categories || r.categories.includes(activeCat)
    );
    const rowsToShow = filteredRows.length ? filteredRows : activeTab.rows;

    const headCols = activeTab.columns.map(c => `<th>${c}</th>`).join('');
    const bodyRows = rowsToShow.map(r => {
      const catTags = (r.categories || []).map(c => `<span class="badge badge-neutral mono" style="margin-right:3px;">${c.toUpperCase()}</span>`).join('');
      if (activeTab.id === 'bb') {
        return `
          <tr>
            <td><strong>${r.name}</strong><div style="margin-top:4px;">${catTags}</div></td>
            <td>${r.type}</td>
            <td class="mono">${r.width}</td>
            <td class="mono">${r.bore}</td>
            <td class="mono">${r.spindle}</td>
            <td style="color:var(--text-secondary);">${r.notes}</td>
          </tr>
        `;
      }
      return `
        <tr>
          <td><strong>${r.name}</strong><div style="margin-top:4px;">${catTags}</div></td>
          <td>${r.type}</td>
          <td class="mono">${r.width}</td>
          <td>${r.bore}</td>
          <td style="color:var(--text-secondary);">${r.notes}</td>
        </tr>
      `;
    }).join('');

    container.innerHTML = `
      <div class="section-header">
        <div>
          <div class="section-kicker">MODULE 05 · FRAME INTERFACE STANDARDS</div>
          <h2>車架介面標準速查表 (Frame Standards Cheat Sheet)</h2>
          <p class="section-desc">${data.intro}</p>
        </div>
      </div>

      <div class="stack-md">
        <div class="surface surface-pad">
          <div class="tabs-bar">${tabsHtml}</div>

          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;flex-wrap:wrap;">
            <div>
              <h3 class="sub-heading" style="margin:0;">${activeTab.title}</h3>
              <div style="font-size:0.83rem;color:var(--text-secondary);margin-top:2px;">${activeTab.subtitle}</div>
            </div>
            ${activeCat !== 'all' && filteredRows.length === 0
              ? `<span class="badge badge-warn">此分類無專屬項目，已顯示全部標準供參考</span>`
              : `<span class="badge badge-blue mono">共 ${rowsToShow.length} 項標準</span>`}
          </div>

          <div class="table-scroll">
            <table class="spec-table">
              <thead><tr>${headCols}</tr></thead>
              <tbody>${bodyRows}</tbody>
            </table>
          </div>
        </div>

        ${window.BIKE_GUIDE_VIEWS.techDocs ? window.BIKE_GUIDE_VIEWS.techDocs.buildInlineSection('standards', 'SRAM 原廠 Frame Fit 工程藍圖截圖 (UDH / T-Type 間隙 / T47 五通 / Flat Mount 碟煞)') : ''}

        ${window.BIKE_GUIDE_TIRE_CAD ? window.BIKE_GUIDE_TIRE_CAD.buildHTML() : ''}
      </div>
    `;

    if (window.BIKE_GUIDE_VIEWS.techDocs) {
      window.BIKE_GUIDE_VIEWS.techDocs.initLightboxEvents();
      window.BIKE_GUIDE_VIEWS.techDocs.bindDocCards(container);
    }

    if (window.BIKE_GUIDE_TIRE_CAD) {
      window.BIKE_GUIDE_TIRE_CAD.mount(container);
    }

    container.querySelectorAll('[data-std-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTabId = btn.dataset.stdTab;
        render(container, activeCat);
      });
    });
  }

  return { render };
})();
