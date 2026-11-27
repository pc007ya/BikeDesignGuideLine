window.BIKE_GUIDE_VIEWS = window.BIKE_GUIDE_VIEWS || {};

window.BIKE_GUIDE_VIEWS.checklist = (function () {
  const STORAGE_KEY = 'bdg_checklist_v1';

  function loadState() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    } catch {
      return {};
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota / privacy restrictions
    }
  }

  function render(container, activeCat) {
    const data = window.BIKE_GUIDE_DATA.checklist;
    const checkedMap = loadState();

    let visibleTotal = 0;
    let visibleDone = 0;

    const groupsHtml = data.groups.map(group => {
      const items = group.items.filter(item =>
        activeCat === 'all' || item.categories.includes(activeCat)
      );
      if (!items.length) return '';

      const itemsHtml = items.map(item => {
        const isDone = !!checkedMap[item.id];
        visibleTotal += 1;
        if (isDone) visibleDone += 1;
        const cats = item.categories.map(c => `<span class="badge badge-neutral mono">${c.toUpperCase()}</span>`).join('');
        return `
          <label class="chk-item ${isDone ? 'done' : ''}">
            <input type="checkbox" data-chk-id="${item.id}" ${isDone ? 'checked' : ''} />
            <div class="chk-text">
              <div>${item.text}</div>
              <div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:5px;">${cats}</div>
            </div>
          </label>
        `;
      }).join('');

      return `
        <section class="surface chk-group">
          <div style="padding:14px 18px;border-bottom:1px solid var(--border-subtle);background:var(--bg-subtle);border-radius:var(--radius-md) var(--radius-md) 0 0;">
            <strong style="font-size:0.94rem;">${group.title}</strong>
          </div>
          <div>${itemsHtml}</div>
        </section>
      `;
    }).join('');

    const pct = visibleTotal ? Math.round((visibleDone / visibleTotal) * 100) : 0;

    container.innerHTML = `
      <div class="section-header">
        <div>
          <div class="section-kicker">MODULE 07 · DESIGN REVIEW CHECKLIST</div>
          <h2>新車架開模前設計檢核清單 (3D Freeze Checklist)</h2>
          <p class="section-desc">${data.intro}</p>
        </div>
        <div class="no-print" style="display:flex;gap:8px;">
          <button type="button" class="btn-secondary" id="chk-reset-btn">清除勾選</button>
          <button type="button" class="btn-primary" id="chk-print-btn">列印 / 匯出 PDF</button>
        </div>
      </div>

      <div class="surface progress-wrap">
        <div>
          <div style="font-size:0.76rem;color:var(--text-muted);font-weight:600;">目前車種檢核完成度</div>
          <div class="mono" style="font-size:1.25rem;font-weight:700;color:var(--status-ok);">${visibleDone} / ${visibleTotal} (${pct}%)</div>
        </div>
        <div class="progress-bar-bg">
          <div class="progress-bar-fill" style="width:${pct}%"></div>
        </div>
      </div>

      ${groupsHtml}
    `;

    container.querySelectorAll('[data-chk-id]').forEach(cb => {
      cb.addEventListener('change', () => {
        const next = loadState();
        next[cb.dataset.chkId] = cb.checked;
        saveState(next);
        render(container, activeCat);
      });
    });

    container.querySelector('#chk-reset-btn').addEventListener('click', () => {
      saveState({});
      render(container, activeCat);
    });

    container.querySelector('#chk-print-btn').addEventListener('click', () => {
      window.print();
    });
  }

  return { render };
})();
