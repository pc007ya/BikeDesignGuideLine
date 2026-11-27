window.BIKE_GUIDE_VIEWS = window.BIKE_GUIDE_VIEWS || {};

window.BIKE_GUIDE_VIEWS.calculators = (function () {
  // Standard Gates CDX / CDN 11 mm pitch belt tooth counts
  const GATES_BELTS = [
    108, 111, 113, 115, 118, 120, 122, 125, 128, 130, 132, 135, 137, 140, 142, 145
  ];

  const WHEEL_PRESETS = [
    { label: '700 × 28c (Road · Ø678 mm)', dia: 678 },
    { label: '700 × 40c (Gravel · Ø702 mm)', dia: 702 },
    { label: '700 × 50c / 28" Trekking (Ø722 mm)', dia: 722 },
    { label: '27.5 × 2.4" (650B MTB · Ø706 mm)', dia: 706 },
    { label: '29 × 2.4" (MTB / E-MTB · Ø744 mm)', dia: 744 },
    { label: '29 × 2.6" (Enduro / E-MTB · Ø754 mm)', dia: 754 }
  ];

  function calcTrail(diaMm, htaDeg, offsetMm) {
    const r = diaMm / 2;
    const rad = (htaDeg * Math.PI) / 180;
    const trail = (r * Math.cos(rad) - offsetMm) / Math.sin(rad);
    const mechTrail = trail * Math.sin(rad);
    const wheelFlop = trail * Math.sin(rad) * Math.cos(rad);
    return { trail, mechTrail, wheelFlop };
  }

  function trailFeel(t) {
    if (t < 54) return '極敏捷 / 偏神經質（低速靈活，高速需專注控車）';
    if (t < 66) return '標準公路/競速靈敏區間 (Road / Fast Gravel)';
    if (t < 90) return '穩健平衡區間 (Gravel / Urban / E-Trekking)';
    if (t < 115) return '高穩定越野區間 (XC / Trail MTB)';
    return '極高穩定下坡區間 (Enduro / E-MTB，陡降信心極強)';
  }

  function gatesCenterDistance(beltTeeth, frontT, rearT) {
    // Exact 11 mm pitch belt center-to-center distance formula
    const P = 11;
    const b = beltTeeth - (frontT + rearT) / 2;
    const diff = frontT - rearT;
    const disc = b * b - (2 * diff * diff) / (Math.PI * Math.PI);
    if (disc <= 0) return null;
    return (P / 4) * (b + Math.sqrt(disc));
  }

  function render(container) {
    const wheelOptions = WHEEL_PRESETS.map((w, i) =>
      `<option value="${w.dia}" ${i === 4 ? 'selected' : ''}>${w.label}</option>`
    ).join('');

    container.innerHTML = `
      <div class="section-header">
        <div>
          <div class="section-kicker">MODULE 06 · ENGINEERING CALCULATORS</div>
          <h2>自行車工程試算小工具 (Engineering Calculators)</h2>
          <p class="section-desc">內建三個車架與傳動開發最常使用的即時公式試算工具：拖曳距 (Trail)、齒比與時速展開距、以及 Gates 11 mm 節距皮帶後下叉中心距 (RC) 與鏈長估算。</p>
        </div>
      </div>

      <div class="calc-grid">
        <!-- Calculator 1: Trail & Steering Geometry -->
        <section class="surface calc-card">
          <div>
            <span class="badge badge-blue mono">CALC 01</span>
            <h3 class="sub-heading" style="margin-top:6px;margin-bottom:2px;">拖曳距與轉向幾何計算機 (Trail & Wheel Flop)</h3>
            <div style="font-size:0.8rem;color:var(--text-secondary);">驗證輪徑、頭管角度 (HTA) 與前叉偏移量 (Fork Offset) 的交互影響</div>
          </div>

          <div class="form-grid">
            <div class="field" style="grid-column:1/-1;">
              <label for="calc-wheel-dia">輪胎外徑預設 (Outer Diameter)</label>
              <select id="calc-wheel-dia">${wheelOptions}</select>
            </div>
            <div class="field">
              <label for="calc-hta">頭管角度 HTA (<span id="lbl-hta" class="mono">65.0°</span>)</label>
              <input type="range" id="calc-hta" min="62" max="75" step="0.5" value="65.0" />
            </div>
            <div class="field">
              <label for="calc-offset">前叉偏移量 Offset (<span id="lbl-offset" class="mono">44 mm</span>)</label>
              <input type="range" id="calc-offset" min="35" max="58" step="1" value="44" />
            </div>
          </div>

          <div class="calc-results">
            <div class="calc-res-item">
              <span class="calc-res-lbl">拖曳距 Trail</span>
              <span class="calc-res-val" id="res-trail">—</span>
              <span class="calc-res-sub">Ground Trail</span>
            </div>
            <div class="calc-res-item">
              <span class="calc-res-lbl">機械拖曳距</span>
              <span class="calc-res-val" id="res-mtrail">—</span>
              <span class="calc-res-sub">Mechanical Trail</span>
            </div>
            <div class="calc-res-item">
              <span class="calc-res-lbl">前輪傾倒量</span>
              <span class="calc-res-val" id="res-flop">—</span>
              <span class="calc-res-sub">Wheel Flop</span>
            </div>
          </div>

          <div class="callout" id="res-trail-feel" style="padding:10px 12px;font-size:0.82rem;"></div>
        </section>

        <!-- Calculator 2: Gear Ratio, Development & Speed -->
        <section class="surface calc-card">
          <div>
            <span class="badge badge-blue mono">CALC 02</span>
            <h3 class="sub-heading" style="margin-top:6px;margin-bottom:2px;">齒比、展開距與巡航時速試算 (Gear Ratio & Speed)</h3>
            <div style="font-size:0.8rem;color:var(--text-secondary);">評估爬坡輕齒比與高速迴轉速（含歐盟 E-Bike 25 km/h 斷電點參考）</div>
          </div>

          <div class="form-grid">
            <div class="field">
              <label for="calc-front-t">前齒盤齒數 (Front T)</label>
              <input type="number" id="calc-front-t" min="24" max="60" value="36" />
            </div>
            <div class="field">
              <label for="calc-rear-t">後飛輪齒數 (Rear T)</label>
              <input type="number" id="calc-rear-t" min="9" max="54" value="10" />
            </div>
            <div class="field">
              <label for="calc-cadence">踩踏迴轉速 (Cadence RPM)</label>
              <input type="number" id="calc-cadence" min="40" max="130" value="80" />
            </div>
            <div class="field">
              <label for="calc-gear-dia">輪胎外徑 (mm)</label>
              <input type="number" id="calc-gear-dia" min="400" max="800" value="744" />
            </div>
          </div>

          <div class="calc-results">
            <div class="calc-res-item">
              <span class="calc-res-lbl">齒比 Ratio</span>
              <span class="calc-res-val" id="res-ratio">—</span>
              <span class="calc-res-sub">Front ÷ Rear</span>
            </div>
            <div class="calc-res-item">
              <span class="calc-res-lbl">展開距 (每圈前進)</span>
              <span class="calc-res-val" id="res-dev">—</span>
              <span class="calc-res-sub">Meters / Rev</span>
            </div>
            <div class="calc-res-item">
              <span class="calc-res-lbl">對應車速 Speed</span>
              <span class="calc-res-val" id="res-speed">—</span>
              <span class="calc-res-sub">km/h @ Cadence</span>
            </div>
          </div>

          <div class="callout" id="res-gear-note" style="padding:10px 12px;font-size:0.82rem;"></div>
        </section>

        <!-- Calculator 3: Gates Belt Center-to-Center & Chain Length -->
        <section class="surface calc-card full-span">
          <div>
            <span class="badge badge-signal mono">CALC 03</span>
            <h3 class="sub-heading" style="margin-top:6px;margin-bottom:2px;">Gates 皮帶中心距 (RC) 匹配與鏈條目數估算器</h3>
            <div style="font-size:0.8rem;color:var(--text-secondary);">輸入目標後下叉長 (Chainstay / RC) 與前後齒數，自動計算最接近的 Gates 11 mm 節距標準皮帶規格與精確軸心距，同時估算傳統鏈條所需目數。</div>
          </div>

          <div class="form-grid-3">
            <div class="field">
              <label for="calc-belt-front">前皮帶輪 / 大盤齒數 (Front T)</label>
              <input type="number" id="calc-belt-front" min="28" max="60" value="50" />
            </div>
            <div class="field">
              <label for="calc-belt-rear">後皮帶輪 / 最大飛輪齒數 (Rear T)</label>
              <input type="number" id="calc-belt-rear" min="16" max="52" value="22" />
            </div>
            <div class="field">
              <label for="calc-target-rc">目標後下叉中心距 Target RC (mm)</label>
              <input type="number" id="calc-target-rc" min="390" max="520" value="450" />
            </div>
          </div>

          <div class="grid-2">
            <div>
              <div class="sub-heading" style="font-size:0.88rem;">推薦 Gates 11 mm 節距標準皮帶清單 (最接近目標 RC)</div>
              <div class="table-scroll">
                <table class="spec-table">
                  <thead>
                    <tr>
                      <th>皮帶規格</th>
                      <th>總長 (mm)</th>
                      <th>精確中心距 RC</th>
                      <th>與目標差值</th>
                    </tr>
                  </thead>
                  <tbody id="res-gates-rows"></tbody>
                </table>
              </div>
            </div>
            <div class="stack-md" style="gap:10px;">
              <div class="sub-heading" style="font-size:0.88rem;margin:0;">鏈條目數估算 (1/2" 節距傳統鏈條)</div>
              <div class="calc-results" style="grid-template-columns:1fr 1fr;">
                <div class="calc-res-item">
                  <span class="calc-res-lbl">建議鏈條目數 (Links)</span>
                  <span class="calc-res-val" id="res-chain-links">—</span>
                  <span class="calc-res-sub">偶數目（含外變餘裕 +2 目）</span>
                </div>
                <div class="calc-res-item">
                  <span class="calc-res-lbl">建議滑動勾爪調整行程</span>
                  <span class="calc-res-val">±12 mm</span>
                  <span class="calc-res-sub">皮帶裝卸與張力微調基準</span>
                </div>
              </div>
              <div class="callout warn" style="padding:10px 12px;font-size:0.81rem;">
                <strong>設計提醒：</strong>Gates 皮帶安裝時不可用起子硬撬（會折斷內部碳纖拉線！），因此滑動勾爪/EBB 的最短縮回位置必須比理論中心距再短約 <strong>8–10 mm</strong> 以便徒手套上皮帶。
              </div>
            </div>
          </div>
        </section>
      </div>
    `;

    // Bind Calculator 1
    function updateTrail() {
      const dia = parseFloat(container.querySelector('#calc-wheel-dia').value);
      const hta = parseFloat(container.querySelector('#calc-hta').value);
      const off = parseFloat(container.querySelector('#calc-offset').value);
      container.querySelector('#lbl-hta').textContent = `${hta.toFixed(1)}°`;
      container.querySelector('#lbl-offset').textContent = `${off} mm`;
      const { trail, mechTrail, wheelFlop } = calcTrail(dia, hta, off);
      container.querySelector('#res-trail').textContent = `${trail.toFixed(1)} mm`;
      container.querySelector('#res-mtrail').textContent = `${mechTrail.toFixed(1)} mm`;
      container.querySelector('#res-flop').textContent = `${wheelFlop.toFixed(1)} mm`;
      container.querySelector('#res-trail-feel').innerHTML = `<strong>操控特性判定：</strong>${trailFeel(trail)}`;
    }

    // Bind Calculator 2
    function updateGear() {
      const f = Math.max(1, parseFloat(container.querySelector('#calc-front-t').value) || 36);
      const r = Math.max(1, parseFloat(container.querySelector('#calc-rear-t').value) || 10);
      const cad = Math.max(1, parseFloat(container.querySelector('#calc-cadence').value) || 80);
      const dia = Math.max(300, parseFloat(container.querySelector('#calc-gear-dia').value) || 744);
      const ratio = f / r;
      const circM = (Math.PI * dia) / 1000;
      const dev = ratio * circM;
      const speedKmh = (dev * cad * 60) / 1000;

      container.querySelector('#res-ratio').textContent = `${ratio.toFixed(2)} : 1`;
      container.querySelector('#res-dev').textContent = `${dev.toFixed(2)} m`;
      container.querySelector('#res-speed').textContent = `${speedKmh.toFixed(1)} km/h`;

      let note = '';
      if (ratio < 0.85) {
        note = '屬於超輕越野爬坡檔位（典型 MTB / E-MTB 34T÷51T ≈ 0.67，適合 15%–25% 陡坡）。';
      } else if (speedKmh >= 24 && speedKmh <= 28) {
        note = '正好落在歐盟/台灣電動輔助車 25 km/h 斷電巡航甜蜜區間，無需空轉即可銜接人力巡航。';
      } else if (speedKmh > 42) {
        note = '高速巡航/下坡檔位（接近 S-Pedelec 45 km/h 或公路車高速衝刺區間）。';
      } else {
        note = '中高速平路巡航齒比；若為 E-Bike 設計，建議高速檔在 80 RPM 時可達 30–35 km/h 以上避免踏空。';
      }
      container.querySelector('#res-gear-note').innerHTML = `<strong>應用評估：</strong>${note}`;
    }

    // Bind Calculator 3
    function updateBeltChain() {
      const f = Math.max(16, parseFloat(container.querySelector('#calc-belt-front').value) || 50);
      const r = Math.max(12, parseFloat(container.querySelector('#calc-belt-rear').value) || 22);
      const targetRc = Math.max(350, parseFloat(container.querySelector('#calc-target-rc').value) || 450);

      const candidates = GATES_BELTS.map(bt => {
        const rc = gatesCenterDistance(bt, f, r);
        return rc ? { bt, len: bt * 11, rc, diff: rc - targetRc } : null;
      }).filter(Boolean).sort((a, b) => Math.abs(a.diff) - Math.abs(b.diff)).slice(0, 4);

      const tbody = container.querySelector('#res-gates-rows');
      tbody.innerHTML = candidates.map((c, idx) => `
        <tr style="${idx === 0 ? 'background:var(--accent-primary-soft);font-weight:700;' : ''}">
          <td class="mono">${c.bt}T ${idx === 0 ? '<span class="badge badge-signal">最佳</span>' : ''}</td>
          <td class="mono">${c.len} mm</td>
          <td class="mono">${c.rc.toFixed(1)} mm</td>
          <td class="mono" style="color:${Math.abs(c.diff) <= 6 ? 'var(--status-ok)' : 'var(--text-secondary)'};">
            ${c.diff >= 0 ? '+' : ''}${c.diff.toFixed(1)} mm
          </td>
        </tr>
      `).join('');

      // Traditional 1/2" (12.7 mm) chain length formula: L = 2*(RC/12.7) + (F+R)/2 + 2 (rounded up to even)
      const rawLinks = 2 * (targetRc / 12.7) + (f + r) / 2 + 2;
      const evenLinks = Math.ceil(rawLinks / 2) * 2;
      container.querySelector('#res-chain-links').textContent = `${evenLinks} Links`;
    }

    ['#calc-wheel-dia', '#calc-hta', '#calc-offset'].forEach(sel => {
      container.querySelector(sel).addEventListener('input', updateTrail);
    });
    ['#calc-front-t', '#calc-rear-t', '#calc-cadence', '#calc-gear-dia'].forEach(sel => {
      container.querySelector(sel).addEventListener('input', updateGear);
    });
    ['#calc-belt-front', '#calc-belt-rear', '#calc-target-rc'].forEach(sel => {
      container.querySelector(sel).addEventListener('input', updateBeltChain);
    });

    updateTrail();
    updateGear();
    updateBeltChain();
  }

  return { render };
})();
