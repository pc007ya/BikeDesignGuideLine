window.BIKE_GUIDE_VIEWS = window.BIKE_GUIDE_VIEWS || {};

window.BIKE_GUIDE_VIEWS.drivetrain = (function () {
  let brandFilter = 'all';
  let typeFilter = 'all';

  function matchesType(g) {
    if (typeFilter === 'all') return true;
    const act = g.actuation.toLowerCase();
    if (typeFilter === 'electronic') return act.includes('di2') || act.includes('axs');
    if (typeFilter === 'mechanical') return act.includes('機械');
    if (typeFilter === 'igh') return g.speeds.includes('內變速');
    return true;
  }

  function render(container, activeCat, focusId) {
    const data = window.BIKE_GUIDE_DATA.drivetrain;

    const filtered = data.groupsets.filter(g => {
      const matchCat = activeCat === 'all' || g.categories.includes(activeCat);
      const matchBrand = brandFilter === 'all' || g.brand === brandFilter;
      return matchCat && matchBrand && matchesType(g);
    });

    const cardsHtml = filtered.length
      ? filtered.map(g => {
          const catBadges = g.categories.map(c => `<span class="badge badge-neutral mono">${c.toUpperCase()}</span>`).join('');
          const warnItems = g.warnings.map(w => `<li>${w}</li>`).join('');
          const isFocus = focusId === g.id ? 'jump-highlight' : '';
          return `
            <article class="dt-card ${isFocus}" id="dt-${g.id}">
              <div class="dt-card-top">
                <div>
                  <div class="dt-brand">${g.brand} · ${g.speeds} · ${g.actuation}</div>
                  <h3 class="dt-title">${g.family}</h3>
                  <div class="dt-series">${g.series}</div>
                </div>
                <span class="badge ${g.brand === 'Shimano' ? 'badge-blue' : 'badge-signal'}">${g.status}</span>
              </div>

              <div style="display:flex;flex-wrap:wrap;gap:5px;">${catBadges}</div>

              <div class="dt-chain-flow">
                <div class="dt-spec-cell">
                  <div class="dt-spec-lbl">棘輪座 (Freehub)</div>
                  <div class="mono" style="font-weight:600;">${g.freehub}</div>
                </div>
                <div class="dt-spec-cell">
                  <div class="dt-spec-lbl">勾爪 / 吊耳 (Hanger)</div>
                  <div>${g.hanger}</div>
                </div>
                <div class="dt-spec-cell">
                  <div class="dt-spec-lbl">鏈線 (Chainline)</div>
                  <div class="mono">${g.chainline}</div>
                </div>
                <div class="dt-spec-cell">
                  <div class="dt-spec-lbl">鏈條 (Chain)</div>
                  <div>${g.chain}</div>
                </div>
                <div class="dt-spec-cell">
                  <div class="dt-spec-lbl">飛輪齒比 (Cassette)</div>
                  <div class="mono">${g.cassette}</div>
                </div>
                <div class="dt-spec-cell">
                  <div class="dt-spec-lbl">變把 / 大盤相容</div>
                  <div>${g.shifterCompat}</div>
                </div>
              </div>

              <div style="font-size:0.81rem;color:var(--text-secondary);">
                <strong>大盤/齒盤提醒：</strong>${g.crankCompat}
              </div>

              <div class="callout warn" style="padding:10px 12px;">
                <div class="callout-title" style="font-size:0.78rem;">相容性紅線與實務地雷 (Warnings)</div>
                <ul class="dt-warnings">${warnItems}</ul>
              </div>
            </article>
          `;
        }).join('')
      : `<div class="surface surface-pad" style="grid-column:1/-1;text-align:center;color:var(--text-muted);">目前篩選條件下無符合的變速系統，請放寬品牌或車種條件。</div>`;

    const freehubRows = data.freehubs.map(f => `
      <tr>
        <td><strong>${f.name}</strong></td>
        <td class="mono">${f.length}</td>
        <td class="mono">${f.minCog}</td>
        <td>${f.compatible}</td>
        <td style="color:var(--text-secondary);">${f.notes}</td>
      </tr>
    `).join('');

    const mulletCards = data.mulletRules.map(m => `
      <div class="callout ${m.status === 'ok' ? 'ok' : 'danger'}">
        <div class="callout-title">
          <span class="badge ${m.status === 'ok' ? 'badge-ok' : 'badge-err'}" style="margin-right:6px;">
            ${m.status === 'ok' ? '官方相容 OK' : '禁止混搭 NG'}
          </span>
          ${m.title}
        </div>
        <div style="font-weight:600;margin-bottom:3px;">${m.summary}</div>
        <div style="color:var(--text-secondary);font-size:0.82rem;">${m.detail}</div>
      </div>
    `).join('');

    container.innerHTML = `
      <div class="section-header">
        <div>
          <div class="section-kicker">MODULE 02 · DRIVETRAIN COMPATIBILITY MAP</div>
          <h2>變速器匹配 Map (Shimano / SRAM Compatibility)</h2>
          <p class="section-desc">${data.intro}</p>
        </div>
      </div>

      <div class="stack-md">
        <div class="filter-bar">
          <div class="seg-group" role="group" aria-label="品牌篩選">
            <button type="button" class="seg-btn ${brandFilter === 'all' ? 'active' : ''}" data-brand="all">全部品牌</button>
            <button type="button" class="seg-btn ${brandFilter === 'Shimano' ? 'active' : ''}" data-brand="Shimano">Shimano</button>
            <button type="button" class="seg-btn ${brandFilter === 'SRAM' ? 'active' : ''}" data-brand="SRAM">SRAM</button>
          </div>
          <div class="seg-group" role="group" aria-label="驅動類型篩選">
            <button type="button" class="seg-btn ${typeFilter === 'all' ? 'active' : ''}" data-dtype="all">全部形式</button>
            <button type="button" class="seg-btn ${typeFilter === 'electronic' ? 'active' : ''}" data-dtype="electronic">電子 / 無線 (Di2 / AXS)</button>
            <button type="button" class="seg-btn ${typeFilter === 'mechanical' ? 'active' : ''}" data-dtype="mechanical">機械拉線 (Mechanical)</button>
            <button type="button" class="seg-btn ${typeFilter === 'igh' ? 'active' : ''}" data-dtype="igh">內變速 (IGH)</button>
          </div>
          <span class="mono" style="font-size:0.78rem;color:var(--text-muted);margin-left:auto;">顯示 ${filtered.length} / ${data.groupsets.length} 組系統</span>
        </div>

        <div class="drivetrain-grid">
          ${cardsHtml}
        </div>

        <div class="surface surface-pad">
          <div class="sub-heading">跨系統混搭與常見地雷判定 (Cross-Compatibility & Mullet Rules)</div>
          <div class="grid-2">${mulletCards}</div>
        </div>

        <div class="surface surface-pad">
          <div class="sub-heading">後花鼓棘輪座規格總表 (Freehub Body Standards)</div>
          <div class="table-scroll">
            <table class="spec-table">
              <thead>
                <tr>
                  <th>棘輪座規格</th>
                  <th>花鍵長度 / 結構</th>
                  <th>最小支援齒</th>
                  <th>相容飛輪生態</th>
                  <th>組裝與墊片備註</th>
                </tr>
              </thead>
              <tbody>${freehubRows}</tbody>
            </table>
          </div>
        </div>

        ${window.BIKE_GUIDE_VIEWS.techDocs ? window.BIKE_GUIDE_VIEWS.techDocs.buildInlineSection('drivetrain', '原廠官方相容性技術圖表 (Shimano 2026 Ver 2.9 & SRAM AXS © 2026)') : ''}
      </div>
    `;

    if (window.BIKE_GUIDE_VIEWS.techDocs) {
      window.BIKE_GUIDE_VIEWS.techDocs.initLightboxEvents();
      window.BIKE_GUIDE_VIEWS.techDocs.bindDocCards(container);
    }

    container.querySelectorAll('[data-brand]').forEach(btn => {
      btn.addEventListener('click', () => {
        brandFilter = btn.dataset.brand;
        render(container, activeCat);
      });
    });

    container.querySelectorAll('[data-dtype]').forEach(btn => {
      btn.addEventListener('click', () => {
        typeFilter = btn.dataset.dtype;
        render(container, activeCat);
      });
    });

    if (focusId) {
      const target = container.querySelector(`#dt-${focusId}`);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  return { render };
})();
