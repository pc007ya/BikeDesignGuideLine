window.BIKE_GUIDE_VIEWS = window.BIKE_GUIDE_VIEWS || {};

window.BIKE_GUIDE_VIEWS.geometry = (function () {
  let selectedParamId = 'reach';

  function getCategoryLabel(catId) {
    const found = window.BIKE_GUIDE_DATA.categories.find(c => c.id === catId);
    return found ? `${found.label} (${found.en})` : catId;
  }

  function buildGeometrySVG() {
    // Precision geometric coordinates (viewBox 0 0 720 430)
    // Ground y = 370
    // Rear axle: (165, 255), Front axle: (545, 255), Wheel R = 115
    // BB: (310, 278) -> BB drop = 23 px
    // Seat tube top: (252, 128), Head tube top: (465, 112), Head tube bottom: (486, 165)
    // Fork axis: head tube angle ~ 68 deg -> head axis extended to ground hits around x = 569, y = 370 (Trail = 569 - 545 = 24)
    return `
      <svg viewBox="0 0 720 430" role="img" aria-label="自行車車架幾何互動示意圖">
        <!-- Ground Line -->
        <line x1="30" y1="370" x2="690" y2="370" class="ground-line" />
        <text x="678" y="362" font-size="10" fill="var(--text-muted)" text-anchor="end" font-family="var(--font-mono)">GROUND</text>

        <!-- Wheels -->
        <circle cx="165" cy="255" r="115" class="bike-wheel" />
        <circle cx="165" cy="255" r="97" class="bike-wheel" style="stroke-width:1;opacity:0.25" />
        <circle cx="165" cy="255" r="6" class="bike-wheel-hub" />

        <circle cx="545" cy="255" r="115" class="bike-wheel" />
        <circle cx="545" cy="255" r="97" class="bike-wheel" style="stroke-width:1;opacity:0.25" />
        <circle cx="545" cy="255" r="6" class="bike-wheel-hub" />

        <!-- Frame Tubes -->
        <polyline points="165,255 310,278 482,158 465,112 258,144 165,255" class="bike-tube" />
        <!-- Seat tube + post -->
        <line x1="310" y1="278" x2="245" y2="112" class="bike-tube" />
        <!-- Saddle hint -->
        <line x1="224" y1="108" x2="270" y2="108" class="bike-fork" style="stroke-width:5" />
        <!-- Head tube -->
        <line x1="463" y1="107" x2="486" y2="166" class="bike-tube" style="stroke-width:7" />
        <!-- Fork -->
        <line x1="486" y1="166" x2="545" y2="255" class="bike-fork" />
        <!-- BB Circle -->
        <circle cx="310" cy="278" r="10" fill="var(--bg-surface)" stroke="var(--text-primary)" stroke-width="3" />
        <circle cx="310" cy="278" r="2.5" fill="var(--accent-signal)" />

        <!-- ==================== DIMENSION OVERLAYS ==================== -->

        <!-- REACH -->
        <g class="dim-group" data-param="reach" id="svg-reach">
          <line x1="310" y1="278" x2="310" y2="62" class="dim-dashed" />
          <line x1="463" y1="107" x2="463" y2="62" class="dim-dashed" />
          <line x1="310" y1="72" x2="463" y2="72" class="dim-line" />
          <circle cx="310" cy="72" r="3" fill="var(--accent-signal)" />
          <circle cx="463" cy="72" r="3" fill="var(--accent-signal)" />
          <rect x="356" y="59" width="62" height="22" rx="4" class="dim-label-bg" />
          <text x="387" y="70" class="dim-label-text">REACH</text>
        </g>

        <!-- STACK -->
        <g class="dim-group" data-param="stack" id="svg-stack">
          <line x1="310" y1="278" x2="386" y2="278" class="dim-dashed" />
          <line x1="463" y1="107" x2="375" y2="107" class="dim-dashed" />
          <line x1="382" y1="278" x2="382" y2="107" class="dim-line" />
          <rect x="353" y="182" width="58" height="22" rx="4" class="dim-label-bg" />
          <text x="382" y="193" class="dim-label-text">STACK</text>
        </g>

        <!-- ETT -->
        <g class="dim-group" data-param="ett" id="svg-ett">
          <line x1="244" y1="107" x2="463" y2="107" class="dim-line" />
          <line x1="244" y1="107" x2="244" y2="95" class="dim-dashed" />
          <rect x="295" y="96" width="44" height="20" rx="4" class="dim-label-bg" />
          <text x="317" y="106" class="dim-label-text">ETT</text>
        </g>

        <!-- HTA -->
        <g class="dim-group" data-param="hta" id="svg-hta">
          <line x1="463" y1="107" x2="569" y2="370" class="dim-dashed" />
          <path d="M 526,370 A 43,43 0 0,1 552,330" class="dim-line" />
          <rect x="498" y="316" width="46" height="21" rx="4" class="dim-label-bg" />
          <text x="521" y="326.5" class="dim-label-text">HTA°</text>
        </g>

        <!-- STA -->
        <g class="dim-group" data-param="sta" id="svg-sta">
          <line x1="310" y1="278" x2="245" y2="278" class="dim-dashed" />
          <path d="M 274,278 A 36,36 0 0,1 296,245" class="dim-line" />
          <rect x="234" y="220" width="46" height="21" rx="4" class="dim-label-bg" />
          <text x="257" y="230.5" class="dim-label-text">STA°</text>
        </g>

        <!-- TRAIL -->
        <g class="dim-group" data-param="trail" id="svg-trail">
          <line x1="463" y1="107" x2="569" y2="370" class="dim-dashed" />
          <line x1="545" y1="255" x2="545" y2="392" class="dim-dashed" />
          <line x1="569" y1="370" x2="569" y2="392" class="dim-dashed" />
          <line x1="545" y1="386" x2="569" y2="386" class="dim-line" />
          <rect x="576" y="375" width="52" height="21" rx="4" class="dim-label-bg" />
          <text x="602" y="385.5" class="dim-label-text">TRAIL</text>
        </g>

        <!-- FORK OFFSET -->
        <g class="dim-group" data-param="offset" id="svg-offset">
          <line x1="463" y1="107" x2="569" y2="370" class="dim-dashed" />
          <line x1="523" y1="264" x2="545" y2="255" class="dim-line" />
          <rect x="562" y="218" width="60" height="21" rx="4" class="dim-label-bg" />
          <text x="592" y="228.5" class="dim-label-text">OFFSET</text>
        </g>

        <!-- BB DROP -->
        <g class="dim-group" data-param="bbdrop" id="svg-bbdrop">
          <line x1="165" y1="255" x2="545" y2="255" class="dim-dashed" />
          <line x1="310" y1="255" x2="310" y2="278" class="dim-line" />
          <rect x="318" y="253" width="66" height="20" rx="4" class="dim-label-bg" />
          <text x="351" y="263" class="dim-label-text">BB DROP</text>
        </g>

        <!-- CHAINSTAY (RC) -->
        <g class="dim-group" data-param="chainstay" id="svg-rc">
          <line x1="165" y1="255" x2="165" y2="315" class="dim-dashed" />
          <line x1="310" y1="278" x2="310" y2="315" class="dim-dashed" />
          <line x1="165" y1="308" x2="310" y2="308" class="dim-line" />
          <rect x="214" y="297" width="46" height="21" rx="4" class="dim-label-bg" />
          <text x="237" y="307.5" class="dim-label-text">RC</text>
        </g>

        <!-- FRONT-CENTER (FC) -->
        <g class="dim-group" data-param="frontcenter" id="svg-fc">
          <line x1="310" y1="278" x2="310" y2="342" class="dim-dashed" />
          <line x1="545" y1="255" x2="545" y2="342" class="dim-dashed" />
          <line x1="310" y1="336" x2="545" y2="336" class="dim-line" />
          <rect x="404" y="325" width="46" height="21" rx="4" class="dim-label-bg" />
          <text x="427" y="335.5" class="dim-label-text">FC</text>
        </g>

        <!-- WHEELBASE (WB) -->
        <g class="dim-group" data-param="wheelbase" id="svg-wb">
          <line x1="165" y1="370" x2="165" y2="410" class="dim-dashed" />
          <line x1="545" y1="370" x2="545" y2="410" class="dim-dashed" />
          <line x1="165" y1="404" x2="545" y2="404" class="dim-line" />
          <rect x="315" y="393" width="84" height="21" rx="4" class="dim-label-bg" />
          <text x="357" y="403.5" class="dim-label-text">WHEELBASE</text>
        </g>

        <!-- STANDOVER -->
        <g class="dim-group" data-param="standover" id="svg-standover">
          <line x1="340" y1="131" x2="340" y2="370" class="dim-line" />
          <rect x="303" y="220" width="74" height="20" rx="4" class="dim-label-bg" />
          <text x="340" y="230" class="dim-label-text">STANDOVER</text>
        </g>
      </svg>
    `;
  }

  function renderInspector(param, activeCat) {
    const catKeys = ['emtb', 'etrekking', 'mtb', 'gravel', 'road', 'urban'];
    const rangeRows = catKeys.map(k => {
      const isHi = activeCat === k;
      return `
        <div class="range-row ${isHi ? 'highlighted' : ''}">
          <span>${getCategoryLabel(k)}</span>
          <span class="mono">${param.ranges[k]}</span>
        </div>
      `;
    }).join('');

    return `
      <div class="geo-detail-header">
        <div>
          <h3 class="geo-detail-title">${param.name}</h3>
          <div class="geo-detail-en">${param.en} · 單位 ${param.unit}</div>
        </div>
        <span class="badge badge-signal mono">${param.abbr}</span>
      </div>

      <p style="margin:0 0 10px;font-size:0.88rem;"><strong>量測定義：</strong>${param.definition}</p>
      <p style="margin:0;font-size:0.86rem;color:var(--text-secondary);">${param.meaning}</p>

      <div class="effect-grid">
        <div class="effect-box">
          <strong style="color:var(--accent-primary);">▲ 數值增大時</strong>
          ${param.effects.increase}
        </div>
        <div class="effect-box">
          <strong style="color:var(--accent-signal);">▼ 數值減小時</strong>
          ${param.effects.decrease}
        </div>
      </div>

      <div class="callout">
        <div class="callout-title">工程設計提醒 (R&D Note)</div>
        <div>${param.designTip}</div>
      </div>

      <div class="range-list">
        <div class="sub-heading" style="font-size:0.88rem;margin-bottom:6px;">各車種常見設計區間 (Reference Range)</div>
        ${rangeRows}
      </div>
    `;
  }

  function render(container, activeCat, focusId) {
    const data = window.BIKE_GUIDE_DATA.geometry;
    if (focusId && data.params.some(p => p.id === focusId)) {
      selectedParamId = focusId;
    }

    const activeParam = data.params.find(p => p.id === selectedParamId) || data.params[0];

    const chipsHtml = data.params.map(p => `
      <button type="button" class="param-chip ${p.id === activeParam.id ? 'active' : ''}" data-select-param="${p.id}">
        <span class="chip-abbr">${p.abbr}</span>
        <span>${p.name}</span>
      </button>
    `).join('');

    const sagCards = data.sagNotes.map(n => `
      <div class="callout">
        <div class="callout-title">${n.title}</div>
        <div>${n.body}</div>
      </div>
    `).join('');

    const tableRows = data.params.map(p => `
      <tr data-row-param="${p.id}" style="cursor:pointer;">
        <td><strong>${p.name}</strong><div class="mono" style="font-size:0.74rem;color:var(--text-muted);">${p.en}</div></td>
        <td class="mono">${p.ranges.emtb}</td>
        <td class="mono">${p.ranges.etrekking}</td>
        <td class="mono">${p.ranges.mtb}</td>
        <td class="mono">${p.ranges.gravel}</td>
        <td class="mono">${p.ranges.road}</td>
        <td class="mono">${p.ranges.urban}</td>
      </tr>
    `).join('');

    container.innerHTML = `
      <div class="section-header">
        <div>
          <div class="section-kicker">MODULE 01 · FRAME GEOMETRY</div>
          <h2>車架幾何圖解與設計區間 (Frame Geometry Guide)</h2>
          <p class="section-desc">${data.intro}</p>
        </div>
      </div>

      <div class="stack-md">
        <div class="geo-layout">
          <div class="surface geo-canvas-wrap">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <strong style="font-size:0.9rem;">互動式車架幾何圖面（點擊圖上標註或下方按鈕切換）</strong>
              <span class="badge badge-blue mono">ISO / 2D CAD 基準</span>
            </div>
            <div class="geo-svg-stage" id="geo-svg-stage">
              ${buildGeometrySVG()}
            </div>
            <div class="geo-param-chips" id="geo-param-chips">
              ${chipsHtml}
            </div>
          </div>

          <div class="surface geo-inspector" id="geo-inspector">
            ${renderInspector(activeParam, activeCat)}
          </div>
        </div>

        <div class="grid-2">${sagCards}</div>

        <div class="surface surface-pad">
          <div class="sub-heading">全車種幾何建議區間總覽表 (Geometry Matrix — M/L Size Reference)</div>
          <div class="table-scroll">
            <table class="spec-table">
              <thead>
                <tr>
                  <th>幾何參數</th>
                  <th>E-MTB</th>
                  <th>E-Trekking</th>
                  <th>MTB</th>
                  <th>Gravel</th>
                  <th>Road</th>
                  <th>Urban</th>
                </tr>
              </thead>
              <tbody>${tableRows}</tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    // Activate selected SVG group
    function updateSelection(paramId) {
      selectedParamId = paramId;
      const param = data.params.find(p => p.id === paramId);
      if (!param) return;

      container.querySelectorAll('.dim-group').forEach(g => {
        g.classList.toggle('active', g.dataset.param === paramId);
      });
      container.querySelectorAll('[data-select-param]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.selectParam === paramId);
      });
      const inspector = container.querySelector('#geo-inspector');
      if (inspector) {
        inspector.innerHTML = renderInspector(param, activeCat);
      }
    }

    updateSelection(selectedParamId);

    container.querySelectorAll('.dim-group').forEach(g => {
      g.addEventListener('click', () => updateSelection(g.dataset.param));
    });
    container.querySelectorAll('[data-select-param]').forEach(btn => {
      btn.addEventListener('click', () => updateSelection(btn.dataset.selectParam));
    });
    container.querySelectorAll('[data-row-param]').forEach(tr => {
      tr.addEventListener('click', () => {
        updateSelection(tr.dataset.rowParam);
        container.querySelector('#geo-svg-stage').scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });
  }

  return { render };
})();
