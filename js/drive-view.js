window.BIKE_GUIDE_VIEWS = window.BIKE_GUIDE_VIEWS || {};

window.BIKE_GUIDE_VIEWS.driveSystems = (function () {
  let activeClPreset = 'emtb55';

  const presets = [
    { id: 'road44', label: 'Road 2x (44.5 mm)', old: 142, cl: 44.5, tol: '±1.5 mm', mode: 'chain', note: 'Shimano 12s Road 碟煞標準，後輪 O.L.D. 142 mm' },
    { id: 'gravel47', label: 'Gravel (47.5 mm)', old: 142, cl: 47.5, tol: '±1.5 mm', mode: 'chain', note: 'SRAM DUB Wide / GRX 寬胎外移鏈線，騰出 45–50 mm 輪胎與後下叉空間' },
    { id: 'mtb52', label: 'MTB Boost (52.0 mm)', old: 148, cl: 52.0, tol: '±1.5 mm', mode: 'chain', note: 'Boost 148 傳統 1x12 鏈線標準' },
    { id: 'emtb55', label: 'E-MTB T-Type (55.0 mm)', old: 148, cl: 55.0, tol: '±1.0 mm', mode: 'chain', note: 'SRAM Eagle Transmission 強制標準 / E-MTB 寬鏈線（大幅釋放馬達與主轉點空間）' },
    { id: 'belt45', label: 'Gates 皮帶 + IGH (45.5 mm)', old: 135, cl: 45.5, tol: '±0.5 mm (嚴格!)', mode: 'belt', note: 'Shimano Alfine/Nexus + Gates CDX；前後皮帶輪平面必須嚴格對齊以防異音與跳齒！' }
  ];

  function buildChainlineSVG(preset) {
    // Top-down schematic: Centerline at y = 110
    // Scale: 1 mm = 1.6 px for lateral offset
    const cy = 110;
    const halfOldPx = (preset.old / 2) * 1.15;
    const clPx = preset.cl * 1.65;
    const lineY = cy + clPx;
    const isBelt = preset.mode === 'belt';

    return `
      <svg viewBox="0 0 680 235" role="img" aria-label="Chainline / Beltline 上視剖面圖">
        <!-- Frame Centerline -->
        <line x1="25" y1="${cy}" x2="655" y2="${cy}" stroke="var(--text-muted)" stroke-width="1.3" stroke-dasharray="8 5" />
        <text x="200" y="${cy - 9}" font-size="10.5" fill="var(--text-muted)" font-family="var(--font-mono)">FRAME CENTERLINE (車架中心線 0.0 mm)</text>

        <!-- Rear Hub Axle & O.L.D. -->
        <line x1="120" y1="${cy - halfOldPx}" x2="120" y2="${cy + halfOldPx}" stroke="var(--text-primary)" stroke-width="6" stroke-linecap="round" />
        <rect x="110" y="${cy - halfOldPx - 6}" width="20" height="8" rx="2" fill="var(--text-secondary)" />
        <rect x="110" y="${cy + halfOldPx - 2}" width="20" height="8" rx="2" fill="var(--text-secondary)" />
        <text x="120" y="${cy - halfOldPx - 14}" font-size="11" fill="var(--text-primary)" text-anchor="middle" font-family="var(--font-mono)" font-weight="700">REAR O.L.D. ${preset.old} mm</text>

        <!-- Rear Tire hint -->
        <rect x="65" y="${cy - 24}" width="110" height="48" rx="22" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-width="2" />
        <text x="120" y="${cy + 3}" font-size="10" fill="var(--text-muted)" text-anchor="middle" font-family="var(--font-mono)">REAR TIRE</text>

        <!-- Chainstays (Left & Right) -->
        <path d="M 120,${cy - halfOldPx} Q 290,${cy - 44} 520,${cy - 26}" fill="none" stroke="var(--text-primary)" stroke-width="5" opacity="0.65" />
        <path d="M 120,${cy + halfOldPx} Q 290,${cy + 44} 520,${cy + 26}" fill="none" stroke="var(--text-primary)" stroke-width="5" opacity="0.65" />

        <!-- BB / Motor Shell -->
        <rect x="498" y="${cy - 36}" width="44" height="72" rx="6" fill="var(--bg-surface)" stroke="var(--text-primary)" stroke-width="2.5" />
        <text x="520" y="${cy + 3}" font-size="10" fill="var(--text-primary)" text-anchor="middle" font-family="var(--font-mono)" font-weight="700">BB/DU</text>

        <!-- Rear Cassette / Belt Sprocket -->
        ${isBelt
          ? `<rect x="112" y="${lineY - 6}" width="16" height="12" rx="2" fill="var(--accent-signal)" />`
          : `<rect x="104" y="${lineY - 18}" width="32" height="36" rx="3" fill="var(--accent-primary-soft)" stroke="var(--accent-primary)" stroke-width="1.8" />`
        }

        <!-- Front Chainring / Sprocket -->
        <rect x="470" y="${lineY - 5}" width="100" height="10" rx="3" fill="${isBelt ? 'var(--accent-signal)' : 'var(--accent-primary)'}" />

        <!-- Chain / Belt Line -->
        <line x1="120" y1="${lineY}" x2="520" y2="${lineY}" stroke="${isBelt ? 'var(--accent-signal)' : 'var(--accent-primary)'}" stroke-width="${isBelt ? 5 : 2.8}" stroke-dasharray="${isBelt ? 'none' : '7 3'}" />

        <!-- Dimension Callout: Centerline to Chainline/Beltline -->
        <line x1="305" y1="${cy}" x2="305" y2="${lineY}" stroke="var(--accent-signal)" stroke-width="2" />
        <circle cx="305" cy="${cy}" r="3" fill="var(--accent-signal)" />
        <circle cx="305" cy="${lineY}" r="3" fill="var(--accent-signal)" />
        <rect x="316" y="${(cy + lineY) / 2 - 14}" width="268" height="28" rx="4" fill="var(--bg-surface)" stroke="var(--accent-signal)" stroke-width="1.4" />
        <text x="450" y="${(cy + lineY) / 2 + 4}" font-size="10.5" fill="var(--accent-signal)" text-anchor="middle" font-family="var(--font-mono)" font-weight="700">
          ${isBelt ? 'BELTLINE' : 'CHAINLINE'} = ${preset.cl.toFixed(1)} mm (${preset.tol})
        </text>
      </svg>
    `;
  }

  function render(container, activeCat) {
    const data = window.BIKE_GUIDE_DATA.driveSystems;
    const preset = presets.find(p => p.id === activeClPreset) || presets[0];

    const presetBtns = presets.map(p => `
      <button type="button" class="cat-pill ${p.id === preset.id ? 'active' : ''}" data-cl-preset="${p.id}">
        ${p.label}
      </button>
    `).join('');

    const compRows = data.comparison.map(row => `
      <tr>
        <td><strong>${row.dimension}</strong></td>
        <td>${row.belt}</td>
        <td>${row.chain}</td>
      </tr>
    `).join('');

    const tierCards = data.beltDetails.tiers.map(t => `
      <div class="callout">
        <div class="callout-title">${t.series} · <span style="font-weight:500;color:var(--text-secondary);">${t.target}</span></div>
        <div style="font-size:0.82rem;margin-bottom:4px;"><strong>材質結構：</strong>${t.material}</div>
        <div style="font-size:0.82rem;color:var(--text-secondary);">${t.notes}</div>
      </div>
    `).join('');

    const splitCards = data.beltDetails.frameDesigns.map(f => `
      <div class="surface surface-pad" style="background:var(--bg-subtle);">
        <strong style="display:block;margin-bottom:6px;font-size:0.9rem;">${f.name}</strong>
        <div style="font-size:0.81rem;margin-bottom:4px;"><span class="badge badge-ok">優點</span> ${f.pros}</div>
        <div style="font-size:0.81rem;color:var(--text-secondary);"><span class="badge badge-warn">注意</span> ${f.cons}</div>
      </div>
    `).join('');

    const filteredIgh = data.beltDetails.ighPairing.filter(i =>
      activeCat === 'all' || i.categories.includes(activeCat)
    );
    const ighRows = (filteredIgh.length ? filteredIgh : data.beltDetails.ighPairing).map(i => `
      <tr>
        <td><strong>${i.hub}</strong></td>
        <td class="mono">${i.range}</td>
        <td>${i.maxTorque}</td>
        <td class="mono">${i.beltline}</td>
        <td>${i.snubber}</td>
      </tr>
    `).join('');

    const filteredCl = data.chainlineStandards.filter(c =>
      activeCat === 'all' || c.categories.includes(activeCat)
    );
    const clRows = (filteredCl.length ? filteredCl : data.chainlineStandards).map(c => `
      <tr>
        <td><strong>${c.category}</strong></td>
        <td class="mono">${c.rearOld}</td>
        <td class="mono" style="color:var(--accent-primary);font-weight:600;">${c.chainline}</td>
        <td style="color:var(--text-secondary);">${c.notes}</td>
      </tr>
    `).join('');

    const td = data.tensionDesign;
    const ruleCards = td.adjustmentRules.map(r => `
      <div class="callout">
        <div class="callout-title">${r.label}</div>
        <div class="mono" style="font-weight:700;color:var(--accent-signal);margin-bottom:4px;">${r.value}</div>
        <div style="font-size:0.82rem;color:var(--text-secondary);">${r.detail}</div>
      </div>
    `).join('');

    const mechRows = td.mechanisms.map(m => `
      <tr>
        <td><strong>${m.name}</strong></td>
        <td>${m.bestFor}</td>
        <td>${m.pros}</td>
        <td style="color:var(--text-secondary);">${m.cons}</td>
      </tr>
    `).join('');

    const antiSlipCards = td.highTorqueAntiSlip.map(a => `
      <div class="surface surface-pad" style="background:var(--bg-subtle);display:flex;flex-direction:column;gap:6px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <span class="mono" style="font-size:0.74rem;font-weight:700;color:var(--accent-signal);">COUNTERMEASURE ${a.num}</span>
          <span class="badge badge-blue">${a.tag}</span>
        </div>
        <strong style="font-size:0.9rem;line-height:1.35;">${a.title}</strong>
        <div style="font-size:0.81rem;color:var(--text-secondary);line-height:1.55;">${a.body}</div>
      </div>
    `).join('');

    const tensionSvg = `
      <svg viewBox="0 0 680 195" role="img" aria-label="皮帶中心距調整行程與 Snubber 間隙示意圖">
        <!-- Rear Sprocket -->
        <circle cx="155" cy="92" r="34" fill="var(--bg-surface)" stroke="var(--text-primary)" stroke-width="3" />
        <circle cx="155" cy="92" r="8" fill="var(--accent-primary)" />
        <text x="95" y="146" font-size="9.5" fill="var(--text-muted)" text-anchor="middle" font-family="var(--font-mono)">REAR SPROCKET</text>

        <!-- Front Sprocket -->
        <circle cx="535" cy="92" r="56" fill="var(--bg-surface)" stroke="var(--text-primary)" stroke-width="3" />
        <circle cx="535" cy="92" r="10" fill="var(--text-primary)" />
        <text x="535" y="168" font-size="10" fill="var(--text-muted)" text-anchor="middle" font-family="var(--font-mono)">FRONT SPROCKET (R = 11×N / 2π)</text>

        <!-- Tight Side (Top) & Slack Side (Bottom) Belt -->
        <line x1="155" y1="58" x2="535" y2="36" stroke="var(--accent-signal)" stroke-width="4.5" />
        <text x="415" y="25" font-size="10" fill="var(--accent-signal)" text-anchor="middle" font-family="var(--font-mono)" font-weight="700">TIGHT SIDE (受拉邊：F = T / R · 測張力 Hz 位置)</text>
        <line x1="155" y1="126" x2="535" y2="148" stroke="var(--accent-primary)" stroke-width="4" stroke-dasharray="7 3" />
        <text x="355" y="159" font-size="10" fill="var(--accent-primary)" text-anchor="middle" font-family="var(--font-mono)">SLACK SIDE (鬆邊)</text>

        <!-- Sliding Dropout Adjustment Window (-10 mm / +2 mm) -->
        <rect x="115" y="80" width="90" height="24" rx="12" fill="var(--accent-primary-soft)" stroke="var(--accent-primary)" stroke-width="1.6" />
        <line x1="142" y1="92" x2="195" y2="92" stroke="var(--accent-signal)" stroke-width="2" />
        <circle cx="142" cy="92" r="3" fill="var(--accent-signal)" />
        <circle cx="195" cy="92" r="3" fill="var(--accent-signal)" />
        <rect x="20" y="16" width="212" height="28" rx="4" fill="var(--bg-surface)" stroke="var(--accent-primary)" stroke-width="1.2" />
        <text x="126" y="34" font-size="10" fill="var(--accent-primary)" text-anchor="middle" font-family="var(--font-mono)" font-weight="700">SLIDER: -10mm 安裝 / +2mm 張緊</text>
        <line x1="155" y1="44" x2="155" y2="78" stroke="var(--accent-primary)" stroke-width="1.2" stroke-dasharray="3 2" />

        <!-- Snubber Roller with 1.0 - 1.5 mm gap -->
        <circle cx="196" cy="144" r="10" fill="var(--bg-surface)" stroke="var(--accent-signal)" stroke-width="2.6" />
        <circle cx="196" cy="144" r="3" fill="var(--accent-signal)" />
        <rect x="19" y="162" width="250" height="24" rx="4" fill="var(--bg-surface)" stroke="var(--accent-signal)" stroke-width="1.2" />
        <text x="144" y="178" font-size="10" fill="var(--accent-signal)" text-anchor="middle" font-family="var(--font-mono)" font-weight="700">SNUBBER 間隙 1.0–1.5 mm (正常不接觸!)</text>
        <line x1="196" y1="154" x2="196" y2="162" stroke="var(--accent-signal)" stroke-width="1.2" />
      </svg>
    `;

    const cs = td.avinoxCaseStudy;
    const csForceRows = cs.forceReduction.map(r => `
      <tr style="${r.highlight ? 'background:var(--accent-primary-soft);font-weight:700;' : ''}">
        <td class="mono">${r.teeth}</td>
        <td class="mono">${r.radius}</td>
        <td class="mono">${r.forceN}</td>
        <td class="mono">${r.forceKgf}</td>
        <td class="mono" style="color:${r.highlight ? 'var(--status-ok)' : 'var(--text-secondary)'};">${r.delta}</td>
      </tr>
    `).join('');

    const csVarRows = cs.variants.map(v => `
      <tr>
        <td><strong>${v.metric}</strong></td>
        <td>${v.v22}</td>
        <td>${v.v25}</td>
      </tr>
    `).join('');

    const csFindings = cs.frameFindings.map(f => `
      <div class="callout ${f.level === 'danger' ? 'danger' : f.level === 'warn' ? 'warn' : 'ok'}">
        <div class="callout-title">${f.title}</div>
        <div style="font-size:0.82rem;">${f.text}</div>
      </div>
    `).join('');

    container.innerHTML = `
      <div class="section-header">
        <div>
          <div class="section-kicker">MODULE 04 · BELT VS CHAIN DRIVE</div>
          <h2>皮帶驅動 vs. 鏈條驅動設計指南 (Belt &amp; Chain Drive Engineering)</h2>
          <p class="section-desc">${data.intro}</p>
        </div>
      </div>

      <div class="stack-md">
        <!-- 3D Drivetrain & Multi-Speed Clearance Envelope CAD Generator (.STP / .STL) -->
        <div id="drive-cad-mount"></div>

        <!-- Interactive Chainline / Beltline Cross-Section -->
        <div class="surface chainline-viz">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px;">
            <div class="sub-heading" style="margin:0;">互動上視示意圖：Chainline / Beltline 與後三角關係</div>
            <span class="badge ${preset.mode === 'belt' ? 'badge-signal' : 'badge-blue'}">公差要求：${preset.tol}</span>
          </div>
          <div class="cl-controls">${presetBtns}</div>
          <div class="geo-svg-stage">${buildChainlineSVG(preset)}</div>
          <p style="margin:10px 0 0;font-size:0.84rem;color:var(--text-secondary);"><strong>規格說明：</strong>${preset.note}</p>
        </div>

        <!-- NEW: Belt Tensioning Mechanisms, Snubber & Center Distance Rules -->
        <div class="surface surface-pad">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;flex-wrap:wrap;">
            <div class="sub-heading" style="margin:0;">皮帶張力機構與 Snubber 設計規範 (Tensioning &amp; Snubber Engineering)</div>
            <span class="badge badge-signal mono">Gates Manual p.6 / p.8 / p.11 &amp; Rohloff p.27</span>
          </div>
          <div class="geo-svg-stage" style="margin-bottom:16px;">${tensionSvg}</div>
          <div class="grid-2" style="margin-bottom:16px;">${ruleCards}</div>
          <div class="table-scroll">
            <table class="spec-table">
              <thead>
                <tr>
                  <th style="width:210px;">張力調整機構</th>
                  <th style="width:180px;">適用車種</th>
                  <th>工程優點</th>
                  <th>設計地雷與限制</th>
                </tr>
              </thead>
              <tbody>${mechRows}</tbody>
            </table>
          </div>
        </div>

        <!-- NEW: High-Torque E-Bike Standing-Start Anti-Ratcheting Playbook -->
        <div class="surface surface-pad">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;flex-wrap:wrap;">
            <div>
              <div class="sub-heading" style="margin:0;">高扭力電動車（60–120 Nm）起步防打滑 / 防跳齒 6 大工程對策</div>
              <div style="font-size:0.82rem;color:var(--text-secondary);margin-top:2px;">針對 Bosch CX / DJI Avinox / Shimano EP801 / Pinion MGU 等大扭力中置馬達起步瞬間跳齒 (Ratcheting) 問題</div>
            </div>
            <span class="badge badge-warn mono">F = T_total ÷ R_front</span>
          </div>
          <div class="grid-3">${antiSlipCards}</div>
        </div>

        <!-- NEW: Real-World Engineering Case Study (DJI Avinox + 55T + 22T/25T + 122T) -->
        <div class="surface surface-pad" id="avinox-belt-case">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:14px;flex-wrap:wrap;">
            <div>
              <span class="badge badge-signal mono" style="margin-bottom:6px;">CASE STUDY · DJI AVINOX 105–120 Nm</span>
              <div class="sub-heading" style="margin:0;">${cs.title}</div>
              <div style="font-size:0.82rem;color:var(--text-secondary);margin-top:3px;">${cs.subtitle}</div>
            </div>
          </div>

          <div class="sub-heading" style="font-size:0.9rem;">1. 為何換上 55T 前齒盤？（220 Nm 起步峰值拉力對比：120 Nm Boost + 100 Nm 站踩）</div>
          <div class="table-scroll" style="margin-bottom:18px;">
            <table class="spec-table">
              <thead>
                <tr>
                  <th>前齒盤齒數</th>
                  <th>節圓半徑 R</th>
                  <th>起步拉力 (N)</th>
                  <th>起步拉力 (kgf)</th>
                  <th>相較 39T 拉力降幅</th>
                </tr>
              </thead>
              <tbody>${csForceRows}</tbody>
            </table>
          </div>

          <div class="sub-heading" style="font-size:0.9rem;">2. 後輪 22T vs. 25T（搭配 55T 前盤 + 122T 皮帶）完整工程參數對比</div>
          <div class="table-scroll" style="margin-bottom:18px;">
            <table class="spec-table">
              <thead>
                <tr>
                  <th style="width:240px;">工程檢核項目</th>
                  <th>方案 A：55T / 22T / 122T</th>
                  <th>方案 B：55T / 25T / 122T</th>
                </tr>
              </thead>
              <tbody>${csVarRows}</tbody>
            </table>
          </div>

          <div class="sub-heading" style="font-size:0.9rem;">3. 車架整合與 BOM 關鍵檢核結論（滑動勾爪 / Beltline / 55T 間隙）</div>
          <div class="grid-2">${csFindings}</div>
        </div>

        <!-- Side by Side Belt vs Chain Comparison -->
        <div class="surface surface-pad">
          <div class="sub-heading">皮帶 vs. 鏈條工程設計核心差異對照</div>
          <div class="table-scroll">
            <table class="spec-table">
              <thead>
                <tr>
                  <th style="width:200px;">設計維度</th>
                  <th>皮帶驅動 (Gates Carbon Drive)</th>
                  <th>鏈條驅動 (Chain Drive)</th>
                </tr>
              </thead>
              <tbody>${compRows}</tbody>
            </table>
          </div>
        </div>

        <!-- Gates Frame Split & Tiers -->
        <div class="surface surface-pad">
          <div class="sub-heading">Gates 皮帶車架三大開口結構設計 (Frame Split Architecture)</div>
          <div class="grid-3" style="margin-bottom:16px;">${splitCards}</div>
          <div class="grid-2">${tierCards}</div>
        </div>

        <!-- IGH / Pinion Pairing -->
        <div class="surface surface-pad">
          <div class="sub-heading">皮帶驅動常見內變速花鼓與中置變速箱搭配表 (IGH &amp; Gearbox Pairing)</div>
          <div class="table-scroll">
            <table class="spec-table">
              <thead>
                <tr>
                  <th>變速花鼓 / 變速箱</th>
                  <th>變速範圍</th>
                  <th>耐扭力 / E-Bike 適配性</th>
                  <th>Beltline 基準</th>
                  <th>Snubber / 張力配置</th>
                </tr>
              </thead>
              <tbody>${ighRows}</tbody>
            </table>
          </div>
        </div>

        <!-- Chainline Reference Table -->
        <div class="surface surface-pad">
          <div class="sub-heading">各車種鏈線標準速查表 (Chainline &amp; Rear O.L.D. Standards)</div>
          <div class="table-scroll">
            <table class="spec-table">
              <thead>
                <tr>
                  <th>車種與驅動型式</th>
                  <th>後輪開檔 O.L.D.</th>
                  <th>標準 Chainline</th>
                  <th>車架設計備註</th>
                </tr>
              </thead>
              <tbody>${clRows}</tbody>
            </table>
          </div>
        </div>

        ${window.BIKE_GUIDE_VIEWS.techDocs ? window.BIKE_GUIDE_VIEWS.techDocs.buildInlineSection('driveSystems', 'Gates Carbon Drive 原廠技術手冊圖解 (張力行程 / 勾爪 / Snubber / E-Bike / 剛性與公差)') : ''}
      </div>
    `;

    if (window.BIKE_GUIDE_DRIVETRAIN_CAD) {
      window.BIKE_GUIDE_DRIVETRAIN_CAD.render(container.querySelector('#drive-cad-mount'));
    }

    if (window.BIKE_GUIDE_VIEWS.techDocs) {
      window.BIKE_GUIDE_VIEWS.techDocs.initLightboxEvents();
      window.BIKE_GUIDE_VIEWS.techDocs.bindDocCards(container);
    }

    container.querySelectorAll('[data-cl-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeClPreset = btn.dataset.clPreset;
        render(container, activeCat);
      });
    });
  }

  return { render };
})();
