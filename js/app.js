(function () {
  const THEME_KEY = 'bdg_theme_v1';

  const state = {
    section: 'overview',
    category: 'all'
  };

  // Build global search index across all data files
  function buildSearchIndex() {
    const D = window.BIKE_GUIDE_DATA;
    const items = [];

    // 1. Geometry
    D.geometry.params.forEach(p => {
      items.push({
        section: 'geometry',
        focusId: p.id,
        moduleLabel: '車架幾何',
        title: `${p.name} (${p.en})`,
        snippet: p.definition,
        keywords: `${p.name} ${p.en} ${p.abbr} ${p.definition} ${p.meaning} ${p.designTip}`.toLowerCase()
      });
    });

    // 2. Drivetrain groupsets
    D.drivetrain.groupsets.forEach(g => {
      items.push({
        section: 'drivetrain',
        focusId: g.id,
        moduleLabel: '變速匹配',
        title: `${g.brand} ${g.family} (${g.speeds})`,
        snippet: `${g.series} · Freehub: ${g.freehub} · CL: ${g.chainline}`,
        keywords: `${g.brand} ${g.family} ${g.series} ${g.speeds} ${g.freehub} ${g.hanger} ${g.chainline} ${g.chain} ${g.warnings.join(' ')}`.toLowerCase()
      });
    });

    // 2b. Freehubs
    D.drivetrain.freehubs.forEach(f => {
      items.push({
        section: 'drivetrain',
        focusId: null,
        moduleLabel: '棘輪座標準',
        title: f.name,
        snippet: `${f.length} · 最小齒 ${f.minCog} · ${f.compatible}`,
        keywords: `${f.name} ${f.compatible} ${f.notes} freehub 棘輪座`.toLowerCase()
      });
    });

    // 3. E-Bike systems
    D.ebike.systems.forEach(s => {
      items.push({
        section: 'ebike',
        focusId: s.id,
        moduleLabel: 'E-Bike 電機',
        title: `${s.brand} ${s.model}`,
        snippet: `${s.weight} · ${s.torque} · ${s.peakPower} · ${s.highlight}`,
        keywords: `${s.brand} ${s.model} ${s.tier} ${s.torque} ${s.chainline} ${s.mountType} ${s.batteryOptions} ${s.displayControl} ${s.frameChecklist.join(' ')}`.toLowerCase()
      });
    });

    // 4. Belt vs Chain
    D.driveSystems.beltDetails.ighPairing.forEach(i => {
      items.push({
        section: 'driveSystems',
        focusId: null,
        moduleLabel: '皮帶 / 內變速',
        title: i.hub,
        snippet: `範圍 ${i.range} · Beltline ${i.beltline} · ${i.maxTorque}`,
        keywords: `${i.hub} ${i.maxTorque} ${i.beltline} gates belt 皮帶 內變速 igh`.toLowerCase()
      });
    });
    D.driveSystems.chainlineStandards.forEach(c => {
      items.push({
        section: 'driveSystems',
        focusId: null,
        moduleLabel: '鏈線標準',
        title: `${c.category} — ${c.chainline}`,
        snippet: `O.L.D. ${c.rearOld} · ${c.notes}`,
        keywords: `${c.category} ${c.rearOld} ${c.chainline} ${c.notes} chainline beltline 鏈線`.toLowerCase()
      });
    });
    if (D.driveSystems.tensionDesign) {
      D.driveSystems.tensionDesign.highTorqueAntiSlip.forEach(a => {
        items.push({
          section: 'driveSystems',
          focusId: null,
          moduleLabel: '高扭力防打滑',
          title: a.title,
          snippet: a.body,
          keywords: `${a.title} ${a.tag} ${a.body} 起步 打滑 跳齒 ratcheting snubber 張力 勾爪`.toLowerCase()
        });
      });
      if (D.driveSystems.tensionDesign.avinoxCaseStudy) {
        const cs = D.driveSystems.tensionDesign.avinoxCaseStudy;
        items.push({
          section: 'driveSystems',
          focusId: null,
          moduleLabel: '實戰案例',
          title: cs.title,
          snippet: cs.subtitle,
          keywords: `${cs.title} ${cs.subtitle} avinox 55t 22t 25t 24t 122t 105 120 rohloff enviolo beltline 案例`.toLowerCase()
        });
      }
    }

    // 5. Frame Standards
    D.standards.tabs.forEach(t => {
      t.rows.forEach(r => {
        items.push({
          section: 'standards',
          focusId: t.id,
          moduleLabel: t.title.split(' ')[0],
          title: r.name,
          snippet: `${r.type} · ${r.width} · ${r.notes}`,
          keywords: `${t.title} ${r.name} ${r.type} ${r.width} ${r.bore} ${r.spindle || ''} ${r.notes}`.toLowerCase()
        });
      });
    });

    // 6. Calculators
    [
      { title: 'Trail 拖曳距 & Wheel Flop 計算機', snippet: '輪徑 + 頭管角 HTA + Fork Offset 即時計算', kw: 'trail calculator offset hta 拖曳距 計算機' },
      { title: '齒比 / 展開距 / 車速試算器', snippet: '前齒盤 / 後飛輪 / 迴轉速 RPM / 25 km/h E-Bike 斷電評估', kw: 'gear ratio speed cadence 齒比 時速 計算機' },
      { title: 'Gates 11 mm 皮帶中心距 RC 與鏈條目數計算機', snippet: '輸入目標 Chainstay 長度自動推薦標準 Gates 皮帶齒數', kw: 'gates belt center distance rc chainstay 鏈長 皮帶 計算機' }
    ].forEach(c => {
      items.push({
        section: 'calculators',
        focusId: null,
        moduleLabel: '工程計算機',
        title: c.title,
        snippet: c.snippet,
        keywords: c.kw
      });
    });

    // 7. Official Tech Docs
    if (D.techDocs && D.techDocs.docs) {
      D.techDocs.docs.forEach(d => {
        items.push({
          section: 'techDocs',
          focusId: d.id,
          moduleLabel: `${d.brand} 官方圖`,
          title: `${d.title}`,
          snippet: `${d.docCode} · ${d.summary}`,
          keywords: `${d.brand} ${d.docCode} ${d.title} ${d.summary} ${d.takeaways.join(' ')} 官方 圖表 截圖 cad`.toLowerCase()
        });
      });
    }

    // 8. Market Reference Bikes (2025–2026)
    if (D.marketBikes) {
      D.marketBikes.forEach(b => {
        items.push({
          section: 'market',
          focusId: b.id,
          moduleLabel: `市售參考 · ${b.brand}`,
          title: `${b.year} ${b.brand} ${b.model}`,
          snippet: [b.priceDisplay || (b.priceUsd ? 'USD $'+b.priceUsd : '未查得售價'), Number.isFinite(b.specLevel) ? 'Spec '+b.specLevel : '尚未評級',b.summarySpecs.motor&&b.summarySpecs.motor!=='None'?b.summarySpecs.motor:b.summarySpecs.groupset].filter(Boolean).join(' · '),
          keywords: `${b.year} ${b.brand} ${b.model} ${b.category} ${b.subcategory} ${b.summarySpecs.motor || ''} ${b.summarySpecs.groupset || ''} ${b.summarySpecs.fork || ''} ${b.analysis || ''} 市售 比較 compare`.toLowerCase()
        });
      });
    }

    return items;
  }

  function renderOverview(container) {
    const D = window.BIKE_GUIDE_DATA;
    const catObj = D.categories.find(c => c.id === state.category) || D.categories[0];

    const modules = [
      {
        id: 'geometry',
        num: '01 · FRAME GEOMETRY',
        title: '車架幾何互動圖解',
        desc: '12 項核心幾何互動 SVG 標註、操控體感正負效應、避震車 Sag 動態變化與全車種建議區間。',
        tags: ['Reach / Stack', 'HTA / Trail', 'BB Drop', 'RC / FC']
      },
      {
        id: 'drivetrain',
        num: '02 · DRIVETRAIN MAP',
        title: '變速器匹配 Map',
        desc: 'Shimano (2026 M9250 / CUES LINKGLIDE / GRX) 與 SRAM (T-Type / Eagle / AXS / XPLR 13s) 相容矩陣與官方截圖。',
        tags: ['C-558 / C-649', 'AXS 2026', 'UDH T-Type', 'Micro Spline']
      },
      {
        id: 'ebike',
        num: '03 · E-BIKE SYSTEMS',
        title: 'E-Bike 電機規格庫',
        desc: 'Bosch CX Gen 5 / CX-R / SX、DJI Avinox M1、Shimano EP801/EP6、TQ HPR50、Pinion MGU 並排比較與車架整合要點。',
        tags: ['Bosch CX5', 'DJI Avinox', 'EP801/EP6', 'Pinion MGU']
      },
      {
        id: 'driveSystems',
        num: '04 · BELT VS CHAIN',
        title: '皮帶 vs. 鏈條驅動指南',
        desc: 'Chainline/Beltline 上視圖、皮帶張力機構、Snubber 1.0–1.5 mm 規範、高扭力 E-Bike 起步防打滑對策與 Gates 原廠截圖。',
        tags: ['Gates CDX', 'Snubber', '起步防打滑', '±0.3° / Hz']
      },
      {
        id: 'standards',
        num: '05 · FRAME STANDARDS',
        title: '車架標準介面速查',
        desc: '五通 (BSA / T47 CAD)、頭碗 SHIS & ICR、Flat/Post Mount CAD、UDH 左旋 25 N·m 規範與 T-Type 大盤間隙表。',
        tags: ['T47 CAD', 'Flat Mount CAD', 'UDH 25 N·m', 'L3 齒盤間隙']
      },
      {
        id: 'market',
        num: '09 · MARKET COMPARE',
        title: `參考市售產品 (${D.marketBikes ? D.marketBikes.length : 0} 台 · 99s 比較)`,
        desc: '14 大品牌經官網稽核之 2025–2027 最新市售車款，支援獨角獸加入比較動畫（最多 3 台）、Spec Level 等級熱力圖、幾何疊圖與完整規格對比。',
        tags: ['14 品牌', '2025–2027', '等級熱力圖', '幾何疊圖']
      }
    ];

    container.innerHTML = `
      <div class="hero-panel">
        <div>
          <div class="section-kicker">BICYCLE R&D ENGINEERING HANDBOOK · V1.3</div>
          <h1>BikeDesignGuideLine<br>自行車零件規格與車架設計指南</h1>
          <p>專為自行車 R&D、機構與產品新進工程師打造的純靜態工程速查手冊。涵蓋全車種（<strong>E-MTB / E-Trekking / MTB / Gravel / Road / Urban</strong>）的幾何定義、Shimano / SRAM 變速匹配、Bosch / DJI Avinox 電機整合、皮帶張力與高扭力起步防打滑設計，並內嵌 <strong>${D.techDocs ? D.techDocs.docs.length : 21} 張原廠技術手冊截圖</strong>與 <strong>${D.marketBikes ? D.marketBikes.length : 0} 台市售競品年式／配置對比庫</strong>。</p>
          <div class="hero-quick-actions">
            <button type="button" class="btn-primary" data-goto="market">🦄 參考市售產品對比 (${D.marketBikes ? D.marketBikes.length : 0}台)</button>
            <button type="button" class="btn-secondary" data-goto="calculators">皮帶與幾何計算機</button>
            <button type="button" class="btn-secondary" data-goto="techDocs">原廠技術截圖 (${D.techDocs ? D.techDocs.docs.length : 21}張)</button>
            <button type="button" class="btn-secondary" data-goto="driveSystems">皮帶張力與起步防打滑</button>
          </div>
        </div>
        <div class="hero-metrics">
          <div class="metric-box">
            <div class="metric-val">${D.techDocs ? D.techDocs.docs.length : 21}</div>
            <div class="metric-lbl">原廠官方技術圖面截圖</div>
          </div>
          <div class="metric-box">
            <div class="metric-val">${D.drivetrain.groupsets.length}</div>
            <div class="metric-lbl">Shimano / SRAM 變速生態</div>
          </div>
          <div class="metric-box">
            <div class="metric-val">${D.ebike.systems.length}</div>
            <div class="metric-lbl">主力 E-Bike 中置電機</div>
          </div>
          <div class="metric-box">
            <div class="metric-val">${D.geometry.params.length}</div>
            <div class="metric-lbl">互動幾何標註參數</div>
          </div>
        </div>
      </div>

      ${state.category !== 'all' ? `
        <div class="callout" style="margin-bottom:18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div><strong>目前全站車種視角：${catObj.label} (${catObj.en})</strong> — ${catObj.desc}</div>
          <button type="button" class="icon-btn" id="clear-cat-btn">顯示全部車種</button>
        </div>
      ` : ''}

      <div class="module-cards">
        ${modules.map(m => `
          <button type="button" class="module-card" data-goto="${m.id}">
            <div class="module-card-num">${m.num}</div>
            <h3>${m.title}</h3>
            <p>${m.desc}</p>
            <div class="module-card-tags">
              ${m.tags.map(t => `<span class="badge badge-neutral mono">${t}</span>`).join('')}
            </div>
          </button>
        `).join('')}
      </div>

      <div class="surface surface-pad" style="margin-top:20px;">
        <div class="sub-heading">新人必看：4 個最容易造成樣車組不起來的設計地雷 (Top 4 Rookie Pitfalls)</div>
        <div class="grid-2">
          <div class="callout danger">
            <div class="callout-title">1. Shimano CUES (LINKGLIDE) 混搭傳統 HG</div>
            <div>兩者拉線比與齒距完全不同！雖然都裝在 HG 棘輪座且都能用 11 速鏈條，但變把、後變、飛輪絕對不可混用。</div>
          </div>
          <div class="callout danger">
            <div class="callout-title">2. 新開案忘記導入 SRAM UDH 勾爪與 55 mm Chainline</div>
            <div>SRAM Eagle Transmission (T-Type) 與 XPLR 13s 強制無吊耳直鎖 UDH 車架；新開模 MTB / E-MTB / Gravel 沒做 UDH 將直接失去高階市場相容性。</div>
          </div>
          <div class="callout warn">
            <div class="callout-title">3. 皮帶車架未反算 Gates 11 mm 節距與 Beltline ±0.5 mm</div>
            <div>皮帶不能像鏈條隨意截目，後下叉長 (RC) 必須反推標準皮帶齒數，並預留後三角開口 (Frame Split) 與張力滑軌。</div>
          </div>
          <div class="callout warn">
            <div class="callout-title">4. 忽略 GRX 1x12 (Micro Spline) vs 2x12 (HG Road) 棘輪座差異</div>
            <div>開 BOM 選輪組時，GRX 1x12 與 MTB 12s 需配 Micro Spline；SRAM NX/SX 12s 配 HG 而 GX 以上配 XD；XPLR 配 XDR。</div>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-goto]').forEach(el => {
      el.addEventListener('click', () => navigateTo(el.dataset.goto));
    });

    const searchBtn = container.querySelector('#hero-open-search');
    if (searchBtn) searchBtn.addEventListener('click', openSearchModal);

    const clearCat = container.querySelector('#clear-cat-btn');
    if (clearCat) clearCat.addEventListener('click', () => setCategory('all'));
  }

  function renderActiveSection(focusId) {
    const container = document.getElementById('app-content');
    if (!container) return;

    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.section === state.section);
    });

    if (state.section === 'overview') {
      renderOverview(container);
    } else if (window.BIKE_GUIDE_VIEWS[state.section]) {
      window.BIKE_GUIDE_VIEWS[state.section].render(container, state.category, focusId);
    }

    if (window.BIKE_GUIDE_VIEWS.market && state.section !== 'market') {
      window.BIKE_GUIDE_VIEWS.market.renderCompareDock(container);
    }
  }

  function navigateTo(sectionId, focusId) {
    state.section = sectionId;
    renderActiveSection(focusId);
    closeMobileSidebar();
    if (!focusId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function setCategory(catId) {
    state.category = catId;
    document.querySelectorAll('.cat-pill[data-cat]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.cat === catId);
    });
    renderActiveSection();
  }

  // Mobile sidebar helpers
  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebar-backdrop').classList.remove('open');
  }

  function toggleMobileSidebar() {
    document.getElementById('sidebar').classList.toggle('open');
    document.getElementById('sidebar-backdrop').classList.toggle('open');
  }

  // Theme helpers
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
    updateThemeBtnLabel();
  }

  function toggleTheme() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem(THEME_KEY, 'light');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem(THEME_KEY, 'dark');
    }
    updateThemeBtnLabel();
  }

  function updateThemeBtnLabel() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    btn.textContent = isDark ? '☀ 淺色手冊' : '☾ 深色模式';
  }

  // Global Search Modal (Ctrl+K)
  let searchIndex = [];
  let searchFocusIdx = 0;
  let currentHits = [];

  function openSearchModal() {
    const modal = document.getElementById('search-modal-backdrop');
    const input = document.getElementById('global-search-input');
    modal.classList.add('open');
    input.value = '';
    renderSearchResults('');
    setTimeout(() => input.focus(), 30);
  }

  function closeSearchModal() {
    document.getElementById('search-modal-backdrop').classList.remove('open');
  }

  const escapeSearchText=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function renderSearchResults(query) {
    const box = document.getElementById('global-search-results');
    const q = query.trim().toLowerCase();
    currentHits = q
      ? searchIndex.filter(item => item.keywords.includes(q) || item.title.toLowerCase().includes(q)).slice(0, 14)
      : searchIndex.slice(0, 8);
    searchFocusIdx = 0;

    if (!currentHits.length) {
      box.innerHTML = `<div class="search-empty">找不到符合「${escapeSearchText(query)}」的規格或名詞，可試試：Avinox、Bosch、UDH、CUES、T47、55mm、Trail、Gates</div>`;
      return;
    }

    box.innerHTML = currentHits.map((h, i) => `
      <button type="button" class="search-hit ${i === 0 ? 'focused' : ''}" data-hit-idx="${i}">
        <div>
          <div class="search-hit-title">${escapeSearchText(h.title)}</div>
          <div class="search-hit-snippet">${escapeSearchText(h.snippet)}</div>
        </div>
        <span class="badge badge-blue">${escapeSearchText(h.moduleLabel)}</span>
      </button>
    `).join('');

    box.querySelectorAll('[data-hit-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const hit = currentHits[parseInt(btn.dataset.hitIdx, 10)];
        if (hit) {
          closeSearchModal();
          navigateTo(hit.section, hit.focusId);
        }
      });
    });
  }

  function init() {
    initTheme();
    searchIndex = buildSearchIndex();

    // Render global category pills
    const pillsWrap = document.getElementById('global-cat-pills');
    pillsWrap.innerHTML = window.BIKE_GUIDE_DATA.categories.map(c => `
      <button type="button" class="cat-pill ${c.id === 'all' ? 'active' : ''}" data-cat="${c.id}" title="${c.desc}">
        ${c.label}
      </button>
    `).join('');

    pillsWrap.querySelectorAll('[data-cat]').forEach(btn => {
      btn.addEventListener('click', () => setCategory(btn.dataset.cat));
    });

    // Sidebar navigation
    document.querySelectorAll('.nav-item[data-section]').forEach(btn => {
      btn.addEventListener('click', () => navigateTo(btn.dataset.section));
    });

    // Mobile menu
    document.getElementById('mobile-menu-btn').addEventListener('click', toggleMobileSidebar);
    document.getElementById('sidebar-backdrop').addEventListener('click', closeMobileSidebar);

    // Theme toggle
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);

    // Search modal events
    document.getElementById('open-search-btn').addEventListener('click', openSearchModal);
    document.getElementById('close-search-btn').addEventListener('click', closeSearchModal);
    document.getElementById('search-modal-backdrop').addEventListener('click', e => {
      if (e.target.id === 'search-modal-backdrop') closeSearchModal();
    });

    const searchInput = document.getElementById('global-search-input');
    searchInput.addEventListener('input', e => renderSearchResults(e.target.value));
    searchInput.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (currentHits.length) {
          searchFocusIdx = (searchFocusIdx + 1) % currentHits.length;
          updateSearchFocus();
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (currentHits.length) {
          searchFocusIdx = (searchFocusIdx - 1 + currentHits.length) % currentHits.length;
          updateSearchFocus();
        }
      } else if (e.key === 'Enter' && currentHits[searchFocusIdx]) {
        e.preventDefault();
        const hit = currentHits[searchFocusIdx];
        closeSearchModal();
        navigateTo(hit.section, hit.focusId);
      } else if (e.key === 'Escape') {
        closeSearchModal();
      }
    });

    function updateSearchFocus() {
      document.querySelectorAll('#global-search-results .search-hit').forEach((el, idx) => {
        el.classList.toggle('focused', idx === searchFocusIdx);
        if (idx === searchFocusIdx) el.scrollIntoView({ block: 'nearest' });
      });
    }

    // Global keyboard shortcut: Ctrl+K or Cmd+K
    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearchModal();
      } else if (e.key === 'Escape') {
        closeSearchModal();
      }
    });

    renderActiveSection();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
