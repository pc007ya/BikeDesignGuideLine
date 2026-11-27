window.BIKE_GUIDE_VIEWS = window.BIKE_GUIDE_VIEWS || {};

window.BIKE_GUIDE_VIEWS.ebike = (function () {
  // Default compare trio: Bosch CX Gen 5, DJI Avinox M1, Shimano EP801
  let compareIds = ['bosch-cx-gen5', 'dji-avinox-m1', 'shimano-ep801'];

  function render(container, activeCat, focusId) {
    const data = window.BIKE_GUIDE_DATA.ebike;

    const visibleSystems = data.systems.filter(s =>
      activeCat === 'all' || s.categories.includes(activeCat)
    );

    const cardsHtml = visibleSystems.length
      ? visibleSystems.map(s => {
          const isSel = compareIds.includes(s.id);
          const isFocus = focusId === s.id ? 'jump-highlight' : '';
          const checkItems = s.frameChecklist.map(c => `<li>${c}</li>`).join('');
          const cats = s.categories.map(c => `<span class="badge badge-neutral mono">${c.toUpperCase()}</span>`).join('');
          return `
            <article class="ebike-card ${isSel ? 'selected' : ''} ${isFocus}" id="eb-${s.id}">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                <div>
                  <div class="dt-brand">${s.brand} · ${s.tier}</div>
                  <h3 class="dt-title" style="font-size:1rem;">${s.model}</h3>
                </div>
                <button type="button" class="icon-btn" data-toggle-compare="${s.id}" style="${isSel ? 'background:var(--accent-primary);color:#fff;border-color:var(--accent-primary);' : ''}">
                  ${isSel ? '✓ 已選比較' : '+ 加入比較'}
                </button>
              </div>

              <div style="font-size:0.8rem;color:var(--accent-signal);font-weight:600;">${s.highlight}</div>
              <div style="display:flex;flex-wrap:wrap;gap:5px;">${cats}</div>

              <div class="ebike-stat-row">
                <div class="ebike-stat">
                  <div class="ebike-stat-val">${s.weight.split(' ')[0]} kg</div>
                  <div class="ebike-stat-lbl">馬達重量</div>
                </div>
                <div class="ebike-stat">
                  <div class="ebike-stat-val">${s.torque.match(/\d+\s*Nm/) ? s.torque.match(/\d+\s*Nm/)[0] : s.torque}</div>
                  <div class="ebike-stat-lbl">最大扭力</div>
                </div>
                <div class="ebike-stat">
                  <div class="ebike-stat-val">${s.peakPower.match(/\d+\s*W/) ? s.peakPower.match(/\d+\s*W/)[0] : s.peakPower}</div>
                  <div class="ebike-stat-lbl">峰值功率</div>
                </div>
              </div>

              <div class="ebike-detail-list">
                <div><strong>Chainline：</strong><span class="mono">${s.chainline}</span></div>
                <div><strong>Q-Factor：</strong><span class="mono">${s.qFactor}</span></div>
                <div><strong>車架鎖點：</strong>${s.mountType}</div>
                <div><strong>電池配置：</strong>${s.batteryOptions}</div>
                <div><strong>螢幕控制：</strong>${s.displayControl}</div>
                <div><strong>速度感測：</strong>${s.speedSensor}</div>
              </div>

              <div class="callout" style="padding:10px 12px;margin-top:auto;">
                <div class="callout-title" style="font-size:0.78rem;">車架整合設計重點 (Frame Integration)</div>
                <ul class="dt-warnings">${checkItems}</ul>
              </div>
            </article>
          `;
        }).join('')
      : `<div class="surface surface-pad" style="grid-column:1/-1;text-align:center;color:var(--text-muted);">目前車種篩選下無對應的 E-Bike 中置系統（純人力 Road/MTB 可切回「全車種」或「E-MTB / E-Trekking」檢視）。</div>`;

    const compared = data.systems.filter(s => compareIds.includes(s.id));
    const compareRows = [
      { label: '馬達重量 (Motor Weight)', key: 'weight', mono: true },
      { label: '最大扭力 (Max Torque)', key: 'torque', mono: true },
      { label: '峰值功率 (Peak Power)', key: 'peakPower', mono: true },
      { label: '電壓平台 (System Voltage)', key: 'nominalPower', mono: true },
      { label: 'Q-Factor (踩踏寬度)', key: 'qFactor', mono: true },
      { label: '支援鏈線 (Chainline)', key: 'chainline', mono: true },
      { label: '車架安裝鎖點 (Mount Interface)', key: 'mountType', mono: false },
      { label: '電池規格選項 (Batteries)', key: 'batteryOptions', mono: false },
      { label: '儀表與上管整合 (Display/HMI)', key: 'displayControl', mono: false },
      { label: '速度感測器 (Speed Sensor)', key: 'speedSensor', mono: false }
    ];

    const compareTableHtml = compared.length
      ? `
        <div class="table-scroll">
          <table class="spec-table">
            <thead>
              <tr>
                <th style="width:180px;">比較項目</th>
                ${compared.map(c => `<th>${c.brand}<div style="font-weight:700;color:var(--text-primary);font-size:0.86rem;margin-top:2px;">${c.model}</div></th>`).join('')}
              </tr>
            </thead>
            <tbody>
              ${compareRows.map(r => `
                <tr>
                  <td><strong>${r.label}</strong></td>
                  ${compared.map(c => `<td class="${r.mono ? 'mono' : ''}">${c[r.key]}</td>`).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `
      : `<p style="color:var(--text-muted);margin:0;">請點選上方任意馬達卡片的「+ 加入比較」以建立並排規格對照表（最多同時比較 4 組）。</p>`;

    container.innerHTML = `
      <div class="section-header">
        <div>
          <div class="section-kicker">MODULE 03 · E-BIKE DRIVE SYSTEMS</div>
          <h2>E-Bike 電機系統規格庫 (Bosch / DJI Avinox / Shimano / TQ / Pinion)</h2>
          <p class="section-desc">${data.intro}</p>
        </div>
      </div>

      <div class="stack-md">
        <div class="ebike-grid">${cardsHtml}</div>

        <div class="surface surface-pad compare-tray">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;flex-wrap:wrap;">
            <div class="sub-heading" style="margin:0;">並排規格對照表 (Side-by-Side Comparison · 已選 ${compared.length}/4)</div>
            <button type="button" class="icon-btn" id="ebike-reset-compare">重設為預設比較 (Bosch CX5 / Avinox / EP801)</button>
          </div>
          ${compareTableHtml}
        </div>
      </div>
    `;

    container.querySelectorAll('[data-toggle-compare]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.toggleCompare;
        if (compareIds.includes(id)) {
          compareIds = compareIds.filter(x => x !== id);
        } else {
          if (compareIds.length >= 4) compareIds.shift();
          compareIds.push(id);
        }
        render(container, activeCat);
      });
    });

    const resetBtn = container.querySelector('#ebike-reset-compare');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        compareIds = ['bosch-cx-gen5', 'dji-avinox-m1', 'shimano-ep801'];
        render(container, activeCat);
      });
    }

    if (focusId) {
      const target = container.querySelector(`#eb-${focusId}`);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  return { render };
})();
