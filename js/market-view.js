window.BIKE_GUIDE_VIEWS = window.BIKE_GUIDE_VIEWS || {};

window.BIKE_GUIDE_VIEWS.market = (function () {
  const MAX_COMPARE = 3;
  const SLOT_COLORS = ['#2ec4d6', '#84b825', '#8b2fc9'];
  const CATEGORY_META = [
    { id: 'all', label: '全部車款 (All)' },
    { id: 'emtb', label: 'E-MTB' },
    { id: 'mtb', label: 'MTB' },
    { id: 'urban-ebike', label: 'Urban E-Bike' },
    { id: 'gravel', label: 'Gravel' },
    { id: 'road', label: 'Road' }
  ];

  const uiState = {
    mode: 'browse', // 'browse' | 'detail' | 'compare'
    category: 'all',
    globalCategory: null,
    facets: {},
    year: 'all',
    search: '',
    sortBy: 'spec-desc',
    page: 1,
    compareIds: [],
    selectedSizes: {}, // { bikeId: 'M' }
    onlyDiff: false,
    heatmapScope: 'category', // 'category' | 'all'
    hoverGeoKey: 'stack',
    geoAlign: 'bb' // 'bb' | 'ground'
  };

  const compareKey = 'bdg_market_compare_v1';
  try {
    const ids = JSON.parse(sessionStorage.getItem(compareKey) || '[]');
    if (Array.isArray(ids)) {
      const validIds = new Set((window.BIKE_GUIDE_DATA.marketBikes || []).map(b => b.id));
      uiState.compareIds = [...new Set(ids)].filter(id => validIds.has(id)).slice(0, MAX_COMPARE);
    }
    window.addEventListener('pagehide', () => {
      try { sessionStorage.setItem(compareKey, JSON.stringify(uiState.compareIds)); } catch (_) {}
    });
  } catch (_) {}

  const h = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const archiveCache = new WeakMap();
  function archiveSafe(bike) {
    if (!bike.archiveStatus) return bike;
    if (!archiveCache.has(bike)) {
      const keep = (v, key) => {
        if (typeof v === 'string') return h(v);
        if (Array.isArray(v)) return v.map(x => keep(x));
        if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k,x]) => [k,keep(x,k)]));
        return v;
      };
      archiveCache.set(bike,keep(bike));
    }
    return archiveCache.get(bike);
  }
  function getBikes() {
    return ((window.BIKE_GUIDE_DATA && window.BIKE_GUIDE_DATA.marketBikes) || []).map(archiveSafe);
  }
  const knownSpec = b => Number.isFinite(b.specLevel);
  const usdPrice = b => F.usdAmount(b)!==null;
  const plotSpec = b => usdPrice(b) && knownSpec(b);
  const photoNotice = (label, hidden=false) =>
    `<span class="market-no-photo"${hidden?' hidden':''}>${label}</span>`;
  const bikeImage = (b,alt='',lazy=false) => b.image
    ? `<img src="${b.image}" alt="${alt}" data-market-photo decoding="async"${lazy?' loading="lazy"':''} />${photoNotice('車照暫時無法載入',true)}`
    : photoNotice('未核得此配置實車照');
  const hasSpec = b => [b.summarySpecs,b.detailedSpecs].some(obj =>
    Object.values(obj || {}).some(v=>String(v??'').trim()&&!/^(—|-|未查得|未公布|n\/a)$/i.test(String(v).trim())));
  const coverageScore = b => Number(hasSpec(b))+Number(Boolean(b.image));
  const photoError = event => {
    const img=event.target;
    if(!img.matches?.('img[data-market-photo]'))return;
    img.hidden=true;
    if(img.nextElementSibling?.classList.contains('market-no-photo'))img.nextElementSibling.hidden=false;
  };
  const geometryFor = b => b.geometry?.[getSelectedSize(b)] || {};
  function canDrawArchive(b) {
    if (!b.archiveStatus) return true;
    const g=geometryFor(b);
    return ['reach','stack','chainstay','headTubeAngle','seatTubeAngle','headTube','seatTube','wheelbase'].every(k=>Number.isFinite(g[k]))
      && (Number.isFinite(g.bbDrop)||Number.isFinite(g.bbHeight))
      && Boolean(g.wheels || b.summarySpecs.wheelSize);
  }

  function getBikeById(id) {
    return getBikes().find(b => b.id === id);
  }

  function formatPrice(bike) {
    const quote=F.usdQuote(bike);
    if (quote?.status==='historical') return 'USD '+quote.amount.toLocaleString('en-US')+'（歷史）';
    if (bike.priceDisplay) return bike.priceDisplay;
    return bike.priceUsd ? `$${bike.priceUsd.toLocaleString()}` : '—';
  }

  function getCategoryLabel(cat) {
    const found = CATEGORY_META.find(c => c.id === cat);
    return found ? found.label : cat;
  }

  function getDefaultSize(bike) {
    const sizes = Object.keys(bike.geometry || {});
    if (!sizes.length) return bike.archiveStatus ? null : 'M';
    if (bike.defaultSize && bike.geometry[bike.defaultSize]) return bike.defaultSize;
    return sizes[Math.floor(sizes.length / 2)];
  }

  function getSelectedSize(bike) {
    const saved = uiState.selectedSizes[bike.id];
    if (saved && bike.geometry && bike.geometry[saved]) return saved;
    const matching=F.active(uiState.facets,'fit')?F.matchingSizes(bike,uiState.facets).filter(k=>bike.geometry?.[k]):[];
    const def = matching.includes(bike.defaultSize)?bike.defaultSize:matching[0]||getDefaultSize(bike);
    uiState.selectedSizes[bike.id] = def;
    return def;
  }

  function showToast(msg) {
    let toast = document.getElementById('market-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'market-toast';
      toast.className = 'market-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  // =========================================================================
  // Unicorn "Add to Compare" Parabolic Flying Animation -> Top-Right Dock
  // =========================================================================
  function launchUnicornAnimation(sourceEl, bike) {
    const dock = document.getElementById('market-compare-dock');
    if (!sourceEl || !dock || window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return;

    const startRect = sourceEl.getBoundingClientRect();
    const endRect = dock.getBoundingClientRect();

    const startX = startRect.left + startRect.width * 0.5;
    const startY = startRect.top + startRect.height * 0.4;
    const endX = endRect.left + endRect.width * 0.5;
    const endY = endRect.top + endRect.height * 0.5;

    // Control point creates a dramatic upward arc toward top-right
    const ctrlX = (startX + endX) * 0.52 + 40;
    const ctrlY = Math.min(startY, endY) - 165;

    const flyer = document.createElement('div');
    flyer.className = 'unicorn-flyer';
    flyer.innerHTML = `
      <div class="unicorn-rig">
        <div class="unicorn-towed-bike">
          ${bikeImage(bike)}
        </div>
        <svg class="unicorn-tether" width="38" height="20" viewBox="0 0 38 20">
          <path d="M 2 14 Q 19 4 36 10" fill="none" stroke="url(#rainbow-rope)" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 3"/>
          <defs>
            <linearGradient id="rainbow-rope" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#ff4d6d"/>
              <stop offset="33%" stop-color="#ffd166"/>
              <stop offset="66%" stop-color="#2ec4d6"/>
              <stop offset="100%" stop-color="#a855f7"/>
            </linearGradient>
          </defs>
        </svg>
        <svg class="unicorn-sprite" width="64" height="54" viewBox="0 0 64 54" aria-hidden="true">
          <!-- Rainbow tail -->
          <path d="M 10 27 Q 2 22 4 32 Q 6 38 13 33" fill="none" stroke="#ff5c8a" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M 11 30 Q 4 29 7 37" fill="none" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/>
          <!-- Back & front galloping legs -->
          <path d="M 18 35 L 11 46 M 24 35 L 20 47 M 38 34 L 46 45 M 43 32 L 53 41" stroke="#f8fafc" stroke-width="4" stroke-linecap="round"/>
          <path d="M 11 46 L 9 48 M 20 47 L 18 49 M 46 45 L 48 47 M 53 41 L 56 42" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/>
          <!-- Body -->
          <ellipse cx="30" cy="29" rx="16" ry="9.5" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
          <!-- Neck & Head -->
          <path d="M 41 25 Q 46 15 51 15 L 57 18 Q 59 20 56 23 L 48 25 Z" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
          <!-- Rainbow mane -->
          <path d="M 40 21 Q 36 14 43 13 Q 46 11 49 14" fill="none" stroke="#a855f7" stroke-width="4" stroke-linecap="round"/>
          <path d="M 38 24 Q 34 18 40 17" fill="none" stroke="#ec4899" stroke-width="3" stroke-linecap="round"/>
          <!-- Golden Horn -->
          <polygon points="50,14 61,4 54,17" fill="#fbbf24" stroke="#d97706" stroke-width="0.9"/>
          <!-- Eye & Blush -->
          <circle cx="52.5" cy="18.2" r="1.4" fill="#1e293b"/>
          <circle cx="54.2" cy="20.6" r="1.6" fill="#fda4af" opacity="0.7"/>
          <!-- Wing -->
          <path d="M 27 24 Q 22 10 35 16 Q 31 20 34 25 Z" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1"/>
        </svg>
      </div>
    `;
    document.body.appendChild(flyer);

    const duration = 840;
    const t0 = performance.now();
    let lastSparkle = 0;

    function spawnSparkle(x, y) {
      const sp = document.createElement('span');
      sp.className = 'unicorn-sparkle';
      const colors = ['#ff5c8a', '#fbbf24', '#2ec4d6', '#a855f7', '#84b825'];
      sp.style.left = `${x + (Math.random() - 0.5) * 26}px`;
      sp.style.top = `${y + (Math.random() - 0.5) * 22}px`;
      sp.style.background = colors[Math.floor(Math.random() * colors.length)];
      document.body.appendChild(sp);
      setTimeout(() => sp.remove(), 520);
    }

    function step(now) {
      const rawT = Math.min(1, (now - t0) / duration);
      // Smooth easeInOutCubic
      const t = rawT < 0.5 ? 4 * rawT * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 3) / 2;
      const omt = 1 - t;
      const x = omt * omt * startX + 2 * omt * t * ctrlX + t * t * endX;
      const y = omt * omt * startY + 2 * omt * t * ctrlY + t * t * endY;

      // Tangent angle for unicorn tilt
      const dx = 2 * omt * (ctrlX - startX) + 2 * t * (endX - ctrlX);
      const dy = 2 * omt * (ctrlY - startY) + 2 * t * (endY - ctrlY);
      const angle = Math.max(-32, Math.min(28, (Math.atan2(dy, dx) * 180) / Math.PI * 0.45));
      const scale = 1.02 - 0.48 * Math.pow(rawT, 1.4);
      const gallop = Math.sin(rawT * Math.PI * 7) * 5;

      flyer.style.transform = `translate3d(${x - 62}px, ${y - 28 + gallop}px, 0) rotate(${angle}deg) scale(${scale})`;
      flyer.style.opacity = rawT > 0.88 ? String(Math.max(0, 1 - (rawT - 0.88) / 0.12)) : '1';

      if (now - lastSparkle > 42 && rawT < 0.9) {
        spawnSparkle(x - 18, y + 6);
        lastSparkle = now;
      }

      if (rawT < 1) {
        requestAnimationFrame(step);
      } else {
        flyer.remove();
        dock.classList.remove('dock-bounce');
        void dock.offsetWidth;
        dock.classList.add('dock-bounce');
      }
    }
    requestAnimationFrame(step);
  }

  // =========================================================================
  // Top-Right Floating Compare Dock (Always accessible in Market module)
  // =========================================================================
  function renderCompareDock(container) {
    let dock = document.getElementById('market-compare-dock');
    if (!dock) {
      dock = document.createElement('div');
      dock.id = 'market-compare-dock';
      dock.className = 'market-compare-dock no-print';
      document.body.appendChild(dock);
    }

    const bikes = uiState.compareIds.map(getBikeById).filter(Boolean);
    const inMarket = document.querySelector('#nav-market.active') !== null;

    if (((!inMarket || uiState.mode === 'detail') && bikes.length === 0) || (inMarket && uiState.mode === 'compare')) {
      dock.style.display = 'none';
      return;
    }
    dock.style.display = 'flex';

    const slotHtml = [0, 1, 2].map(idx => {
      const b = bikes[idx];
      if (!b) {
        return `<div class="dock-slot empty" title="可再加入一台車款"><span>+${idx + 1}</span></div>`;
      }
      return `
        <div class="dock-slot filled" style="border-top:3px solid ${SLOT_COLORS[idx]};" title="${b.year} ${b.brand} ${b.model}">
          ${bikeImage(b,b.model)}
          <button type="button" class="dock-slot-rm" data-dock-rm="${b.id}" aria-label="移除 ${b.model}">×</button>
        </div>
      `;
    }).join('');

    dock.innerHTML = `
      <div class="dock-head">
        <span class="dock-unicorn-badge" aria-hidden="true">🦄</span>
        <div>
          <div class="dock-title">比較車庫 <span class="mono">${bikes.length} / ${MAX_COMPARE}</span></div>
          <div class="dock-sub">${bikes.length ? '點擊右箭頭進入對比' : '點車卡加入比較'}</div>
        </div>
      </div>
      <div class="dock-slots">${slotHtml}</div>
      <button type="button" class="dock-go-btn" id="dock-enter-compare" ${bikes.length === 0 ? 'disabled' : ''}>
        <span>${uiState.mode === 'compare' && inMarket ? '比較中' : '進入比較'}</span>
        <span class="dock-arrow">➔</span>
      </button>
    `;

    dock.querySelectorAll('[data-dock-rm]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        removeFromCompare(btn.dataset.dockRm, container);
      });
    });

    const goBtn = dock.querySelector('#dock-enter-compare');
    if (goBtn) {
      goBtn.addEventListener('click', () => {
        if (!uiState.compareIds.length) return;
        const navBtn = document.getElementById('nav-market');
        if (navBtn && !navBtn.classList.contains('active')) navBtn.click();
        else goToCompare(container);
      });
    }
  }

  function addToCompare(bikeId, sourceEl, container) {
    if (uiState.compareIds.includes(bikeId)) {
      removeFromCompare(bikeId, container);
      return;
    }
    if (uiState.compareIds.length >= MAX_COMPARE) {
      showToast('最多同時比較 3 台車款，請先於右上角移除一台。');
      return;
    }
    const bike = getBikeById(bikeId);
    if (!bike) return;

    uiState.compareIds.push(bikeId);
    renderCompareDock(container);
    launchUnicornAnimation(sourceEl, bike);

    // Update button states cleanly without losing scroll position
    if (uiState.mode === 'browse') updateBrowseButtons(container);
    else if (uiState.mode === 'detail') syncDetailButton(container);
    else render(container);
  }

  function removeFromCompare(bikeId, container) {
    uiState.compareIds = uiState.compareIds.filter(id => id !== bikeId);
    if (uiState.mode === 'compare' && uiState.compareIds.length === 0) {
      uiState.mode = 'browse';
    }
    if(uiState.mode==='detail'){syncDetailButton(container);renderCompareDock(container);}
    else render(container);
  }

  function plusIconSvg(isAdded) {
    if (isAdded) {
      return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
    }
    return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"></circle><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>`;
  }

  function updateBrowseButtons(container) {
    const go=container.querySelector('#browse-go-compare');
    if(go){
      go.hidden=uiState.compareIds.length===0;
      go.textContent=`立即比較已選 ${uiState.compareIds.length} 台車 ➔`;
    }
    container.querySelectorAll('[data-add-compare]').forEach(btn => {
      const id = btn.dataset.addCompare;
      const idx = uiState.compareIds.indexOf(id);
      if (idx >= 0) {
        btn.classList.add('added');
        btn.style.background = SLOT_COLORS[idx];
        btn.style.borderColor = SLOT_COLORS[idx];
        btn.title = `已加入比較 #${idx + 1}（點擊移除）`;
        btn.setAttribute('aria-label','從比較移除');
        btn.innerHTML = plusIconSvg(true);
      } else {
        btn.classList.remove('added');
        btn.style.background = '';
        btn.style.borderColor = '';
        btn.title = '加入比較 (Add to Compare)';
        btn.setAttribute('aria-label','加入比較');
        btn.innerHTML = plusIconSvg(false);
      }
    });
  }

  // =========================================================================
  // Spec Level Scatter / Density Heatmap SVG (99spokes Spec_Level.png)
  // =========================================================================
  function buildSpecHeatmapSvg(comparedBikes, allBikes, options = {}) {
    const { currency='USD', poolOverride=null, priceOf=F.usdAmount, tipId='hm-tooltip', detail=false }=options;
    const units={USD:'$',EUR:'€',GBP:'£'}[currency]||'';
    const plotted=b=>Number.isFinite(b.specLevel)&&Number.isFinite(priceOf(b))&&priceOf(b)>0;
    const W = 820;
    const H = 370;
    const pad = { top: 24, right: 30, bottom: 48, left: 56 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;

    const cats = new Set(comparedBikes.map(b => b.category));
    const pool = poolOverride || (uiState.heatmapScope === 'category' && cats.size > 0
      ? allBikes.filter(b => cats.has(b.category))
      : allBikes).filter(plotSpec);

    const prices = pool.map(priceOf);
    const minP = Math.max(0, Math.floor((Math.min(...prices, 2000) - 800) / 1000) * 1000);
    const maxP = Math.ceil((Math.max(...prices, 13000) + 1000) / 1000) * 1000;

    const xOf = p => pad.left + ((p - minP) / Math.max(1000, maxP - minP)) * plotW;
    const yOf = s => pad.top + ((10 - Math.max(1, Math.min(10, s))) / 9) * plotH;

    // Price ticks
    const stepP = maxP - minP > 10000 ? 2000 : 1000;
    const xTicks = [];
    for (let p = minP; p <= maxP; p += stepP) xTicks.push(p);
    const yTicks = [2, 4, 6, 8, 10];

    // Subtle 2D density heatmap clouds behind pool points
    const heatBlobs = pool.map(b => {
      const cx = xOf(priceOf(b));
      const cy = yOf(b.specLevel);
      return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="26" fill="url(#spec-heat-grad)" opacity="0.28" pointer-events="none"/>`;
    }).join('');

    // Grey market dots
    const comparedSet = new Set(comparedBikes.map(b => b.id));
    const bgDots = pool.filter(b => !comparedSet.has(b.id)).map(b => {
      const cx = xOf(priceOf(b));
      const cy = yOf(b.specLevel);
      const tip = `${b.year} ${b.brand} ${b.model}｜${formatPrice(b)}｜Spec ${b.specLevel.toFixed(1)}`;
      return `<circle class="hm-dot-bg" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="5.5" fill="var(--text-muted)" opacity="0.34" data-tip="${tip.replace(/"/g, '&quot;')}" data-pick-bike="${b.id}"/>`;
    }).join('');

    // Value reference diagonal band (typical market spec-vs-price trendline)
    const trendX1 = xOf(minP + (maxP - minP) * 0.06);
    const trendY1 = yOf(2.8);
    const trendX2 = xOf(maxP - (maxP - minP) * 0.06);
    const trendY2 = yOf(9.4);

    // Highlighted compared bikes
    const fgDots = comparedBikes.map((b, idx) => {
      if (!plotted(b)) return '';
      const cx = xOf(priceOf(b));
      const cy = yOf(b.specLevel);
      const col = SLOT_COLORS[idx];
      const tip = `${b.year} ${b.brand} ${b.model}｜${formatPrice(b)}｜Spec ${b.specLevel.toFixed(1)}｜${b.weightKg ? b.weightKg + ' kg' : '重量未公布'}`;
      return `
        <g class="hm-dot-fg" ${detail ? "data-detail-spec-point" : ""} data-tip="${tip.replace(/"/g, '&quot;')}">
          <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="14" fill="${col}" opacity="0.2"/>
          <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="8.5" fill="${col}" stroke="var(--bg-surface)" stroke-width="2.4"/>
          <text x="${cx.toFixed(1)}" y="${(cy - 14).toFixed(1)}" text-anchor="middle" font-size="11" font-family="JetBrains Mono, monospace" font-weight="700" fill="${col}">
            ${b.brand} ${b.specLevel.toFixed(1)}
          </text>
        </g>
      `;
    }).join('');

    return `
      <div class="heatmap-stage">
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" role="img" aria-label="Spec Level 等級熱力圖">
          <defs>
            <radialGradient id="spec-heat-grad">
              <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.45"/>
              <stop offset="60%" stop-color="#2ec4d6" stop-opacity="0.16"/>
              <stop offset="100%" stop-color="#2ec4d6" stop-opacity="0"/>
            </radialGradient>
          </defs>

          <!-- Grid lines -->
          ${yTicks.map(v => {
            const y = yOf(v);
            return `
              <line x1="${pad.left}" y1="${y.toFixed(1)}" x2="${W - pad.right}" y2="${y.toFixed(1)}" stroke="var(--border-subtle)" stroke-width="1"/>
              <text x="${pad.left - 10}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" font-family="JetBrains Mono, monospace" fill="var(--text-muted)">${v}.0</text>
            `;
          }).join('')}
          ${xTicks.map(p => {
            const x = xOf(p);
            return `
              <line x1="${x.toFixed(1)}" y1="${pad.top}" x2="${x.toFixed(1)}" y2="${H - pad.bottom}" stroke="var(--border-subtle)" stroke-width="1"/>
              <text x="${x.toFixed(1)}" y="${H - pad.bottom + 20}" text-anchor="middle" font-size="11" font-family="JetBrains Mono, monospace" fill="var(--text-muted)">${units}${p.toLocaleString()}</text>
            `;
          }).join('')}

          <!-- Axes -->
          <line x1="${pad.left}" y1="${pad.top}" x2="${pad.left}" y2="${H - pad.bottom}" stroke="var(--text-secondary)" stroke-width="1.4"/>
          <line x1="${pad.left}" y1="${H - pad.bottom}" x2="${W - pad.right}" y2="${H - pad.bottom}" stroke="var(--text-secondary)" stroke-width="1.4"/>

          <!-- Axis labels & Value Quadrant Hints -->
          ${detail?'':`<text x="${pad.left + 8}" y="${pad.top + 14}" font-size="10.5" fill="var(--status-ok)" font-weight="600">▲ 高規格 / 高 CP 值區 (越左上越超值)</text>
          <text x="${W - pad.right - 8}" y="${H - pad.bottom - 10}" text-anchor="end" font-size="10.5" fill="var(--text-muted)">溢價 / 品牌精品區 ▶</text>`}
          <text x="${pad.left + plotW / 2}" y="${H - 8}" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--text-secondary)">原幣標示售價 (${currency})</text>
          <text x="16" y="${pad.top + plotH / 2}" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--text-secondary)" transform="rotate(-90 16 ${pad.top + plotH / 2})">Spec Level 配置等級 (1–10)</text>

          <!-- Trend band -->
          ${pool.length>=5?`<line aria-label="示意參考線，非統計趨勢" x1="${trendX1.toFixed(1)}" y1="${trendY1.toFixed(1)}" x2="${trendX2.toFixed(1)}" y2="${trendY2.toFixed(1)}" stroke="var(--border-strong)" stroke-width="1.4" stroke-dasharray="5 4"/>`:''}

          ${heatBlobs}
          ${bgDots}
          ${fgDots}
        </svg>
        <div class="heatmap-tooltip" id="${tipId}" aria-live="polite">${detail ? "點選圓點看車款與配置等級" : "滑鼠移至圓點檢視市售車款定位；點擊灰色圓點可直接加入比較"}</div>
      </div>
    `;
  }

  // =========================================================================
  // Overlaid Parametric Geometry Wireframe SVG (99spokes Rigid + Thin Red Line)
  // =========================================================================
  // Rendering proxies, not mounted tire diameters. Parse front/rear independently.
  function overlayWheelPair(sizeValue, modelValue, category, stockWidth, knownOnly = false) {
    function parseWheelPair(value, familySummary) {
      const clean = String(value || '').toLowerCase().replace(/[″”]/g, '"').replace(/／/g, '/');
      if (familySummary && /size split|[（(]\s*(?:xs|s|m|l|xl|s[1-6])\b|\b(?:xs|s|m|l|xl|s[1-6])\b\s*(?:[：:]|[-–、/])/i.test(clean)) return null;
      const tokens = [...clean.matchAll(/(?:^|[^\d.])(700(?:\s*[x×]\s*\d{2})?\s*c|650b|29(?:er)?|27\.5|26)(?![\d.])/g)]
        .map(m => m[1].startsWith('700') ? '700c' : m[1] === '650b' ? '27.5' : m[1].replace('er', ''));
      if (knownOnly && tokens.length > 1 && /compatible|相容/.test(clean)) return null;
      if (tokens.length === 2) {
        // Combined 700C / 29 labeling denotes the shared diameter class, not MX.
        if (tokens.includes('700c') && tokens.includes('29')) return ['700c','700c'];
        return tokens;
      }
      const mx = /\b(mx|mullet)\b/.test(clean) && !/compatible|相容/.test(clean);
      if (tokens.length === 1 && !mx) return [tokens[0], tokens[0]];
      if (mx && tokens.length <= 1) return ['29','27.5'];
      return null;
    }
    const explicit = parseWheelPair(sizeValue, false) || parseWheelPair(modelValue, true);
    if (knownOnly && !explicit) return null;
    const [front, rear] = explicit ||
      (['road','gravel'].includes(category) ? ['700c','700c'] : ['29','29']);
    const radius = kind => kind === '700c' && Number.isFinite(stockWidth) && stockWidth >= 18 && stockWidth <= 80
      ? 311 + stockWidth : ({'700c':342,'29':372,'27.5':354,'26':332}[kind]);
    return [radius(front), radius(rear)];
  }

  function buildGeoOverlaySvg(comparedBikes, activeGeoKey) {
    const W = 460;
    const H = 315;
    const key = activeGeoKey || uiState.hoverGeoKey || 'stack';
    const alignGround = uiState.geoAlign === 'ground';

    // Step 1: Compute strictly rigid 2D coordinates in mm (X right, Y up).
    // Each outline translates rigidly; both tires touch its own ground line.
    const models = comparedBikes.map((b, idx) => {
      if (!canDrawArchive(b)) return null;
      const sz = getSelectedSize(b);
      const g = (b.geometry && b.geometry[sz]) || {};
      const col = SLOT_COLORS[idx];

      const reach = g.reach || 450;
      const stack = g.stack || 620;
      const cs = g.chainstay || 440;
      const wheelStr = String(g.wheels || b.summarySpecs.wheelSize || '');
      const isRoad = ['road','gravel'].includes(b.category) || /700\s*c/i.test(wheelStr);
      const stockWidth = Number.isFinite(b.stockTireWidthMm) ? b.stockTireWidthMm
        : Number(String(b.detailedSpecs?.tires || '').match(/\b(\d{2})(?:\s*c\b|-622\b)/i)?.[1]);
      const [rFront, rRear] = overlayWheelPair(g.wheels, b.summarySpecs.wheelSize, b.category, stockWidth);
      const hasOfficialBbHeight = Number.isFinite(g.bbHeight) && g.bbHeight > 0;
      // Without an OEM height, use a schematic baseline. Do not reinterpret a negative OEM drop.
      const nominalDrop = Number.isFinite(g.bbDrop) && g.bbDrop >= 0 ? g.bbDrop : (isRoad ? 70 : 32);
      const bbHeight = hasOfficialBbHeight ? g.bbHeight : rRear - nominalDrop;

      const htaDeg = g.headTubeAngle || (isRoad ? 73.0 : 65.0);
      const staDeg = g.seatTubeAngle || (isRoad ? 73.5 : 76.5);
      const hta = (htaDeg * Math.PI) / 180;
      const sta = (staDeg * Math.PI) / 180;
      const stLen = g.seatTube || (isRoad ? 510 : 430);
      const htLen = g.headTube || 120;
      const rake = (g.rake != null ? g.rake : g.forkOffset != null ? g.forkOffset : 44);
      const stemLen = g.stem || (isRoad ? 100 : 45);
      const crankLen = g.crank || 170;

      // Rigid translation: in 'ground' mode groundY = 0; in 'bb' mode bbY = 0 (entire bike shifts rigidly!)
      const bbX = 0;
      const groundY = alignGround ? 0 : -bbHeight;
      const bbY = groundY + bbHeight;

      // Rear & front axles strictly at wheel radius above groundY -> zero rotation error!
      const ry = groundY + rRear;
      const fy = groundY + rFront;
      const rearDx = Math.sqrt(Math.max(10000, cs * cs - (ry - bbY) * (ry - bbY)));
      const rx = bbX - rearDx;

      // Head tube top & bottom (stack/reach relative to BB)
      const htTopX = bbX + reach;
      const htTopY = bbY + stack;
      const htBotX = htTopX + Math.cos(hta) * htLen;
      const htBotY = htTopY - Math.sin(hta) * htLen;

      // Front axle X
      let fx;
      if (g.wheelbase) {
        fx = rx + g.wheelbase;
      } else if (g.frontCenter) {
        const dyF = fy - bbY;
        fx = bbX + Math.sqrt(Math.max(10000, g.frontCenter * g.frontCenter - dyF * dyF));
      } else {
        const dropToAxle = htBotY - fy;
        fx = htBotX + dropToAxle / Math.tan(hta) + rake / Math.sin(hta);
      }

      // Seat tube top, seatpost stub, seatstay junction
      const stTopX = bbX - Math.cos(sta) * stLen;
      const stTopY = bbY + Math.sin(sta) * stLen;
      const spX = stTopX - Math.cos(sta) * 105;
      const spY = stTopY + Math.sin(sta) * 105;
      const ssX = bbX - Math.cos(sta) * (stLen * 0.84);
      const ssY = bbY + Math.sin(sta) * (stLen * 0.84);

      const ettSeatX = bbX - (stack / Math.tan(sta));
      const steererGroundX = htTopX + (htTopY - groundY) / Math.tan(hta);
      const steererAtAxleX = htTopX + (htTopY - fy) / Math.tan(hta);
      const soX = (ssX + htTopX) * 0.5;
      const soY = g.standover != null ? (groundY + g.standover) : ((ssY + htTopY) * 0.5);

      const stemAng = ((90 - htaDeg) - 6) * Math.PI / 180;
      const barX = htTopX + Math.cos(stemAng) * stemLen;
      const barY = htTopY + 18 + Math.sin(stemAng) * stemLen;

      return {
        bike: b, idx, sz, g, col, hasOfficialBbHeight,
        bbX, bbY, groundY, rx, ry, fx, fy, rFront, rRear,
        htTopX, htTopY, htBotX, htBotY,
        stTopX, stTopY, spX, spY, ssX, ssY,
        ettSeatX, steererGroundX, steererAtAxleX, soX, soY,
        barX, barY, htaDeg, staDeg, hta, sta, crankLen
      };
    }).filter(Boolean);
    if (!models.length) return '<p class="market-archive-notice">此尺碼的原廠幾何不足以繪圖。已查得的數值仍列於右側。</p>';
    // Step 2: Auto-fit bounding box
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    models.forEach(m => {
      minX = Math.min(minX, m.rx - m.rRear);
      maxX = Math.max(maxX, m.fx + m.rFront, m.steererGroundX);
      minY = Math.min(minY, m.groundY);
      maxY = Math.max(maxY, m.spY + 20, m.htTopY + 55, m.barY + 20);
    });
    const padL = 24, padR = 24, padT = 30, padB = 34;
    const sc = Math.min((W - padL - padR) / Math.max(100, maxX - minX), (H - padT - padB) / Math.max(100, maxY - minY));
    const offsetX = padL + ((W - padL - padR) - (maxX - minX) * sc) * 0.5 - minX * sc;
    const offsetY = H - padB + minY * sc;
    const sx = x => offsetX + x * sc;
    const sy = y => offsetY - y * sc;

    // Step 3: Clean 99spokes-style bike wireframes in each bike's slot color
    const wireframes = models.map(m => {
      const rx = sx(m.rx), ry = sy(m.ry), fx = sx(m.fx), fy = sy(m.fy);
      const bbx = sx(m.bbX), bby = sy(m.bbY);
      const htTx = sx(m.htTopX), htTy = sy(m.htTopY), htBx = sx(m.htBotX), htBy = sy(m.htBotY);
      const stTx = sx(m.stTopX), stTy = sy(m.stTopY), spx = sx(m.spX), spy = sy(m.spY);
      const ssx = sx(m.ssX), ssy = sy(m.ssY);
      const rR = m.rRear * sc, rF = m.rFront * sc;
      const ownGround = sy(m.groundY);

      return `
        <g data-geo-bike="${m.bike.id}" data-geo-size-value="${h(m.sz)}" stroke="${m.col}" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${m.idx === 0 ? 0.92 : 0.72}">
          ${!alignGround && Math.abs(ownGround - sy(models[0].groundY)) > 0.2 ? `<line x1="${(rx-rR).toFixed(1)}" x2="${(fx+rF).toFixed(1)}" y1="${ownGround.toFixed(1)}" y2="${ownGround.toFixed(1)}" stroke-width="1" stroke-dasharray="3 4" opacity="0.6"/>` : ''}
          <circle data-geo-wheel="rear" cx="${rx.toFixed(1)}" cy="${ry.toFixed(1)}" r="${rR.toFixed(1)}" stroke-width="3.2" opacity="0.62"/>
          <circle data-geo-wheel="front" cx="${fx.toFixed(1)}" cy="${fy.toFixed(1)}" r="${rF.toFixed(1)}" stroke-width="3.2" opacity="0.62"/>
          <line x1="${rx.toFixed(1)}" y1="${ry.toFixed(1)}" x2="${bbx.toFixed(1)}" y2="${bby.toFixed(1)}" stroke-width="3"/>
          <line x1="${rx.toFixed(1)}" y1="${ry.toFixed(1)}" x2="${ssx.toFixed(1)}" y2="${ssy.toFixed(1)}" stroke-width="2.6"/>
          <line x1="${bbx.toFixed(1)}" y1="${bby.toFixed(1)}" x2="${stTx.toFixed(1)}" y2="${stTy.toFixed(1)}" stroke-width="3.2"/>
          <line x1="${stTx.toFixed(1)}" y1="${stTy.toFixed(1)}" x2="${spx.toFixed(1)}" y2="${spy.toFixed(1)}" stroke-width="2.2"/>
          <line x1="${ssx.toFixed(1)}" y1="${ssy.toFixed(1)}" x2="${htTx.toFixed(1)}" y2="${htTy.toFixed(1)}" stroke-width="3"/>
          <line x1="${bbx.toFixed(1)}" y1="${bby.toFixed(1)}" x2="${htBx.toFixed(1)}" y2="${htBy.toFixed(1)}" stroke-width="3.2"/>
          <line x1="${htTx.toFixed(1)}" y1="${htTy.toFixed(1)}" x2="${htBx.toFixed(1)}" y2="${htBy.toFixed(1)}" stroke-width="3.6"/>
          <line x1="${htBx.toFixed(1)}" y1="${htBy.toFixed(1)}" x2="${fx.toFixed(1)}" y2="${fy.toFixed(1)}" stroke-width="3"/>
        </g>
      `;
    }).join('');

    // Step 4: 99spokes-style crisp thin RED measurement indicator (#e11d48) on primary bike (models[0])
    const RED = '#e11d48';
    function redLine(x1, y1, x2, y2, dashed = false) {
      return `
        <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"
          stroke="${RED}" stroke-width="1.6" ${dashed ? 'stroke-dasharray="4 3"' : ''} stroke-linecap="round"/>
        <circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="2.6" fill="${RED}"/>
        <circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="2.6" fill="${RED}"/>
      `;
    }

    const m = models[0];
    const bbx = sx(m.bbX), bby = sy(m.bbY);
    const rx = sx(m.rx), ry = sy(m.ry), fx = sx(m.fx), fy = sy(m.fy);
    const htTx = sx(m.htTopX), htTy = sy(m.htTopY), htBx = sx(m.htBotX), htBy = sy(m.htBotY);
    const stTx = sx(m.stTopX), stTy = sy(m.stTopY);
    const gY = sy(m.groundY);

    let redOverlay = '';
    switch (key) {
      case 'stack':
        redOverlay = `
          <line x1="${bbx.toFixed(1)}" y1="${htTy.toFixed(1)}" x2="${htTx.toFixed(1)}" y2="${htTy.toFixed(1)}" stroke="${RED}" stroke-width="1.1" stroke-dasharray="3 3"/>
          ${redLine(bbx, bby, bbx, htTy)}
        `;
        break;
      case 'reach':
        redOverlay = `
          <line x1="${bbx.toFixed(1)}" y1="${bby.toFixed(1)}" x2="${bbx.toFixed(1)}" y2="${htTy.toFixed(1)}" stroke="${RED}" stroke-width="1.1" stroke-dasharray="3 3"/>
          ${redLine(bbx, htTy, htTx, htTy)}
        `;
        break;
      case 'stackReach':
        redOverlay = redLine(bbx, bby, bbx, htTy) + redLine(bbx, htTy, htTx, htTy);
        break;
      case 'topTube': {
        const ex = sx(m.ettSeatX);
        redOverlay = `
          <line x1="${stTx.toFixed(1)}" y1="${stTy.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${htTy.toFixed(1)}" stroke="${RED}" stroke-width="1.1" stroke-dasharray="3 3"/>
          ${redLine(ex, htTy, htTx, htTy)}
        `;
        break;
      }
      case 'seatTube':
        redOverlay = redLine(bbx, bby, stTx, stTy);
        break;
      case 'seatTubeAngle': {
        const rArc = 38;
        const xStart = bbx - rArc;
        const xEnd = bbx - Math.cos(m.sta) * rArc;
        const yEnd = bby - Math.sin(m.sta) * rArc;
        redOverlay = `
          <line x1="${(bbx - rArc - 12).toFixed(1)}" y1="${bby.toFixed(1)}" x2="${bbx.toFixed(1)}" y2="${bby.toFixed(1)}" stroke="${RED}" stroke-width="1.3" stroke-dasharray="3 2"/>
          <line x1="${bbx.toFixed(1)}" y1="${bby.toFixed(1)}" x2="${stTx.toFixed(1)}" y2="${stTy.toFixed(1)}" stroke="${RED}" stroke-width="1.6"/>
          <path d="M ${xStart.toFixed(1)} ${bby.toFixed(1)} A ${rArc} ${rArc} 0 0 1 ${xEnd.toFixed(1)} ${yEnd.toFixed(1)}" fill="none" stroke="${RED}" stroke-width="1.7"/>
        `;
        break;
      }
      case 'headTube':
        redOverlay = redLine(htTx, htTy, htBx, htBy);
        break;
      case 'headTubeAngle': {
        const sgx = sx(m.steererGroundX);
        const rArc = 36;
        const xStart = sgx - rArc;
        const xEnd = sgx - Math.cos(m.hta) * rArc;
        const yEnd = gY - Math.sin(m.hta) * rArc;
        redOverlay = `
          <line x1="${htTx.toFixed(1)}" y1="${htTy.toFixed(1)}" x2="${sgx.toFixed(1)}" y2="${gY.toFixed(1)}" stroke="${RED}" stroke-width="1.5" stroke-dasharray="4 3"/>
          <line x1="${(sgx - rArc - 14).toFixed(1)}" y1="${gY.toFixed(1)}" x2="${sgx.toFixed(1)}" y2="${gY.toFixed(1)}" stroke="${RED}" stroke-width="1.3"/>
          <path d="M ${xStart.toFixed(1)} ${gY.toFixed(1)} A ${rArc} ${rArc} 0 0 1 ${xEnd.toFixed(1)} ${yEnd.toFixed(1)}" fill="none" stroke="${RED}" stroke-width="1.7"/>
        `;
        break;
      }
      case 'bbDrop':
        // A mixed-wheel reference axle is not identifiable from a bare OEM number.
        if (m.rFront !== m.rRear || !Number.isFinite(m.g.bbDrop) || Math.abs(Math.abs(m.ry - m.bbY) - Math.abs(m.g.bbDrop)) > 0.1) break;
        redOverlay = `
          <line x1="${rx.toFixed(1)}" y1="${ry.toFixed(1)}" x2="${fx.toFixed(1)}" y2="${ry.toFixed(1)}" stroke="${RED}" stroke-width="1.1" stroke-dasharray="4 3"/>
          ${redLine(bbx, ry, bbx, bby)}
        `;
        break;
      case 'bbHeight':
        if (m.hasOfficialBbHeight) redOverlay = redLine(bbx, gY, bbx, bby);
        break;
      case 'frontCenter':
        redOverlay = redLine(bbx, bby, fx, fy);
        break;
      case 'chainstay':
        redOverlay = redLine(rx, ry, bbx, bby);
        break;
      case 'wheelbase': {
        const yLine = gY + 14;
        redOverlay = `
          <line x1="${rx.toFixed(1)}" y1="${ry.toFixed(1)}" x2="${rx.toFixed(1)}" y2="${yLine.toFixed(1)}" stroke="${RED}" stroke-width="1" stroke-dasharray="2 2"/>
          <line x1="${fx.toFixed(1)}" y1="${fy.toFixed(1)}" x2="${fx.toFixed(1)}" y2="${yLine.toFixed(1)}" stroke="${RED}" stroke-width="1" stroke-dasharray="2 2"/>
          ${redLine(rx, yLine, fx, yLine)}
        `;
        break;
      }
      case 'rake': {
        const stAx = sx(m.steererAtAxleX);
        redOverlay = `
          <line x1="${htTx.toFixed(1)}" y1="${htTy.toFixed(1)}" x2="${stAx.toFixed(1)}" y2="${fy.toFixed(1)}" stroke="${RED}" stroke-width="1.3" stroke-dasharray="4 3"/>
          ${redLine(stAx, fy, fx, fy)}
        `;
        break;
      }
      case 'trail': {
        const sgx = sx(m.steererGroundX);
        redOverlay = `
          <line x1="${htTx.toFixed(1)}" y1="${htTy.toFixed(1)}" x2="${sgx.toFixed(1)}" y2="${gY.toFixed(1)}" stroke="${RED}" stroke-width="1.3" stroke-dasharray="4 3"/>
          <line x1="${fx.toFixed(1)}" y1="${fy.toFixed(1)}" x2="${fx.toFixed(1)}" y2="${gY.toFixed(1)}" stroke="${RED}" stroke-width="1.2" stroke-dasharray="3 2"/>
          ${redLine(fx, gY, sgx, gY)}
        `;
        break;
      }
      case 'standover': {
        if (!Number.isFinite(m.g.standover)) break;
        const sox = sx(m.soX), soy = sy(m.soY);
        redOverlay = redLine(sox, gY, sox, soy);
        break;
      }
      case 'stem':
      case 'handlebar': {
        const bx = sx(m.barX), by = sy(m.barY);
        redOverlay = `
          <line x1="${htTx.toFixed(1)}" y1="${htTy.toFixed(1)}" x2="${htTx.toFixed(1)}" y2="${(htTy - 7).toFixed(1)}" stroke="${RED}" stroke-width="1.6"/>
          ${redLine(htTx, htTy - 7, bx, by)}
          <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="4.5" fill="none" stroke="${RED}" stroke-width="1.6"/>
        `;
        break;
      }
      case 'crank': {
        const crPx = m.crankLen * sc;
        redOverlay = `
          <circle cx="${bbx.toFixed(1)}" cy="${bby.toFixed(1)}" r="${crPx.toFixed(1)}" fill="none" stroke="${RED}" stroke-width="1.3" stroke-dasharray="4 3"/>
          ${redLine(bbx, bby, bbx + crPx, bby)}
        `;
        break;
      }
      case 'wheels':
        redOverlay = `
          <circle cx="${rx.toFixed(1)}" cy="${ry.toFixed(1)}" r="${(m.rRear * sc).toFixed(1)}" fill="none" stroke="${RED}" stroke-width="1.7"/>
          <circle cx="${fx.toFixed(1)}" cy="${fy.toFixed(1)}" r="${(m.rFront * sc).toFixed(1)}" fill="none" stroke="${RED}" stroke-width="1.7"/>
          ${redLine(rx - m.rRear * sc, ry, rx + m.rRear * sc, ry, true)}
          ${redLine(fx - m.rFront * sc, fy, fx + m.rFront * sc, fy, true)}
        `;
        break;
      default:
        break;
    }

    return `
      <svg data-geo-alignment="${alignGround ? 'ground' : 'bb'}" viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" role="img" aria-label="車架幾何動態疊圖比較">
        <!-- Ground line -->
        <line x1="16" y1="${gY.toFixed(1)}" x2="${W - 16}" y2="${gY.toFixed(1)}" stroke="var(--border-strong)" stroke-width="1.2" stroke-dasharray="5 4"/>
        ${wireframes}
        ${redOverlay ? `<g data-geo-highlight="${key}">${redOverlay}</g>` : ''}
        <text x="16" y="18" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700" fill="${RED}">
          ● ${redOverlay ? `紅線：${key.toUpperCase()}` : `${key.toUpperCase()} 無可標示的尺寸基準`}（${alignGround ? '地面對齊' : '五通對齊'}）
        </text>
      </svg>
    `;
  }

  // =========================================================================
  // Ride Feel Analysis (99spokes Feel.png — Rider Position & Terrain Violins)
  // =========================================================================
  // Same verified input and formula for detail and comparison. Cohorts may differ.
  function computeRideFeel(bike, size) {
    const g=bike.geometry?.[size]||{}, specs=bike.summarySpecs||{};
    const valid=v=>Number.isFinite(v)&&v>0;
    if(!valid(g.stack)||!valid(g.reach))return null;
    const fixedTravel=value=>Number(String(value??'').match(/^\s*(\d+(?:\.\d+)?)\s*(?:mm)?\s*$/i)?.[1]);
    const hardtail=/\bhardtail\b|硬尾/i.test(String(specs.suspension||bike.subcategory||''));
    const rigid=/\brigid\b|硬叉/i.test(String(specs.suspension||''));
    const f=valid(g.frontTravel)?g.frontTravel:rigid?0:fixedTravel(specs.frontTravel);
    const r=valid(g.rearTravel)?g.rearTravel:hardtail||rigid?0:fixedTravel(specs.rearTravel);
    const sr=g.stack/g.reach;
    const clamp=(x,max)=>Math.max(6,Math.min(max,x));
    const road=bike.category==='road',urban=bike.category==='urban-ebike';
    const pos=clamp(road?95-((sr-1.34)/.28)*45:urban?48-((sr-1.42)/.45)*38:
      72-((sr-1.28)/.25)*28-(valid(f)?Math.max(0,(f-110)/70)*16:0),94);
    let ter=null;
    if(valid(g.headTubeAngle)){
      if(road)ter=clamp(8+Math.max(0,(73.5-g.headTubeAngle)*4),96);
      else if(urban&&Number.isFinite(f)&&(valid(bike.stockTireWidthMm)||bike.detailedSpecs?.tires)){
        const wide=bike.stockTireWidthMm>=57||/\b(?:4\.0|2\.4|2\.35|2\.25)\b/.test(bike.detailedSpecs?.tires||'');
        ter=clamp(18+Math.min(20,f*.2)+(wide?14:0),96);
      }else if(!urban&&Number.isFinite(f)&&Number.isFinite(r)){
        ter=clamp(46+(((f+r)/2-90)/90)*44+Math.max(0,(68-g.headTubeAngle)*1.4),96);
      }
    }
    return {pos,ter,frontTravel:Number.isFinite(f)?f:null,rearTravel:Number.isFinite(r)?r:null};
  }

  function buildViolinTrackSvg(label, leftLbl, rightLbl, valuesPool, comparedPoints) {
    const W = 720;
    const H = 96;
    const padX = 28;
    const midY = 48;
    const trackW = W - padX * 2;
    const xOf = v => padX + (v / 100) * trackW;

    // 99spokes vertical-tick kernel density violin (Gaussian KDE across 120 bins)
    const bins = 120;
    const sigma = 4.2;
    const densities = [];
    let maxD = 0.001;
    for (let i = 0; i <= bins; i++) {
      const xVal = (i / bins) * 100;
      let d = 0;
      for (const v of valuesPool) {
        const diff = (xVal - v) / sigma;
        d += Math.exp(-0.5 * diff * diff);
      }
      densities.push({ xVal, d });
      if (d > maxD) maxD = d;
    }

    const ticksSvg = densities.map(pt => {
      const halfH = (pt.d / maxD) * 20;
      if (halfH < 0.8) return '';
      const x = xOf(pt.xVal).toFixed(1);
      return `<line x1="${x}" y1="${(midY - halfH).toFixed(1)}" x2="${x}" y2="${(midY + halfH).toFixed(1)}" stroke="var(--text-muted)" stroke-width="1.2" opacity="0.35"/>`;
    }).join('');

    const dotsSvg = comparedPoints.map(pt => {
      const cx = xOf(pt.val).toFixed(1);
      return `
        <g>
          <circle cx="${cx}" cy="${midY}" r="7.5" fill="${pt.col}" stroke="var(--bg-surface)" stroke-width="2"/>
        </g>
      `;
    }).join('');

    return `
      <div class="feel-track-card">
        <div class="feel-track-title">${label}</div>
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" role="img" aria-label="${label}">
          <line x1="${padX}" y1="${midY}" x2="${W - padX}" y2="${midY}" stroke="var(--border-strong)" stroke-width="1.2"/>
          ${ticksSvg}
          ${dotsSvg}
          <text x="${padX}" y="${H - 8}" font-size="12" fill="var(--text-secondary)">${leftLbl}</text>
          <text x="${W - padX}" y="${H - 8}" text-anchor="end" font-size="12" fill="var(--text-secondary)">${rightLbl}</text>
        </svg>
      </div>
    `;
  }

  function buildRideFeelSection(comparedBikes, allBikes, options={}) {
    const cats = new Set(comparedBikes.map(b => b.category));
    const pool = cats.size === 1 ? allBikes.filter(b => cats.has(b.category)) : allBikes;
    const catName = cats.size === 1 ? getCategoryLabel(comparedBikes[0].category) : '市售車款';

    const poolFeels=(options.pool||pool).map(b=>computeRideFeel(b,options.size||getDefaultSize(b))).filter(Boolean);
    const cmpFeels=comparedBikes.map((bike,idx)=>{
      const f=computeRideFeel(bike,getSelectedSize(bike));
      return f ? {bike,col:SLOT_COLORS[idx],...f}:null;
    }).filter(Boolean);
    if(!cmpFeels.length)return '<p class="market-archive-notice">幾何或避震資料不足，未計算騎乘體感。</p>';
    const track=(key,title,left,right)=>{
      const points=cmpFeels.filter(f=>Number.isFinite(f[key])).map(f=>({val:f[key],col:f.col}));
      return points.length ? buildViolinTrackSvg(title,left,right,poolFeels.map(f=>f[key]).filter(Number.isFinite),points) : '';
    };
    return `
      <div class="surface surface-pad" style="margin-bottom:22px;">
        <div style="text-align:center;margin-bottom:14px;">
          <div class="section-kicker">RIDE FEEL</div>
          <h3 style="margin:0;font-size:1.3rem;">騎乘體感定位 (Ride Feel)</h3>
          <div style="font-size:0.82rem;color:var(--text-secondary);margin-top:3px;">${"依所選尺碼的已知資料推估，不是實騎舒適度分數。"}</div>
        </div>
        <div class="feel-tracks-wrap">
          ${track('pos','Rider Position 騎乘姿勢','relaxed（直立舒適）','aggressive（前傾競技）')}
          ${track('ter','Terrain 地形取向','smooth（平整公路）','rugged（重度越野）')}
        </div>
        <div class="hm-legend" style="justify-content:center;margin-top:14px;">
          ${cmpFeels.map(f => `
            <span class="hm-legend-item"><span class="slot-dot" style="background:${f.col};"></span> ${f.bike.brand} ${f.bike.model}</span>
          `).join('')}
          <span class="hm-legend-item"><span class="feel-violin-icon">|||</span> 其他 ${catName} 分佈（${options.size?'同尺碼標示':'各車預設尺碼'}）</span>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // Gear Range Comparison (99spokes GearRange.png — Lowest vs Highest Speed)
  // =========================================================================
  // Only parse dedicated drive fields. Lengths and groupset model numbers are not teeth.
  function readChainrings(crank) {
    if (/(?:\blinks?\b|鏈節|鏈條長度|chain length)/i.test(crank)) return [];
    const found = new Set();
    const rest = crank.replace(/\b(\d{2})\s*([/×x-])\s*(\d{2})(\s*T)?\b(?!\s*mm\b)/gi, (text,a,sep,b,t)=>{
      if (!t && sep!=='/') return text;
      if (Number(a)<=Number(b) || Number(b)<18 || Number(a)>65) {
        found.add('invalid');
        return ' ';
      }
      found.add(a+'/'+b);
      return ' ';
    });
    for(const m of rest.matchAll(/\b(\d{2})\s*T\b/gi)) found.add(m[1]);
    return found.size===1 && !found.has('invalid') ? [...found][0].split('/').map(Number) : [];
  }

  // A wheel-only drawing radius cannot stand in for the selected rear tyre.
  function rearTireDiameterMm(bike,size) {
    const g=bike.geometry?.[size];
    if (!g) return null;
    const label=String(g.wheels||bike.summarySpecs?.wheelSize||'').replace(/&quot;|["″]/g,'').trim();
    const wheel=label.match(/^(?:MX\s*\()?(?:29\s*[/／]\s*)?(700c|650b|29|27\.5|26)(?:\)|\s+(?:MX|Mullet|in))?$/i);
    if(!wheel)return null;
    const seat={'700c':622,'650b':584,'29':622,'27.5':584,'26':559}[wheel[1].toLowerCase()];
    const raw=String(g.rearTire||bike.detailedSpecs?.tires||'').replace(/&quot;|″|''/g,'"');
    if (/(?:Europe\/UK|\b(?:XXS|XS|S|M|L|XL|XXL)\s*(?:[:：]|[/–-]\s*(?:XXS|XS|S|M|L|XL|XXL)\b)|size split|alternat(?:e|ive))/i.test(raw))return null;
    const parts=raw.split(/(?:\brear\b|\(R\)|後(?:輪|胎)?)[：:]?/i);
    if(parts.length>2 || (parts.length===1 && /(?:\bfront\b|\(F\)|前輪|前胎)/i.test(raw)))return null;
    const suffix=raw.match(/(?:\(F\)|\bfront)\s*[/／]\s*(.+?)\s*(?:\(R\)|\brear)\s*$/i);
    const tire=suffix ? suffix[1] : parts[parts.length-1];
    const widths=new Set();
    const add=(rim,w)=>{
      // On a confirmed 29 / 27.5 mixed build, ignore the explicitly larger front tyre.
      if(rim===622 && seat===584 && /29\s*[/／]\s*27\.5/i.test(label) && parts.length===1)return;
      widths.add(rim===seat && w>=18 && w<=125 ? w : null);
    };
    for(const m of tire.matchAll(/\b(\d{2,3})\s*[-–]\s*(559|584|622)\b/g))add(+m[2],+m[1]);
    for(const m of tire.matchAll(/\b(700c?|650b)\s*[x×]\s*(\d{2})(?:c|mm)?\b/gi))add(m[1][0]==='7'?622:584,+m[2]);
    for(const m of tire.matchAll(/\b(29|27\.5|26)"?\s*[x×]\s*(\d\.\d{1,2})\b/gi))add({'29':622,'27.5':584,'26':559}[m[1]],+m[2]*25.4);
    if(!widths.size && !/^700c$/i.test(wheel[1]) && !/[x×]\s*\d/i.test(tire)){
      for(const m of tire.matchAll(/(?:^|\s)([1-4]\.\d{1,2})(?=\s|"|$)/g))add(seat,+m[1]*25.4);
    }
    if(!widths.size && /^700c$/i.test(wheel[1]) && !/tubes?|clearance|[x×/／]\s*\d/i.test(tire)){
      for(const m of tire.matchAll(/(?:^|\s)(\d{2})(?:mm|c)\b/gi))add(seat,+m[1]);
    }
    const width=g.stockTireWidthMm??bike.stockTireWidthMm;
    if(Number.isFinite(width))add(seat,width);
    if(widths.size!==1||widths.has(null))return null;
    return seat+2*[...widths][0];
  }


  function computeGearRange(bike, size) {
    const d=bike.detailedSpecs||{};
    const teeth=n=>Number.isInteger(n)&&n>=9&&n<=80;
    const gear=bike.gearing||{},spec={...gear,...gear.bySize?.[size]};
    const rings=Array.isArray(spec.chainrings)?spec.chainrings:readChainrings(String(d.crank||''));
    if(!rings.length||!rings.every(teeth))return null;
    const rawCassette=String(d.cassette||'');
    const cas=/(?:\blinks?\b|鏈節|鏈條長度|chain length)/i.test(rawCassette)?'':rawCassette;
    const ranges=[...new Set([...cas.matchAll(/\b(9|10|11|12|13)\s*[–—/-]\s*(\d{2})(?:\s*T)?\b(?!\s*mm\b)/gi)].map(m=>m[1]+'-'+m[2]))];
    const cogs=Array.isArray(spec.cassette)?spec.cassette:ranges.length===1?ranges[0].split('-').map(Number):null;
    let min,max,hubMin=1,hubMax=1;
    if(cogs?.length>=2&&cogs.every(teeth)&&Math.min(...cogs)<Math.max(...cogs)){
      min=Math.min(...cogs);max=Math.max(...cogs);
    }else if(teeth(spec.rearSprocket)&&(spec.direct===true||
      Array.isArray(spec.hubRatios)&&spec.hubRatios.length===2&&spec.hubRatios.every(n=>Number.isFinite(n)&&n>0))){
      min=max=spec.rearSprocket;
      if(spec.direct!==true){hubMin=Math.min(...spec.hubRatios);hubMax=Math.max(...spec.hubRatios);}
    }else return null;
    const frontMin=Math.min(...rings),frontMax=Math.max(...rings);
    const lowRatio=frontMin/max*hubMin,highRatio=frontMax/min*hubMax;
    const detailLabel=(frontMin===frontMax?frontMax:frontMax+'/'+frontMin)+'T × '+(min===max?min:min+'–'+max)+'T';
    const diameter=rearTireDiameterMm(bike,size);
    const measured=Number.isFinite(spec.rolloutMm)&&spec.rolloutMm>=1000&&spec.rolloutMm<=3000;
    const rollout=measured?spec.rolloutMm:diameter?Math.PI*diameter:null;
    const speed=ratio=>rollout===null?null:ratio*rollout*90*60/1e6;
    return {lowRatio,highRatio,lowKmh:speed(lowRatio),highKmh:speed(highRatio),measured,diameter,rangePct:Math.round(highRatio/lowRatio*100),detailLabel};
  }

  function buildGearRangeSection(comparedBikes) {
    const items=comparedBikes.map((bike,idx)=>{
      const size=getSelectedSize(bike);
      return {bike,size,col:SLOT_COLORS[idx],result:computeGearRange(bike,size)};
    });
    if(!items.some(i=>i.result))return '<p class="market-archive-notice">原廠齒數資料不足，未估算齒比或速度。</p>';
    const maxScale=Math.max(66,Math.ceil(Math.max(0,...items.map(i=>i.result?.highKmh??0))/5)*5+4);

    return `
      <div class="surface surface-pad" style="margin-bottom:22px;">
        <div style="text-align:center;margin-bottom:18px;">
          <div class="section-kicker">GEAR RANGE</div>
          <h3 style="margin:0;font-size:1.3rem;">齒比與巡航速域範圍 (Gear Range)</h3>
          <div style="font-size:0.82rem;color:var(--text-secondary);margin-top:3px;">以所選尺碼的原廠後胎名目直徑估算 90 rpm 車速。缺後胎尺寸時只列齒比。</div>
        </div>

        <div class="gear-range-layout">
          <div class="gear-range-edge">
            <div class="gear-edge-icon" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M6 15l4-5 3 3 2-2 3 4H6z" fill="currentColor" opacity="0.2"></path>
                <path d="M7 10l3-3m0 0h-2.5M10 7v2.5"></path>
              </svg>
            </div>
            <div class="gear-edge-title">Lowest gear</div>
            <div class="gear-edge-sub">(climbing 爬坡)</div>
          </div>

          <div class="gear-range-bars">
            ${items.map(({bike,size,col,result}) => {
              const title=h(bike.brand+' '+bike.model+(size ? ' · '+size : ''));
              if(!result)return `<div class="gear-bar-item" data-gear-bike="${h(bike.id)}"><div class="gear-bar-foot"><strong>${title}</strong><span>齒數未核實</span></div></div>`;
              const it={col,...result};
              const ratio=it.lowRatio.toFixed(2)+'–'+it.highRatio.toFixed(2)+':1';
              if(it.highKmh===null)return `<div class="gear-bar-item" data-gear-bike="${h(bike.id)}"><div class="gear-bar-foot"><strong>${title}</strong><span>${it.detailLabel} · 齒比範圍 ${it.rangePct}%</span><span>${ratio} · 後輪周長未核實</span></div></div>`;
              const leftPct = Math.max(2, Math.min(92, (it.lowKmh / maxScale) * 100));
              const rightPct = Math.max(leftPct + 2.5, Math.min(99, (it.highKmh / maxScale) * 100));
              const widthPct = rightPct - leftPct;
              return `
                <div class="gear-bar-item" data-gear-bike="${h(bike.id)}">
                  <div class="gear-bar-labels">
                    <span class="mono" style="font-size:0.74rem;color:var(--text-muted);">${it.detailLabel} · 齒比範圍 ${it.rangePct}%</span>
                    <span class="mono" style="font-size:0.8rem;font-weight:700;color:var(--text-primary);">${it.measured ? "" : "約 "}${Math.round(it.highKmh)} km/h</span>
                  </div>
                  <div class="gear-track">
                    <div class="gear-fill" style="left:${leftPct.toFixed(1)}%;width:${widthPct.toFixed(1)}%;background:${it.col};"></div>
                  </div>
                  <div class="gear-bar-foot">
                    <span style="font-weight:700;font-size:0.82rem;color:var(--text-primary);">${title}</span>
                    <span class="mono" style="font-size:0.74rem;color:var(--text-muted);">${it.measured?"實測周長":"後胎 Ø"+Math.round(it.diameter)+" mm"} · 低檔約 ${it.lowKmh.toFixed(1)} km/h · ${ratio}</span>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <div class="gear-range-edge">
            <div class="gear-edge-icon" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M6 15l4-5 3 3 2-2 3 4H6z" fill="currentColor" opacity="0.2"></path>
                <path d="M14 7l3 3m0 0h-2.5M17 10V7.5"></path>
              </svg>
            </div>
            <div class="gear-edge-title">Highest gear</div>
            <div class="gear-edge-sub">(high gear 高檔)</div>
          </div>
        </div>
      </div>
    `;
  }

  function buildGeoDeltaReadout(comparedBikes, key, label, unit) {
    const vals = comparedBikes.map(b => {
      const sz = getSelectedSize(b);
      const g = (b.geometry && b.geometry[sz]) || {};
      if (key === 'stackReach') {
        return g.stack && g.reach ? +(g.stack / g.reach).toFixed(2) : null;
      }
      return g[key] != null ? g[key] : null;
    });
    const baseVal = typeof vals[0] === 'number' ? vals[0] : null;

    return `
      <div class="geo-delta-box">
        <div class="geo-delta-title">目前檢視參數：<strong>${label}</strong>（滑鼠移過右側表格可切換）</div>
        <div class="geo-delta-list">
          ${comparedBikes.map((b, idx) => {
            const v = vals[idx];
            const sz = getSelectedSize(b);
            let deltaStr = '';
            if (idx > 0 && typeof v === 'number' && baseVal !== null) {
              const d = +(v - baseVal).toFixed(1);
              deltaStr = d === 0 ? ' (同 #1)' : ` (${d > 0 ? '+' : ''}${d}${unit})`;
            }
            return `
              <div class="geo-delta-row">
                <span class="geo-delta-name"><span class="slot-dot" style="background:${SLOT_COLORS[idx]};"></span> ${b.brand} ${b.model} <span class="mono" style="opacity:0.7;">[${sz}]</span></span>
                <span class="mono"><strong>${v != null ? v + unit : '—'}</strong><span style="color:var(--text-muted);font-size:0.75rem;">${deltaStr}</span></span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  // =========================================================================
  // BROWSE VIEW (99spokes Catalog + Unicorn Add to Compare)
  // =========================================================================
  const F = window.BIKE_MARKET_FILTERS;
  function bindFilterPanel(container, rows) {
    const modal=container.querySelector('#market-filter-dialog');
    const form=modal.querySelector('form'), body=modal.querySelector('.market-advanced-body');
    const heading=modal.querySelector('h3'), info=modal.querySelector('.market-filter-info');
    let activeGroup=null, draft={}, trigger=null;
    const numberInput=(k,label,placeholder,min,max,step=1)=>
      `<label>${label}<input class="market-select" name="${k}" type="number" inputmode="${step<1?'decimal':'numeric'}" min="${min}" max="${max}" step="${step}" value="${h(draft[k]??'')}" placeholder="${placeholder}"></label>`;
    const pair=(a,b,label,unit,min,max)=>`<fieldset><legend>${label} (${unit})</legend><div class="market-number-pair">${numberInput(a,'下限','不限',min,max)}${numberInput(b,'上限','不限',min,max)}</div></fieldset>`;
    function refreshCount() {
      const n=rows.filter(b=>F.match(b,draft)).length;
      info.textContent=`符合 ${n} 台`;
    }
    let priceDomain=null;
    function updatePrice() {
      const chart=body.querySelector('.market-price-selector');
      if(!chart || !priceDomain)return;
      const {lo,hi}=priceDomain;
      const low=Math.max(lo,Math.min(hi,draft.priceMin??lo));
      const high=Math.max(lo,Math.min(hi,draft.priceMax??hi));
      const pos=x=>100*(x-lo)/(hi-lo);
      chart.style.setProperty('--price-low',pos(low)+'%');
      chart.style.setProperty('--price-high',pos(high)+'%');
      for(const input of chart.querySelectorAll('[data-range]')){
        const lowHandle=input.dataset.range==='priceMin';
        input.value=lowHandle?low:high;
        input.setAttribute('aria-valuetext','USD '+Number(input.value).toLocaleString());
      }
      chart.querySelectorAll('.market-price-bars span').forEach((bar,i)=>{
        const active=priceDomain.buckets[i]?.some(p=>p>=(draft.priceMin??lo)&&p<=(draft.priceMax??hi));
        bar.classList.toggle('in-range',!!active);
      });
    }
    function onPriceSlide(key,value){
      if(!priceDomain)return;
      const {lo,hi}=priceDomain;
      const other=key==='priceMin'?(draft.priceMax??hi):(draft.priceMin??lo);
      const v=key==='priceMin'?Math.min(value,other):Math.max(value,other);
      draft[key]=v===(key==='priceMin'?lo:hi)?null:v;
      form.elements[key].value=draft[key]??'';
      updatePrice();refreshCount();
    }
    const syncViewport=()=>{
      if(!modal.open)return;
      const vv=window.visualViewport;
      if(!vv)return;
      modal.style.setProperty('--market-visible-height',Math.floor(vv.height)+'px');
      modal.style.setProperty('--market-keyboard',Math.max(0,document.documentElement.clientHeight-vv.height-vv.offsetTop)+'px');
    };
    function draw() {
      heading.textContent=F.groups.find(g=>g.key===activeGroup).label;
      if(activeGroup==='price'){
        const selected={...draft};delete selected.priceMin;delete selected.priceMax;
        const pool=rows.filter(b=>F.match(b,selected));
        const quotes=pool.map(F.usdQuote).filter(Boolean);
        const history=quotes.filter(q=>q.status==='historical').length;
        const launch=quotes.filter(q=>q.status==='launch').length;
        const missing=pool.filter(b=>!b.priceDisplay&&b.priceUsd==null).length;
        const buckets=[];
        const H=F.histogram(quotes.map(q=>q.amount),34,buckets);
        const lo=Math.floor(H.lo/50)*50,hi=Math.max(lo+50,Math.ceil(H.hi/50)*50);
        priceDomain=H.total?{lo,hi,buckets}:null;
        const controls=H.total?`<div class="market-price-selector">
          <div class="market-price-bars" aria-hidden="true">${H.b.map(n=>`<span data-count="${n}" style="--bar:${Math.max(3,100*n/Math.max(...H.b,1))}%"></span>`).join('')}</div>
          <div class="market-price-track" data-price-track aria-label="USD 價格區間">
            <div class="market-price-rail" aria-hidden="true"></div>
            <input type="range" min="${lo}" max="${hi}" step="1" data-range="priceMin" aria-label="最低 USD 價格滑桿">
            <input type="range" min="${lo}" max="${hi}" step="1" data-range="priceMax" aria-label="最高 USD 價格滑桿">
          </div></div>`:'<p class="market-advanced-note">這批沒有可篩選的 USD 報價。</p>';
        body.innerHTML=`<p class="market-advanced-note market-price-unit">USD 報價 ${H.total}／${pool.length} 台（含歷史 ${history}、上市 ${launch}）</p>
          <p class="market-advanced-note">排除外幣、換算、區間、多價或待核實 ${pool.length-H.total-missing} 台，缺價 ${missing} 台。</p>${controls}
          <div class="market-price-values">
          <input class="market-select" type="number" name="priceMin" aria-label="最低價格（USD）" inputmode="numeric" min="0" step="1" value="${h(draft.priceMin??'')}" placeholder="${H.total?lo.toLocaleString():'不限'}">
          <span aria-hidden="true">–</span>
          <input class="market-select" type="number" name="priceMax" aria-label="最高價格（USD）" inputmode="numeric" min="0" step="1" value="${h(draft.priceMax??'')}" placeholder="${H.total?hi.toLocaleString()+'+':'不限'}">
        </div>`;
        updatePrice();
        const track=body.querySelector('[data-price-track]');
        track?.addEventListener('pointerdown',e=>{
          if(e.target.matches('input')||e.button!==0)return;
          const r=track.getBoundingClientRect();
          const x=Math.max(0,Math.min(1,(e.clientX-r.left-12)/Math.max(1,r.width-24)));
          const v=Math.round((lo+x*(hi-lo))/50)*50;
          const min=draft.priceMin??lo,max=draft.priceMax??hi;
          const key=Math.abs(v-min)<=Math.abs(max-v)?'priceMin':'priceMax';
          onPriceSlide(key,Math.max(lo,Math.min(hi,v)));
          track.querySelector(`[data-range="${key}"]`)?.focus({preventScroll:true});
        });
      }else if(activeGroup==='fit'){
        body.innerHTML=`<p class="market-advanced-note">身高、Stack、Reach 必須由同一個原廠尺碼符合。缺原廠身高表的車款不納入身高篩選。</p>
          <fieldset><legend>騎士身高</legend><div class="market-number-pair">${numberInput('height','身高（cm）','例：178',100,230)}</div></fieldset>
          ${pair('stackMin','stackMax','Stack 堆高','mm',250,1200)}
          ${pair('reachMin','reachMax','Reach 前伸量','mm',150,950)}`;
      }else{
        body.innerHTML=(activeGroup==='transmission'?'<p class="market-advanced-note">僅篩選有明確傳動規格的車款。</p>':'')+(F.fieldsByGroup[activeGroup]||[]).map(key=>{
          const options=F.counts(rows,draft,key);
          return `<fieldset><legend>${F.facetNames[key]}</legend><div class="market-facet-options">
            ${options.length?options.map(([v,n])=>`<label><input type="checkbox" data-facet="${key}" value="${h(v)}" ${draft[key]?.includes(v)?'checked':''}><span>${h(v)} <small>${n}</small></span></label>`).join(''):'<p class="market-advanced-note">目前沒有可核對的選項。</p>'}
          </div></fieldset>`;
        }).join('');
      }
      refreshCount();
    }
    container.querySelectorAll('[data-filter-group]').forEach(btn=>btn.addEventListener('click',()=>{
      activeGroup=btn.dataset.filterGroup;trigger=btn;draft=structuredClone(uiState.facets);draw();
      modal.showModal();
      syncViewport();
      window.visualViewport?.addEventListener('resize',syncViewport);
      window.visualViewport?.addEventListener('scroll',syncViewport);
    }));
    form.addEventListener('input',e=>{
      const x=e.target;
      if(x.dataset.facet){
        const selected=new Set(draft[x.dataset.facet]||[]);
        x.checked?selected.add(x.value):selected.delete(x.value);
        draft[x.dataset.facet]=[...selected];
      }else if(x.dataset.range){
        onPriceSlide(x.dataset.range,Number(x.value));return;
      }else if(x.type==='number' && x.name){
        draft[x.name]=x.value===''?null:x.valueAsNumber;
        if(activeGroup==='price')updatePrice();
      }
      refreshCount();
    });
    modal.querySelector('[data-filter-close]').addEventListener('click',()=>modal.close());
    modal.addEventListener('click',e=>{if(e.target===modal)modal.close();});
    modal.addEventListener('close',()=>{
      window.visualViewport?.removeEventListener('resize',syncViewport);
      window.visualViewport?.removeEventListener('scroll',syncViewport);
      if(trigger?.isConnected)trigger.focus({preventScroll:true});
    });
    modal.querySelector('[data-filter-clear]').addEventListener('click',()=>{
      for(const k of [...(F.fieldsByGroup[activeGroup]||[]),...(F.fieldSet[activeGroup]||[])])delete draft[k];draw();
    });
    form.addEventListener('submit',e=>{
      e.preventDefault();
      for(const [l,r] of [['priceMin','priceMax'],['stackMin','stackMax'],['reachMin','reachMax']]){
        if(draft[l]!=null&&draft[r]!=null&&draft[l]>draft[r]){
          info.textContent='下限不能大於上限。';form.elements[l]?.focus();return;
        }
      }
      if(activeGroup==='fit')uiState.selectedSizes={};
      uiState.facets=draft;uiState.page=1;modal.close();render(container);
      container.querySelector(`[data-filter-group="${activeGroup}"]`)?.focus({preventScroll:true});
    });
    container.querySelector('[data-market-clear-all]').addEventListener('click',e=>{
      uiState.facets={};uiState.selectedSizes={};uiState.page=1;render(container);
    });
  }

  // Product details are independent of the comparison basket.
  let detailId = null;
  let resumeList = null;
  let wiredRoute = false;
  const bikeURL = (id) => {
    const u = new URL(location.href);
    u.searchParams.delete('focus');
    if(id) u.searchParams.set('bike',id);
    else u.searchParams.delete('bike');
    return u.pathname + u.search + u.hash;
  };
  const safeURL = (s) => {
    if (!String(s??'').trim()) return '';
    try { const u = new URL(s,document.baseURI); return ['http:','https:'].includes(u.protocol) ? u.href : ''; }
    catch (_) { return ''; }
  };
  function goToCompare(container) {
    if(!uiState.compareIds.length) return;
    if(detailId){
      history.replaceState(history.state,'',bikeURL(null));
      detailId=null;
    }
    uiState.mode='compare';
    render(container);
    scrollTo(0,0);
  }
  function openDetail(id,container) {
    if(!getBikeById(id))return;
    resumeList={scroll:window.scrollY, id};
    history.pushState({...history.state,bdgFromList:true},'',bikeURL(id));
    detailId=id;
    uiState.mode='detail';
    render(container);
    window.scrollTo(0,0);
    container.querySelector('#market-bike-title')?.focus({preventScroll:true});
  }
  function restoreList(container) {
    detailId=null;
    uiState.mode='browse';
    document.title='參考市售產品 | BikeDesignGuideLine';
    render(container);
    if(resumeList){
      const link=[...container.querySelectorAll('[data-open-bike]')].find(a=>a.dataset.openBike===resumeList.id);
      link?.focus({preventScroll:true});
      window.scrollTo(0,resumeList.scroll);
    }else window.scrollTo(0,0);
  }
  function wireDetailRoute(container,focusId) {
    if(!wiredRoute){
      wiredRoute=true;
      const topbar=document.querySelector('.topbar');
      if(topbar&&typeof ResizeObserver==='function'){
        const observer=new ResizeObserver(()=>container.style.setProperty('--bdg-detail-top',topbar.getBoundingClientRect().height+'px'));
        observer.observe(topbar);
      }
      const url=new URL(location.href);
      detailId=url.searchParams.get('bike') || focusId || url.searchParams.get('focus');
      if(getBikeById(detailId)){
        uiState.mode='detail';
        if(url.searchParams.has('focus'))history.replaceState(history.state,'',bikeURL(detailId));
      }else if(detailId) {
        detailId=null;
        history.replaceState(history.state,'',bikeURL(null));
      }
      window.addEventListener('popstate',()=>{
        const id=new URL(location.href).searchParams.get('bike');
        if(id&&getBikeById(id)){
          detailId=id;uiState.mode='detail';render(container);window.scrollTo(0,0);
          container.querySelector('#market-bike-title')?.focus({preventScroll:true});
        }else restoreList(container);
      });
    }else if(focusId&&getBikeById(focusId))openDetail(focusId,container);
  }
  const detailTerm = (label,value) => '<div><dt>'+h(label)+'</dt><dd>'+h(value)+'</dd></div>';
  const available = value => ['string','number'].includes(typeof value) && String(value).trim() && !/^(?:—|-|未查得|未公布|n\/a)$/i.test(String(value).trim());
  // Single-bike insight cards use recorded inputs only, never the generic comparison defaults.
  function detailPricePoint(b) {
    const label=String(b.priceDisplay||'').trim().replace(/^(EUR\s*€|GBP\s*£)\s*/i, p=>p.includes('€')?'€':'£');
    if (/約|換算|equiv|approx|converted|estimat/i.test(label)) return null;
    if (label) {
      const m=label.match(/^(US\$|USD\s*\$?|€|EUR\s*|£|GBP\s*|\$)\s*(\d+(?:,\d{3})*(?:\.\d+)?)/i);
      if(!m||/^\s*[-–—~至]\s*(?:[$€£]|\d)/.test(label.slice(m[0].length)))return null;
      const currency=m[1].includes('€')||/^eur/i.test(m[1])?'EUR':m[1].includes('£')||/^gbp/i.test(m[1])?'GBP':'USD';
      const value=Number(m[2].replace(/,/g,''));
      const otherSameCurrency=[...label.slice(m[0].length).matchAll(currency==='EUR'?/\/\s*(?:EUR\s*)?€\s*(\d+(?:,\d{3})*(?:\.\d+)?)/gi:currency==='GBP'?/\/\s*(?:GBP\s*)?£\s*(\d+(?:,\d{3})*(?:\.\d+)?)/gi:/\/\s*(?:US\$|USD\s*\$?)\s*(\d+(?:,\d{3})*(?:\.\d+)?)/gi)];
      if(otherSameCurrency.some(q=>Number(q[1].replace(/,/g,''))!==value))return null;
      if(currency==='USD'&&F.usdAmount(b)!==value)return null;
      return value>0?{value,currency}:null;
    }
    return null;
  }

  const detailPlotCache=new Map();
  function detailMarketPoints(category) {
    if(!detailPlotCache.has(category)){
      const list=(window.BIKE_GUIDE_DATA.marketBikes||[]).filter(b=>b.category===category&&Number.isFinite(b.specLevel)&&b.specLevel>=1&&b.specLevel<=10)
        .flatMap(b=>{const price=detailPricePoint(b);return price?[{bike:b,...price}]:[];});
      detailPlotCache.set(category,list);
    }
    return detailPlotCache.get(category);
  }

  function detailHeatmap(b) {
    const point=detailPricePoint(b), all=detailMarketPoints(b.category);
    const categoryTotal=(window.BIKE_GUIDE_DATA.marketBikes||[]).filter(row=>row.category===b.category).length;
    const currencies=['USD','EUR','GBP'];
    const counts=Object.fromEntries(currencies.map(c=>[c,all.filter(x=>x.currency===c).length]));
    const currency=(point&&counts[point.currency]>0)?point.currency:currencies.reduce((best,c)=>counts[c]>counts[best]?c:best,'USD');
    const priced=all.filter(x=>x.currency===currency);
    const focus=priced.find(x=>x.bike.id===b.id);
    const pool=priced.map(x=>archiveSafe(x.bike));
    const byId=new Map(priced.map(x=>[x.bike.id,x.value]));
    const miss=focus?'':!Number.isFinite(b.specLevel)?'本車尚未評級，圖上不標本車。':!point?'本車缺可核對的原幣售價，未標點。':'本車沒有這張圖的同幣別資料，未標點。';
    return `<div class="surface surface-pad" data-detail-heatmap="${currency}" data-detail-market-count="${pool.length}">
        <div class="section-kicker">SPEC LEVEL HEATMAP</div>
        <h3 style="margin:0;font-size:1.25rem;">等級熱力圖 (Spec Level vs. Price)</h3>
        <p class="bdg-bike-muted">${h(getCategoryLabel(b.category))} · ${currency} · 已繪 ${pool.length}／同類 ${categoryTotal} 筆（同幣別、有售價且已評級）</p>
        ${pool.length?buildSpecHeatmapSvg([archiveSafe(b)],pool,{currency,poolOverride:pool,priceOf:b=>byId.get(b.id),tipId:'detail-hm-tooltip',detail:true}):'<p class="bdg-bike-muted">同類車缺可核對的原幣價格及評級，未繪圖。</p>'}
        <div class="hm-legend">
          ${focus?`<span class="hm-legend-item bdg-detail-plot-key"><span class="slot-dot" style="background:${SLOT_COLORS[0]}"></span>${h(b.brand+' '+b.model)} · ${currency} ${focus.value.toLocaleString()} · ${b.specLevel.toFixed(1)}</span>`:`<span>${miss}</span>`}
          ${pool.length?'<span class="hm-legend-item"><span class="slot-dot" style="background:var(--text-muted);opacity:.45"></span> 同車種背景</span>':''}
        </div>
      </div>`;
  }

  function detailRideFeel(b,size) {
    const selected=archiveSafe(b);
    const pool=getBikes().filter(p=>p.category===b.category&&p.geometry?.[size]&&p.id!==b.id);
    const g=b.geometry?.[size]||{};
    const knownNumber=x=>Number.isFinite(x)&&x>0;
    const charts=computeRideFeel(selected,size);
    const summary=[knownNumber(g.stack)&&knownNumber(g.reach)?'Stack / Reach '+(g.stack/g.reach).toFixed(2):null,
      knownNumber(g.headTubeAngle)?'頭管角 '+g.headTubeAngle+'°':null,
      knownNumber(g.wheelbase)?'軸距 '+Math.round(g.wheelbase)+' mm':null,
      Number.isFinite(charts?.rearTravel)?'後行程 '+charts.rearTravel+' mm':null].filter(Boolean);
    return `<div data-detail-ride-size="${h(size||'')}">${charts?
      buildRideFeelSection([selected],pool,{pool,size})+'<p class="bdg-bike-muted">'+h(size+' 碼 · '+summary.join(' · '))+(charts.ter===null?' · 地形資料不足，未估算。':'')+'</p>':
      '<p class="market-archive-notice">缺少此尺碼的 Stack 或 Reach；不推估騎姿。</p>'}</div>`;
  }

  function detailRelated(b) {
    const rows=(window.BIKE_GUIDE_DATA.marketBikes||[]).filter(p=>p.id!==b.id&&p.category===b.category&&/^assets\/bikes\//.test(p.image||'')&&p.year===b.year);
    const score = p => (p.subcategory===b.subcategory?4:0)+(p.brand===b.brand?0:1)+Math.min(3,Object.keys(p.geometry||{}).length);
    return rows.sort((p,q)=>score(q)-score(p)||p.id.localeCompare(q.id)).slice(0,4);
  }

  function renderBikeDetail(container) {
    const b=(window.BIKE_GUIDE_DATA.marketBikes || []).find(r=>r.id===detailId);
    if(!b){restoreList(container);return;}
    const sb=archiveSafe(b);
    const s=b.summarySpecs||{},d=b.detailedSpecs||{},geom=b.geometry||{},fit=b.fitRangesCm||{};
    const sz=getSelectedSize(sb), added=uiState.compareIds.includes(b.id);
    const price=formatPrice(b).replace(/（歷史）$/,''), label=b.year+' '+b.brand+' '+b.model;
    document.title=label+' | BikeDesignGuideLine';
    const fitText=v=>Array.isArray(v)&&v.some(Number.isFinite)
      ? (v[0]==null?'≤ '+v[1]:v[1]==null?'≥ '+v[0]:v[0]+'–'+v[1])+' cm' : '';
    const summary=[
      ['車架',s.frame],['前叉',s.fork],['後避震',s.shock],['前／後行程',[s.frontTravel,s.rearTravel].filter(available).join('／')],
      ['輪徑',s.wheelSize],['變速套件',s.groupset],['傳動',s.drivetrain],['煞車',s.brakes],['馬達',s.motor],['電池',s.battery]
    ].filter(([,v])=>available(v));
  const GEO_ALIAS = { rake: ['rake', 'forkOffset'] };
  const getGeoVal = (g, k) => {
    if (!g) return undefined;
    for (const ak of (GEO_ALIAS[k] || [k])) {
      if (available(g[ak])) return g[ak];
    }
    return undefined;
  };
  const SPEC_ALIAS = {
    shock: ['shock', 'rearShock'],
    bb: ['bb', 'bottomBracket'],
    grips: ['grips', 'barTape'],
    chainrings: ['chainrings', 'chainring'],
    rims: ['rims', 'wheels']
  };
  const getDetailVal = (b, k) => {
    const d = b.detailedSpecs || {}, s = b.summarySpecs || {};
    for (const ak of (SPEC_ALIAS[k] || [k])) {
      const raw = b[ak] ?? d[ak] ?? s[ak];
      if (available(raw)) return raw;
    }
    return k === 'rims' && available(s.wheels) ? s.wheels : undefined;
  };

    const groups=[
      ['車架與座艙',[['車架','frame'],['前叉','fork'],['後避震','shock'],['後避震安裝尺寸','shockFit'],['頭碗','headset'],['勾爪／吊耳','derailleurHanger'],['龍頭','stem'],['車把','handlebar'],['座墊','saddle'],['座管','seatpost'],['把套／把帶','grips']]],
      ['傳動與煞車',[['前變速器','frontDerailleur'],['後變速器','rearDerailleur'],['曲柄／大盤','crank'],['齒盤','chainrings'],['導鏈器','chainGuide'],['變把','shifters'],['飛輪','cassette'],['鏈條','chain'],['皮帶','belt'],['煞車','brakes'],['後煞車','rearBrake'],['煞把','brakeLevers'],['碟盤','rotors'],['五通','bb'],['踏板','pedals']]],
      ['輪組與外胎',[['輪組','rims'],['前輪組','frontWheel'],['後輪組','rearWheel'],['花鼓','hubs'],['前花鼓','frontHub'],['後花鼓','rearHub'],['輻條','spokes'],['外胎','tires'],['前外胎','frontTire'],['後外胎','rearTire'],['內胎','tubes'],['貫通軸','axles'],['輪組材質','wheelMaterial'],['原配胎寬','stockTireWidthMm'],['最大胎寬','maxTireClearanceMm']]],
      ['電輔系統',[['馬達','motor'],['標準扭矩','motorTorqueStandard'],['可選扭矩','motorTorqueOptional'],['電池','battery'],['顯示器','display'],['控制器','controller'],['充電器','charger'],['線束','wiringHarness'],['連線功能','connectivity']]],
      ['其他配備',[['貨架','rack'],['泥除','fenders'],['停車柱','kickstand'],['前燈','frontLight'],['後燈','rearLight'],['配件','accessories'],['附屬配備','extras']]]
    ];
    const used=new Set(groups.flatMap(([,fields])=>fields.flatMap(([,k])=>SPEC_ALIAS[k]||[k])));
    const componentGroups=groups.map(([name,fields])=>[name,fields.map(([caption,k])=>{
      const raw=getDetailVal(b,k);
      return [caption,available(raw)&&k.endsWith('Mm')?raw+' mm':raw];
    }).filter(([,v])=>available(v))]);
    const extra=Object.entries(d).filter(([k,v])=>!used.has(k)&&available(v));
    if(extra.length){
      const otherGrp=componentGroups.find(([name])=>name==='其他配備');
      if(otherGrp)otherGrp[1].push(...extra);
      else componentGroups.push(['其他配備',extra]);
    }
    const geoFields=[['輪徑','wheels',''],['Stack 堆高','stack',' mm'],['Reach 前伸量','reach',' mm'],
      ['上管水平長','topTube',' mm'],['立管長','seatTube',' mm'],['座管角','seatTubeAngle','°'],['有效座管角','effectiveSeatTubeAngle','°'],['頭管長','headTube',' mm'],['頭管角','headTubeAngle','°'],
      ['五通下沉','bbDrop',' mm'],['五通高度','bbHeight',' mm'],['前中心距','frontCenter',' mm'],['後下叉長','chainstay',' mm'],['軸距','wheelbase',' mm'],
      ['前叉偏移','rake',' mm'],['前叉長度','forkLength',' mm'],['拖曳距','trail',' mm'],['跨高','standover',' mm'],['龍頭長','stem',' mm'],['曲柄長','crank',' mm'],['車把寬','handlebar',' mm'],['座管長','seatpostLength',' mm'],['座墊寬','saddleWidth',' mm']];
    const sizes = Object.keys(geom);
    let geoKey='stack';
    const drawGeometry = () => {
      const size=getSelectedSize(sb),g=geom[size]||{};
      const drawable=['reach','stack','chainstay','headTubeAngle','seatTubeAngle','headTube','seatTube','wheelbase'].every(k=>Number.isFinite(g[k]))
        && (Number.isFinite(g.bbDrop)||Number.isFinite(g.bbHeight)) && Boolean(g.wheels||s.wheelSize);
      return drawable?buildGeoOverlaySvg([sb],geoKey):'';
    };
    const geometryHTML = () => {
      const selected=getSelectedSize(sb);
      const rows=geoFields.filter(([,k])=>sizes.some(size=>available(getGeoVal(geom[size],k))));
      const draw=drawGeometry();
      const hint=fitText(fit[selected]);
      return (hint?'<p class="bdg-bike-fit">原廠建議身高 '+h(hint)+'</p>':'')+
        (rows.length?`<div class="bdg-bike-geo-grid">
          <div class="bdg-bike-schematic" ${draw?'':'hidden'}>${draw}<small>輪廓為示意，數字以原廠表格為準。</small></div>
          <div class="bdg-bike-gridscroll" role="region" aria-label="可橫向捲動的各尺碼幾何表" tabindex="0">
          <table class="bdg-bike-geo-table">
            <thead><tr><th scope="col">尺寸</th>${sizes.map(size=>`<th scope="col" ${selected===size?'class="selected"':''}><button type="button" data-detail-geo-size="${h(size)}" aria-pressed="${selected===size}">${h(size)}</button></th>`).join('')}</tr></thead>
            <tbody>${rows.map(([l,k,u])=>`<tr data-detail-geo-key="${h(k)}"><th scope="row"><button type="button" data-detail-geo-measure="${h(k)}" aria-pressed="${geoKey===k}">${h(l)}</button></th>${sizes.map(size=>{const gv=getGeoVal(geom[size],k);return `<td ${selected===size?'class="selected"':''}>${available(gv)?h(String(gv)+u):'—'}</td>`;}).join('')}</tr>`).join('')}</tbody>
          </table></div></div>`:'<p class="bdg-bike-muted">尚無可核對的原廠幾何。</p>');
    };
    const overview = [
      ['重量',Number.isFinite(b.weightKg)?b.weightKg+' kg'+(b.weightSize?'（'+b.weightSize+'）':''):null],
      ...summary,['料號',b.sku],['配置等級',knownSpec(b)?b.specLevel.toFixed(1):null]
    ].filter(([,v])=>available(v));
    const sizeRows=Object.entries(fit).filter(([,v])=>fitText(v));
    const hasGear=Boolean(computeGearRange(sb,sz));
    const related=detailRelated(b);
    const brand=safeURL(b.brandUrl||'');
    const links=[...new Set([...(b.sourceUrls||[]),b.yearSourceUrl].filter(Boolean))].map(safeURL).filter(u=>u&&u!==brand);
    container.innerHTML=`
      <article class="bdg-bike-detail" data-market-detail="${h(b.id)}">
        <nav class="bdg-bike-jumps" aria-label="車款詳細資訊">
          <a class="bdg-bike-back" id="market-bike-back" href="${h(bikeURL(null))}" aria-label="返回車款列表">← <span>車款列表</span></a>
          <button type="button" data-bike-jump="overview" aria-current="location">概要</button><button type="button" data-bike-jump="ride">騎乘</button>${hasGear?'<button type="button" data-bike-jump="gearing">齒比</button>':''}
          <button type="button" data-bike-jump="heatmap">熱力圖</button>
          ${sizeRows.length?'<button type="button" data-bike-jump="sizing">尺碼</button>':''}
          <button type="button" data-bike-jump="geometry">幾何</button><button type="button" data-bike-jump="specs">配備</button>
        </nav>
        <header class="bdg-bike-hero" id="bike-detail-overview">
          <div class="bdg-bike-photo">${bikeImage({...b,image:b.image?h(safeURL(b.image)):''},h(label))}</div>
          <div class="bdg-bike-intro">
            <p class="bdg-bike-kicker">${h(b.year)}${b.yearKind==='launch'?' 上市':''} ${h(b.brand)}</p>
            <h1 id="market-bike-title" tabindex="-1">${h(b.model)}</h1>
            <p class="bdg-bike-meta">${[getCategoryLabel(b.category),b.subcategory].filter(Boolean).map(h).join(' · ')}</p>
            <p class="bdg-bike-price"><small>${F.usdQuote(b)?.status==='historical'?'原廠歷史報價':'原廠價格'}</small><strong>${available(price)?h(price):'售價未核實'}</strong></p>
            ${overview.length?`<dl class="bdg-bike-facts bdg-bike-quick-spec">${overview.map(([l,v])=>detailTerm(l,v)).join('')}</dl>`:''}
            <div class="bdg-bike-actions">
              ${brand?`<a class="btn-secondary" href="${h(brand)}" target="_blank" rel="noopener">原廠頁 ↗</a>`:''}
              <button type="button" class="btn-secondary" id="market-detail-add" aria-pressed="${added}">${added?'✓ 已加入比較':'＋ 加入比較'}</button>
            </div>
          </div>
        </header>
        ${available(b.analysis)?`<section class="bdg-bike-panel"><h2>車款說明</h2><p class="bdg-bike-analysis">${h(b.analysis)}</p></section>`:''}
        <section class="bdg-bike-panel" id="bike-detail-ride"><div id="market-detail-ride">${detailRideFeel(b,sz)}</div></section>
        ${hasGear?`<section class="bdg-bike-panel" id="bike-detail-gearing"><h2>齒比</h2><div id="market-detail-gear">${buildGearRangeSection([sb])}</div></section>`:''}
        <section class="bdg-bike-panel" id="bike-detail-heatmap">${detailHeatmap(b)}</section>
        ${sizeRows.length?`<section class="bdg-bike-panel" id="bike-detail-sizing"><h2>尺碼</h2><div class="bdg-bike-size-bands">
          ${sizeRows.map(([size,r])=>geom[size]?`<button type="button" data-detail-fit-size="${h(size)}" aria-pressed="${size===sz}"><strong>${h(size)}</strong><span>${h(fitText(r))}</span></button>`:`<div><strong>${h(size)}</strong><span>${h(fitText(r))}</span></div>`).join('')}
        </div></section>`:''}
        <section class="bdg-bike-panel" id="bike-detail-geometry">
          <div class="bdg-bike-panel-head"><h2>尺碼與幾何</h2>${sizes.length?`<label>尺碼 <select id="market-detail-size" class="market-select">${sizes.map(k=>`<option value="${h(k)}" ${k===sz?'selected':''}>${h(k)}</option>`).join('')}</select></label>`:''}</div>
          <div id="market-detail-geometry-values">${geometryHTML()}</div>
          ${available(b.geometryNotes)?`<p class="bdg-bike-muted">${h(b.geometryNotes)}</p>`:''}
        </section>
        <section class="bdg-bike-panel" id="bike-detail-specs">
          <h2>詳細配備</h2>
          ${componentGroups.some(([,r])=>r.length)?componentGroups.filter(([,r])=>r.length).map(([name,r])=>`<div class="bdg-bike-component"><h3>${h(name)}</h3><dl class="bdg-bike-facts">${r.map(([l,v])=>detailTerm(l,v)).join('')}</dl></div>`).join(''):'<p class="bdg-bike-muted">尚無可核對的配備表。</p>'}
        </section>
        ${related.length?`<section class="bdg-bike-panel" id="bike-detail-related"><h2>同年式同車種</h2><div class="bdg-detail-related">
          ${related.map(p=>`<a href="${h(bikeURL(p.id))}" data-detail-related="${h(p.id)}">${bikeImage({...p,image:h(safeURL(p.image))},h(p.model),true)}<span>${h(p.brand+' '+p.model)}</span></a>`).join('')}
        </div></section>`:''}
        ${links.length||brand?`<section class="bdg-bike-panel bdg-bike-sources"><h2>資料來源</h2><ul>${[...(brand?[brand]:[]),...links].map(u=>`<li><a href="${h(u)}" target="_blank" rel="noopener">${h(new URL(u).hostname)} · ${h(u===brand?'原廠車款':'查核資料')} ↗</a></li>`).join('')}</ul></section>`:''}
      </article>`;
    container.querySelector('#market-bike-back').addEventListener('click',e=>{
      if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      e.preventDefault();
      if(history.state?.bdgFromList)history.back();
      else { history.replaceState(history.state,'',bikeURL(null));restoreList(container); }
    });
    const add=container.querySelector('#market-detail-add');
    add.addEventListener('click',()=>{
      addToCompare(b.id,container.querySelector('.bdg-bike-photo'),container);
      syncDetailButton(container);
    });
    const heat=container.querySelector('#bike-detail-heatmap');
    const heatTip=heat?.querySelector('#detail-hm-tooltip');
    const seeHeatPoint=e=>{
      const point=e.target.closest('[data-tip]');
      if(point&&heatTip)heatTip.textContent=point.dataset.tip;
    };
    heat?.addEventListener('pointerover',seeHeatPoint);
    heat?.addEventListener('click',seeHeatPoint);
    const geoPanel=container.querySelector('#market-detail-geometry-values');
    const selector=container.querySelector('#market-detail-size');
    const goToSize=(size,refocus=false)=>{
      if(!geom[size])return;
      const scroller=geoPanel.querySelector('.bdg-bike-gridscroll');
      const left=scroller?.scrollLeft||0;
      uiState.selectedSizes[b.id]=size;
      if(selector)selector.value=size;
      geoPanel.innerHTML=geometryHTML();
      const next=geoPanel.querySelector('.bdg-bike-gridscroll');
      if(next)next.scrollLeft=left;
      if(refocus)[...geoPanel.querySelectorAll('[data-detail-geo-size]')].find(el=>el.dataset.detailGeoSize===size)?.focus({preventScroll:true});
      container.querySelectorAll('[data-detail-fit-size]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.detailFitSize===size)));
      const gear=container.querySelector('#market-detail-gear');
      if(gear)gear.innerHTML=buildGearRangeSection([sb]);
      const ride=container.querySelector('#market-detail-ride');
      if(ride)ride.innerHTML=detailRideFeel(b,size);
    };
    selector?.addEventListener('change',e=>goToSize(e.target.value));
    container.querySelectorAll('[data-detail-fit-size]').forEach(el=>el.addEventListener('click',()=>goToSize(el.dataset.detailFitSize)));
    const dimension=(key)=>{
      if(!key||key===geoKey)return;
      geoKey=key;
      const diagram=geoPanel.querySelector('.bdg-bike-schematic');
      if(diagram&&!diagram.hidden){
        const old=diagram.querySelector('svg');
        old?.remove();
        diagram.insertAdjacentHTML('afterbegin',drawGeometry());
      }
      geoPanel.querySelectorAll('[data-detail-geo-measure]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.detailGeoMeasure===key)));
    };
    geoPanel.addEventListener('click',e=>{
      const size=e.target.closest('[data-detail-geo-size]');
      if(size)goToSize(size.dataset.detailGeoSize,true);
      const m=e.target.closest('[data-detail-geo-measure]');
      if(m)dimension(m.dataset.detailGeoMeasure);
    });
    geoPanel.addEventListener('pointerover',e=>{
      if(e.pointerType!=='mouse')return;
      dimension(e.target.closest('[data-detail-geo-key]')?.dataset.detailGeoKey);
    });
    container.querySelectorAll('[data-detail-related]').forEach(link=>link.addEventListener('click',e=>{
      if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      e.preventDefault();
      const id=link.dataset.detailRelated;
      history.pushState({...history.state,bdgFromList:false},'',bikeURL(id));
      detailId=id;render(container);window.scrollTo(0,0);
      container.querySelector('#market-bike-title')?.focus({preventScroll:true});
    }));
    container.querySelectorAll('[data-bike-jump]').forEach(el=>el.addEventListener('click',()=>{
      container.querySelectorAll('[data-bike-jump]').forEach(button=>button.removeAttribute('aria-current'));
      el.setAttribute('aria-current','location');
      container.querySelector('#bike-detail-'+el.dataset.bikeJump)?.scrollIntoView({block:'start',behavior:'instant'});
    }));
  }
  function syncDetailButton(container) {
    const btn=container.querySelector('#market-detail-add');
    if(!btn)return;
    const isAdded=uiState.compareIds.includes(detailId);
    btn.setAttribute('aria-pressed',String(isAdded));
    btn.textContent=isAdded?'✓ 已加入比較':'＋ 加入比較';
  }

  const trendActive=()=>new URL(location.href).searchParams.get('view')==='trends';
  const marketLink=(key,value)=>{
    const u=new URL('modules/market/',document.baseURI);
    if(key)u.searchParams.set(key,value);
    return u.pathname+u.search;
  };
  async function renderTrends(container) {
    document.title='市售車款趨勢 | BikeDesignGuideLine';
    container.innerHTML='<p role="status">載入市場趨勢…</p>';
    try {
      const trends=await import(new URL('js/market-trends.mjs?v=10',document.baseURI).href);
      if(!trendActive())return;
      trends.mount(container,{rows:window.BIKE_GUIDE_DATA.marketBikes||[],categories:CATEGORY_META,category:uiState.category,
        transmission:b=>F.facts(b).transmission,listURL:marketLink(),bikeURL:id=>marketLink('bike',id)});
    } catch (err) {
      console.error(err);
      if(trendActive())container.innerHTML='<p role="alert">趨勢載入失敗。<a href="">重新載入</a></p>';
    }
  }

  function renderBrowse(container) {
    const allBikes = getBikes();
    const years = Array.from(new Set(allBikes.map(b => b.year))).sort((a, b) => b - a);
    const yearRangeText = years.length > 1 ? `${years[years.length - 1]}–${years[0]}` : `${years[0] || 2025}`;

    let filtered = allBikes.filter(b => {
      if (uiState.category !== 'all' && b.category !== uiState.category) return false;
      if (uiState.year !== 'all' && String(b.year) !== uiState.year) return false;
      if (uiState.search.trim()) {
        const q = uiState.search.trim().toLowerCase();
        const hay = `${b.year} ${b.brand} ${b.model} ${b.subcategory} ${b.summarySpecs.motor || ''} ${b.summarySpecs.groupset || ''} ${b.summarySpecs.fork || ''} ${b.analysis || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const panelRows=filtered;
    filtered=filtered.filter(b=>F.match(b,uiState.facets));
    filtered.sort((a, b) => {
      if (uiState.sortBy === 'price-asc') return F.compareUsd(a,b);
      if (uiState.sortBy === 'price-desc') return F.compareUsd(a,b,true);
      if (uiState.sortBy === 'weight-asc') return (a.weightKg || 99) - (b.weightKg || 99);
      if (uiState.sortBy === 'year-desc') return (b.year - a.year) || (b.specLevel - a.specLevel);
      return (b.specLevel || 0) - (a.specLevel || 0) || coverageScore(b)-coverageScore(a);
    });

    const pageSize=36;
    const totalPages=Math.max(1,Math.ceil(filtered.length/pageSize));
    uiState.page=Math.min(uiState.page,totalPages);
    const pageRows=filtered.slice((uiState.page-1)*pageSize,uiState.page*pageSize);
    const catCounts = { all: allBikes.length };
    CATEGORY_META.slice(1).forEach(c => {
      catCounts[c.id] = allBikes.filter(b => b.category === c.id).length;
    });

    container.innerHTML = `
      <div class="section-header market-browse-heading">
        <div>
          <div class="section-kicker">MODULE 09 · MARKET REFERENCE BIKES (${yearRangeText})</div>
          <h2>市售車款比較</h2>
          <p class="section-desc">${yearRangeText} 市售與歷年車款。篩選品牌、規格和尺碼，最多選 3 台比較配備及幾何。</p>
        </div>
        <a class="btn-secondary mt-entry" href="${marketLink('view','trends')}">市場趨勢 ↗</a>
      </div>

      <!-- Filter Bar -->
      <div class="surface surface-pad market-filter-bar" style="margin-bottom:18px;">
        <div class="market-cat-tabs">
          ${CATEGORY_META.map(c => `
            <button type="button" class="market-cat-tab ${uiState.category === c.id ? 'active' : ''}" data-mcat="${c.id}">
              ${c.label} <span class="mono" style="opacity:0.72;font-size:0.75rem;">${catCounts[c.id] || 0}</span>
            </button>
          `).join('')}
        </div>

        <div class="market-controls-row">
          <input type="text" id="market-search-input" class="market-search" value="${h(uiState.search)}" placeholder="搜尋車款、馬達、變速器…" />
          <select id="market-year-select" class="market-select">
            <option value="all" ${uiState.year === 'all' ? 'selected' : ''}>全部年份 (${yearRangeText})</option>
            ${years.map((yr, idx) => `<option value="${yr}" ${uiState.year === String(yr) ? 'selected' : ''}>${yr}${idx === 0 ? ' 最新' : ''}</option>`).join('')}
          </select>
          <select id="market-sort-select" class="market-select">
            <option value="spec-desc" ${uiState.sortBy === 'spec-desc' ? 'selected' : ''}>排序：Spec Level 等級高→低</option>
            <option value="price-asc" ${uiState.sortBy === 'price-asc' ? 'selected' : ''}>排序：USD 低→高</option>
            <option value="price-desc" ${uiState.sortBy === 'price-desc' ? 'selected' : ''}>排序：USD 高→低</option>
            <option value="weight-asc" ${uiState.sortBy === 'weight-asc' ? 'selected' : ''}>排序：重量 輕→重</option>
            <option value="year-desc" ${uiState.sortBy === 'year-desc' ? 'selected' : ''}>排序：年份最新</option>
          </select>
        </div>

        <div class="market-advanced-triggers" aria-label="進階車款篩選">
          ${F.groups.map(g=>{const n=F.active(uiState.facets,g.key);return `<button type="button" data-filter-group="${g.key}" class="cat-pill ${n?'active':''}" aria-haspopup="dialog">${g.label}${n?` <small>${n}</small>`:''}</button>`;}).join('')}
          <button type="button" class="market-clear-all" data-market-clear-all ${F.groups.some(g=>F.active(uiState.facets,g.key))?'':'hidden'}>清除進階篩選</button>
        </div>
        <dialog id="market-filter-dialog" class="market-filter-dialog" aria-labelledby="market-filter-dialog-title">
          <form class="market-advanced-form">
            <div class="market-advanced-head"><h3 id="market-filter-dialog-title"></h3><button type="button" data-filter-close aria-label="關閉篩選">×</button></div>
            <div class="market-advanced-body"></div>
            <div class="market-advanced-footer"><button type="button" class="btn-secondary" data-filter-clear>清除這組</button><span class="market-filter-info" role="status"></span><button type="submit" class="btn-primary">套用</button></div>
          </form>
        </dialog>
      </div>

      <!-- Quick Benchmark Presets -->
      <div class="market-preset-strip">
        <span style="font-size:0.78rem;color:var(--text-secondary);font-weight:600;">一鍵推薦對比組：</span>
        <button type="button" class="cat-pill" data-quick-compare="2026-amflow-px-carbon-pro,2026-unno-mith-race-rs,2026-yeti-lte-t3-x0-axs">🔥 2026 150Nm/CX-R 新旗艦：Amflow PX vs Unno Mith RS vs Yeti LTe</button>
        <button type="button" class="cat-pill" data-quick-compare="2025-amflow-pl-carbon-pro,2025-santa-cruz-vala-cc-x0-axs-rsv,2026-specialized-turbo-levo-4-comp">⚡ 旗艦 E-MTB：Amflow PL vs Vala vs Levo 4</button>
        <button type="button" class="cat-pill" data-quick-compare="2025-orbea-diem-10,2026-canyon-roadlite-on-cf,2026-scott-sub-tour-10">🏙 皮帶都會電輔三強：Diem vs Roadlite:ON vs Sub Tour</button>
        <button type="button" class="cat-pill" data-quick-compare="2026-specialized-s-works-aethos-2,2027-cube-litening-air-c68x-slt,2027-orbea-orca-aero-m10i-ltd-pwr">🏁 2026–2027 超輕/空力公路三強</button>
        <button type="button" class="cat-pill" data-quick-compare="2027-specialized-epic-9-expert,2027-scott-spark-rc-team-issue,2027-bh-lynx-sls-9-5">⛰ 2027 新世代 XC MTB 三強</button>
      </div>

      <!-- Bike Cards Grid -->
      <div style="display:flex;justify-content:space-between;align-items:center;margin:10px 0 12px;font-size:0.82rem;color:var(--text-secondary);">
        <span>顯示 <strong class="mono">${filtered.length}</strong> / ${allBikes.length} 款市售車型</span>
        <button type="button" class="btn-primary" id="browse-go-compare" style="padding:6px 12px;font-size:0.8rem;" ${uiState.compareIds.length?'':'hidden'}>立即比較已選 ${uiState.compareIds.length} 台車 ➔</button>
      </div>

      <div class="market-grid">
        ${pageRows.length ? pageRows.map(b => {
          const cmpIdx = uiState.compareIds.indexOf(b.id);
          const isAdded = cmpIdx >= 0;
          return `
            <article class="market-card simple-bike-card surface" data-bike-card="${b.id}">
              <button type="button" class="card-plus-btn ${isAdded ? 'added' : ''}" data-add-compare="${b.id}"
                style="${isAdded ? `background:${SLOT_COLORS[cmpIdx]};border-color:${SLOT_COLORS[cmpIdx]};` : ''}"
                title="${isAdded ? `已加入比較 #${cmpIdx + 1}（點擊移除）` : '加入比較 (Add to Compare)'}"
                aria-label="${isAdded ? '從比較移除' : '加入比較'}">
                ${plusIconSvg(isAdded)}
              </button>
              <div class="market-card-media simple-card-media">
                ${bikeImage(b,`${b.year} ${b.brand} ${b.model}`,true)}
              </div>
              <div class="simple-card-info">
                <div class="simple-card-meta">${b.year}${b.yearKind==='launch'?' 上市':''} ${b.brand}</div>
                <h3 class="simple-card-title"><a class="bdg-bike-card-link" data-open-bike="${h(b.id)}" href="${h(bikeURL(b.id))}">${b.model}</a></h3>
                <div class="simple-card-price">${formatPrice(b)}</div>
              </div>
            </article>
          `;
        }).join('') : `<div class="surface surface-pad" style="grid-column:1/-1;text-align:center;color:var(--text-secondary);">找不到符合條件的車款，請清除篩選條件再試。</div>`}
      </div>
    `;

    if(totalPages>1){
      const pager=document.createElement('nav');
      pager.className='market-pager';
      pager.setAttribute('aria-label','市售車款分頁');
      pager.innerHTML=`<button type="button" class="btn-secondary" data-page-step="-1" ${uiState.page===1?'disabled':''}>上一頁</button><span>第 ${uiState.page} / ${totalPages} 頁</span><button type="button" class="btn-secondary" data-page-step="1" ${uiState.page===totalPages?'disabled':''}>下一頁</button>`;
      container.querySelector('.market-grid').before(pager);
      pager.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{
        uiState.page+=Number(b.dataset.pageStep);render(container);
        container.querySelector('.market-pager')?.scrollIntoView({block:'nearest'});
      }));
    }
    // Bind events
    container.querySelectorAll('[data-mcat]').forEach(btn => {
      btn.addEventListener('click', () => {
        uiState.category = btn.dataset.mcat;
      uiState.page=1;
        render(container);
      });
    });

    bindFilterPanel(container,panelRows);

    container.querySelector('#market-year-select').addEventListener('change', e => {
      uiState.year = e.target.value;
      uiState.page=1;
      render(container);
    });
    container.querySelector('#market-sort-select').addEventListener('change', e => {
      uiState.sortBy = e.target.value;
      uiState.page=1;
      render(container);
    });
    const searchEl = container.querySelector('#market-search-input');
    searchEl.addEventListener('input', e => {
      uiState.search = e.target.value;
      uiState.page=1;
      const pos = e.target.selectionStart;
      render(container);
      const nextInput = container.querySelector('#market-search-input');
      if (nextInput) {
        nextInput.focus();
        nextInput.setSelectionRange(pos, pos);
      }
    });

    container.querySelectorAll('[data-add-compare]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const card = btn.closest('.market-card');
        const img = card ? card.querySelector('.market-card-media') : btn;
        addToCompare(btn.dataset.addCompare, img, container);
      });
    });

    container.querySelectorAll('[data-open-bike]').forEach(link => {
      link.addEventListener('click',e=>{
        if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
        e.preventDefault();openDetail(link.dataset.openBike,container);
      });
    });

    container.querySelectorAll('[data-quick-compare]').forEach(btn => {
      btn.addEventListener('click', () => {
        const ids = btn.dataset.quickCompare.split(',').filter(id => getBikeById(id)).slice(0, MAX_COMPARE);
        if (ids.length) {
          uiState.compareIds = ids;
          uiState.mode = 'compare';
          render(container);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    });

    const goBtn = container.querySelector('#browse-go-compare');
    if (goBtn) {
      goBtn.addEventListener('click', () => {
        if(!uiState.compareIds.length)return;
        uiState.mode = 'compare';
        render(container);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  // =========================================================================
  // COMPARE VIEW (99spokes CompareChart + Spec Level Heatmap + Geometry + Specs)
  // =========================================================================
  function renderCompare(container) {
    const allBikes = getBikes();
    const bikes = uiState.compareIds.map(getBikeById).filter(Boolean);
    if (!bikes.length) {
      uiState.mode = 'browse';
      renderBrowse(container);
      return;
    }

    const availableToAdd = allBikes.filter(b => !uiState.compareIds.includes(b.id));

    // Helper for "Only show differences"
    function filterRows(rows) {
      if (!uiState.onlyDiff || bikes.length < 2) return rows;
      return rows.filter(r => {
        const vals = bikes.map(b => String(r.get(b) ?? '—').trim().toLowerCase());
        return new Set(vals).size > 1;
      });
    }

    const overviewRows = filterRows([
      { label: 'RRP 建議售價', get: b => formatPrice(b), strong: true },
      { label: '車種分類 Category', get: b => `${getCategoryLabel(b.category)} · ${b.subcategory}` },
      { label: '整車重量 Weight', get: b => b.weightKg ? `${b.weightKg} kg` : '未公布', mono: true },
      { label: 'Spec Level 配置等級', get: b => b.specLevel, isBar: true },
      { label: 'Frame 車架材質', get: b => b.summarySpecs.frame },
      { label: '輪組材質', get: b => b.wheelMaterial },
      { label: '原配胎寬', get: b => b.stockTireWidthMm ? b.stockTireWidthMm+' mm' : null },
      { label: '最大胎寬', get: b => b.maxTireClearanceMm ? b.maxTireClearanceMm+' mm' : null },
      { label: '原廠幾何備註', get: b => b.geometryNotes },
      { label: 'Fork 前叉', get: b => b.summarySpecs.fork },
      { label: 'Shock 後避震', get: b => b.summarySpecs.shock || '—' },
      { label: 'Wheels 輪組', get: b => b.summarySpecs.wheels },
      { label: 'Wheel Size 輪徑', get: b => b.summarySpecs.wheelSize, mono: true },
      { label: 'Brakes 煞車', get: b => b.summarySpecs.brakes },
      { label: 'Motor 馬達', get: b => b.summarySpecs.motor || (b.category==='emtb'||b.category==='urban-ebike'?'未查得':'無（人力車）') },
      { label: 'Battery 電池', get: b => b.summarySpecs.battery || '—' },
      { label: 'Groupset 變速套件', get: b => b.summarySpecs.groupset },
      { label: 'Drivetrain 傳動形式', get: b => b.summarySpecs.drivetrain },
      { label: 'Suspension 避震結構', get: b => b.summarySpecs.suspension },
      { label: 'Front Travel 前行程', get: b => b.summarySpecs.frontTravel || '—', mono: true },
      { label: 'Rear Travel 後行程', get: b => b.summarySpecs.rearTravel || '—', mono: true },
      { label: '官網連結 Brand Site', get: b => b.brandUrl, isLink: true },
      { label: '工程分析 Summary', get: b => b.analysis },
      { label: '資料依據 Source', get: b => b.archiveStatus?b.yearSourceUrl||b.sourceUrls?.[0]:null, isLink:true }
    ]);

    const geoRows = [
      { key: 'wheels', label: 'Wheels 輪徑', unit: '' },
      { key: 'stack', label: 'Stack 堆高', unit: ' mm' },
      { key: 'reach', label: 'Reach 前伸量', unit: ' mm' },
      { key: 'stackReach', label: 'Stack / Reach Ratio', unit: '' },
      { key: 'topTube', label: 'Top Tube 上管水平長', unit: ' mm' },
      { key: 'seatTube', label: 'Seat Tube 立管長', unit: ' mm' },
      { key: 'seatTubeAngle', label: 'Seat Tube Angle 座管角', unit: '°' },
      { key: 'effectiveSeatTubeAngle', label: 'Effective STA 有效座管角', unit: '°' },
      { key: 'headTube', label: 'Head Tube 頭管長', unit: ' mm' },
      { key: 'headTubeAngle', label: 'Head Tube Angle 頭管角', unit: '°' },
      { key: 'bbDrop', label: 'BB Drop 五通下沉', unit: ' mm' },
      { key: 'bbHeight', label: 'BB Height 五通離地高', unit: ' mm' },
      { key: 'frontCenter', label: 'Front Center 前中心距', unit: ' mm' },
      { key: 'chainstay', label: 'Chainstay 後下叉長 (RC)', unit: ' mm' },
      { key: 'wheelbase', label: 'Wheelbase 軸距', unit: ' mm' },
      { key: 'rake', label: 'Fork Rake 前叉偏移', unit: ' mm' },
      { key: 'forkLength', label: 'Fork Length 前叉長度', unit: ' mm' },
      { key: 'trail', label: 'Trail 拖曳距', unit: ' mm' },
      { key: 'standover', label: 'Standover 跨高', unit: ' mm' },
      { key: 'stem', label: 'Stem 龍頭長', unit: ' mm' },
      { key: 'crank', label: 'Crank 曲柄長', unit: ' mm' },
      { key: 'handlebar', label: 'Handlebar 車把寬', unit: ' mm' },
      { key: 'seatpostLength', label: 'Seatpost Length 座管長', unit: ' mm' },
      { key: 'saddleWidth', label: 'Saddle Width 座墊寬', unit: ' mm' }
    ];

    const specSections = [
      {
        title: 'Frameset & Cockpit 車架與座艙',
        rows: [
          { label: 'Frame 車架', k: 'frame' },
          { label: 'Fork 前叉', k: 'fork' },
          { label: 'Shock 後避震', k: 'shock' },
          { label: 'Shock Fit 後避震安裝尺寸', k: 'shockFit' },
          { label: 'Headset 頭碗', k: 'headset' },
          { label: 'Derailleur Hanger 勾爪/吊耳', k: 'derailleurHanger' },
          { label: 'Stem 龍頭', k: 'stem' },
          { label: 'Handlebar 車把', k: 'handlebar' },
          { label: 'Saddle 座墊', k: 'saddle' },
          { label: 'Seatpost 座管', k: 'seatpost' },
          { label: 'Grips 把套/把帶', k: 'grips' }
        ]
      },
      {
        title: 'Groupset 變速與煞車系統',
        rows: [
          { label: 'Front Derailleur 前變', k: 'frontDerailleur' },
          { label: 'Rear Derailleur 後變', k: 'rearDerailleur' },
          { label: 'Crank 曲柄大盤', k: 'crank' },
          { label: 'Chainrings 齒盤', k: 'chainrings' },
          { label: 'Chain Guide 導鏈器', k: 'chainGuide' },
          { label: 'Shifters 變把', k: 'shifters' },
          { label: 'Cassette 飛輪', k: 'cassette' },
          { label: 'Chain 鏈條', k: 'chain' },
          { label: 'Belt 皮帶', k: 'belt' },
          { label: 'Brakes 煞車卡鉗', k: 'brakes' },
          { label: 'Rear Brake 後煞車', k: 'rearBrake' },
          { label: 'Brake Levers 煞把', k: 'brakeLevers' },
          { label: 'Disc Rotors 碟盤', k: 'rotors' },
          { label: 'Bottom Bracket 五通', k: 'bb' },
          { label: 'Pedals 踏板', k: 'pedals' }
        ]
      },
      {
        title: 'Wheels 輪組與外胎',
        rows: [
          { label: 'Rims / Wheelset 輪組', k: 'rims' },
          { label: 'Front Wheel 前輪組', k: 'frontWheel' },
          { label: 'Rear Wheel 後輪組', k: 'rearWheel' },
          { label: 'Hubs 花鼓', k: 'hubs' },
          { label: 'Front Hub 前花鼓', k: 'frontHub' },
          { label: 'Rear Hub 後花鼓', k: 'rearHub' },
          { label: 'Spokes 輻條', k: 'spokes' },
          { label: 'Tires 外胎', k: 'tires' },
          { label: 'Front Tire 前外胎', k: 'frontTire' },
          { label: 'Rear Tire 後外胎', k: 'rearTire' },
          { label: 'Tubes 內胎', k: 'tubes' },
          { label: 'Axles 貫通軸', k: 'axles' }
        ]
      },
      {
        title: 'Electric Components 電控系統',
        rows: [
          { label: 'Motor 馬達', k: 'motor' },
          { label: 'Motor Torque 標準扭矩', k: 'motorTorqueStandard' },
          { label: 'Motor Torque 可選扭矩', k: 'motorTorqueOptional' },
          { label: 'Battery 電池', k: 'battery' },
          { label: 'Display 顯示器', k: 'display' },
          { label: 'Controller 控制器', k: 'controller' },
          { label: 'Charger 充電器', k: 'charger' },
          { label: 'Wiring Harness 線束', k: 'wiringHarness' },
          { label: 'Connectivity 連線功能', k: 'connectivity' }
        ]
      },
      {
        title: 'Accessories 其他配備',
        rows: [
          { label: 'Rack 貨架', k: 'rack' },
          { label: 'Fenders 泥除', k: 'fenders' },
          { label: 'Kickstand 停車柱', k: 'kickstand' },
          { label: 'Front Light 前燈', k: 'frontLight' },
          { label: 'Rear Light 後燈', k: 'rearLight' },
          { label: 'Accessories 配件', k: 'accessories' },
          { label: 'Extras 附屬配備', k: 'extras' }
        ]
      }
    ];
    const cmpSpecAlias = { shock: ['shock', 'rearShock'], bb: ['bb', 'bottomBracket'], grips: ['grips', 'barTape'], chainrings: ['chainrings', 'chainring'], rims: ['rims', 'wheels'] };
    const cmpGetSpec = (b, k) => {
      const d = b.detailedSpecs || {};
      for (const ak of (cmpSpecAlias[k] || [k])) {
        if (available(d[ak])) return d[ak];
      }
      return '—';
    };
    const cmpKnownKeys = new Set(specSections.flatMap(sec => sec.rows.flatMap(r => cmpSpecAlias[r.k] || [r.k])));
    const cmpExtraKeys = [...new Set(bikes.flatMap(b => Object.keys(b.detailedSpecs || {})))].filter(k => !cmpKnownKeys.has(k));
    if (cmpExtraKeys.length) {
      specSections[specSections.length - 1].rows.push(...cmpExtraKeys.map(k => ({ label: k, k })));
    }

    // Auto-generated side-by-side insight banner
    const priceBikes=bikes.filter(usdPrice).sort(F.compareUsd);
    const specBikes=bikes.filter(knownSpec).sort((a,b)=>b.specLevel-a.specLevel);
    const weightBikes=bikes.filter(b=>Number.isFinite(b.weightKg)&&b.weightKg>0).sort((a,b)=>a.weightKg-b.weightKg);
    const highlights=[];
    if(specBikes.length>1)highlights.push(`有評級車款中，<strong>${specBikes[0].brand} ${specBikes[0].model}</strong> 等級最高（${specBikes[0].specLevel.toFixed(1)}）`);
    if(priceBikes.length>1)highlights.push(`有美元售價的車款中，<strong>${priceBikes[0].brand} ${priceBikes[0].model}</strong> 最低（${formatPrice(priceBikes[0])}）`);
    if(weightBikes.length>1)highlights.push(`在各車種已公布的重量中，<strong>${weightBikes[0].brand} ${weightBikes[0].model}</strong> 數值最低（${weightBikes[0].weightKg} kg，尺碼與量重條件可能不同）`);
    const autoSummary = bikes.length > 1
      ? `本次對比 ${bikes.length} 台。${highlights.length?highlights.join('；')+'。':'缺值不參與排名。'}`
      : `目前檢視單台車款 <strong>${bikes[0].year} ${bikes[0].brand} ${bikes[0].model}</strong>，可由上方下拉選單再加入最多 2 台市售車並列對比。`;

    const activeGeoMeta = geoRows.find(r => r.key === uiState.hoverGeoKey) || geoRows[1];

    container.innerHTML = `
      <div class="compare-topbar surface surface-pad">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <button type="button" class="btn-secondary" id="cmp-back-browse">← 返回市售車款列表</button>
          ${bikes.length < MAX_COMPARE ? `
            <select id="cmp-quick-add" class="market-select" style="min-width:240px;">
              <option value="">＋ 加入車款比較 (${bikes.length}/${MAX_COMPARE})...</option>
              ${availableToAdd.map(b => `<option value="${b.id}">${b.year} ${b.brand} ${b.model} (${formatPrice(b)})</option>`).join('')}
            </select>
          ` : `<span class="badge badge-signal">已達 3 台比較上限</span>`}
        </div>
        <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
          <label class="diff-toggle">
            <input type="checkbox" id="cmp-only-diff" ${uiState.onlyDiff ? 'checked' : ''} />
            <span>只顯示差異 (Only show differences)</span>
          </label>
          <button type="button" class="icon-btn" id="cmp-clear-all">🗑 清除全部</button>
        </div>
      </div>

      <!-- SECTION 1: 99spokes Overview Compare Table -->
      <div class="surface" style="overflow:hidden;margin-bottom:22px;">
        <div class="table-scroll">
          <table class="cmp-table cmp-fixed-table">
            <colgroup>
              <col style="width:195px;" />
              ${bikes.map(() => `<col style="width:${(100 / bikes.length).toFixed(2)}%;" />`).join('')}
            </colgroup>
            <thead>
              <tr>
                <th class="cmp-label-col">
                  <div style="font-size:0.75rem;color:var(--text-muted);font-weight:600;">OVERVIEW</div>
                  <div style="font-size:0.95rem;">核心規格總覽</div>
                </th>
                ${bikes.map((b, idx) => `
                  <th class="cmp-bike-col" style="border-bottom:4px solid ${SLOT_COLORS[idx]};">
                    <button type="button" class="cmp-remove-btn" data-cmp-rm="${b.id}" title="移除此車">×</button>
                    <div class="cmp-bike-img-wrap">
                      ${bikeImage(b,`${b.year} ${b.brand} ${b.model}`)}
                    </div>
                    <div class="cmp-bike-name">${b.model}</div>
                    <div class="cmp-bike-meta">${b.year}${b.yearKind==='launch'?' 上市':''} ${b.brand}</div>
                  </th>
                `).join('')}
              </tr>
            </thead>
            <tbody>
              ${overviewRows.map(row => `
                <tr>
                  <td class="cmp-row-lbl">${row.label}</td>
                  ${bikes.map((b, idx) => {
                    const val = row.get(b);
                    if (row.isBar) {
                      if(!Number.isFinite(val))return '<td>尚未評級</td>';
                      return `
                        <td>
                          <div class="cmp-specbar-row">
                            <div class="spec-level-bar" style="flex:1;margin:0;"><div class="spec-level-fill" style="width:${val * 10}%;background:${SLOT_COLORS[idx]};"></div></div>
                            <span class="mono" style="font-weight:700;font-size:0.84rem;">${val.toFixed(1)}</span>
                          </div>
                        </td>
                      `;
                    }
                    if (row.isLink) {
                      const host = val ? val.replace(/^https?:\/\/(www\.)?/, '').split('/')[0] : '—';
                      return `<td>${val ? `<a href="${val}" target="_blank" rel="noopener noreferrer" style="color:var(--accent-primary);font-weight:600;">${host} ↗</a>` : '—'}</td>`;
                    }
                    return `<td class="${row.mono ? 'mono' : ''}" style="${row.strong ? 'font-weight:700;font-size:0.95rem;' : ''}">${val || '—'}</td>`;
                  }).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        <div class="callout" style="margin:14px 18px 18px;">
          <div class="callout-title">對比總結 (Comparison Summary)</div>
          <div>${autoSummary}</div>
        </div>
      </div>

      <!-- SECTION 2: Spec Level Heatmap (99spokes Spec_Level.png) -->
      <div class="surface surface-pad" style="margin-bottom:22px;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:10px;">
          <div>
            <div class="section-kicker">SPEC LEVEL HEATMAP</div>
            <h3 style="margin:0;font-size:1.25rem;">等級熱力圖 (Spec Level vs. Price)</h3>
            <div style="font-size:0.82rem;color:var(--text-secondary);margin-top:2px;">依據車架材質、避震/前叉等級、輪組、變速套件、煞車與電機系統加權評分（1–10 分），呈現市售車款在價格與規格光譜中的落點。僅繪製同時有美元售價和已核定評級的車款。</div>
          </div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="cat-pill ${uiState.heatmapScope === 'category' ? 'active' : ''}" data-hm-scope="category">僅顯示同車種背景點</button>
            <button type="button" class="cat-pill ${uiState.heatmapScope === 'all' ? 'active' : ''}" data-hm-scope="all">顯示全市場 ${allBikes.length} 台背景點</button>
          </div>
        </div>

        ${buildSpecHeatmapSvg(bikes, allBikes)}

        <div class="hm-legend">
          ${bikes.map((b, idx) => `
            <span class="hm-legend-item"><span class="slot-dot" style="background:${SLOT_COLORS[idx]};"></span> ${b.brand} ${b.model} (${formatPrice(b)} · ${knownSpec(b)?b.specLevel.toFixed(1):'尚未評級'})</span>
          `).join('')}
          <span class="hm-legend-item"><span class="slot-dot" style="background:var(--text-muted);opacity:0.45;"></span> 同級市售車款 (Similar Bikes)</span>
        </div>
      </div>

      <!-- SECTION 2B: Ride Feel (99spokes Feel.png) -->
      ${buildRideFeelSection(bikes, allBikes)}

      <!-- SECTION 2C: Gear Range (99spokes GearRange.png) -->
      ${buildGearRangeSection(bikes)}

      <!-- SECTION 3: Geometry Overlay & Size-Selectable Table (99spokes CL.png) -->
      <div class="surface surface-pad" style="margin-bottom:22px;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
          <div>
            <div class="section-kicker">GEOMETRY COMPARISON</div>
            <h3 style="margin:0;font-size:1.25rem;">幾何疊圖與多尺寸對照 (Geometry)</h3>
            <div style="font-size:0.82rem;color:var(--text-secondary);margin-top:2px;">點選幾何項目可看標線。輪胎與接地輪廓為示意，尺寸以原廠表格為準。</div>
          </div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="cat-pill ${uiState.geoAlign === 'bb' ? 'active' : ''}" data-geo-align="bb">五通 BB 對齊</button>
            <button type="button" class="cat-pill ${uiState.geoAlign === 'ground' ? 'active' : ''}" data-geo-align="ground">地面水平對齊</button>
          </div>
        </div>

        <div class="cmp-geo-layout">
          <div class="cmp-geo-left">
            <div class="geo-svg-stage" id="cmp-geo-svg-wrap">${buildGeoOverlaySvg(bikes, activeGeoMeta.key)}</div>
            <div id="cmp-geo-delta-wrap">${buildGeoDeltaReadout(bikes, activeGeoMeta.key, activeGeoMeta.label, activeGeoMeta.unit)}</div>
          </div>

          <div class="table-scroll">
            <table class="cmp-table cmp-fixed-table cmp-geo-table">
              <colgroup>
                <col style="width:185px;" />
                ${bikes.map(() => `<col style="width:${(100 / bikes.length).toFixed(2)}%;" />`).join('')}
              </colgroup>
              <thead>
                <tr>
                  <th>幾何參數 (mm / °)</th>
                  ${bikes.map((b, idx) => {
                    const sizes = Object.keys(b.geometry || {});
                    const curSz = getSelectedSize(b);
                    return `
                      <th style="border-bottom:3px solid ${SLOT_COLORS[idx]};">
                        <div style="font-size:0.82rem;font-weight:700;margin-bottom:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${b.model}</div>
                        <select class="geo-size-select" data-geo-size="${b.id}">
                          ${sizes.length?sizes.map(s => `<option value="${s}" ${s === curSz ? 'selected' : ''}>${s}</option>`).join(''):'<option>未查得尺寸</option>'}
                        </select>
                      </th>
                    `;
                  }).join('')}
                </tr>
              </thead>
              <tbody>
                ${geoRows.map(r => {
                  const vals = bikes.map(b => {
                    const g = (b.geometry && b.geometry[getSelectedSize(b)]) || {};
                    if (r.key === 'stackReach') return g.stack && g.reach ? (g.stack / g.reach).toFixed(2) : '—';
                    const gv = r.key === 'rake' ? (g.rake != null ? g.rake : g.forkOffset) : g[r.key];
                    return gv != null && String(gv).trim() !== '' ? `${gv}${r.unit}` : '—';
                  });
                  if (vals.every(v => v === '—')) return '';
                  if (uiState.onlyDiff && bikes.length > 1 && new Set(vals).size <= 1) return '';
                  return `
                    <tr class="geo-hover-row ${uiState.hoverGeoKey === r.key ? 'active-geo-row' : ''}" data-geo-key="${r.key}" data-geo-label="${r.label}" data-geo-unit="${r.unit}">
                      <td class="cmp-row-lbl">${r.label}</td>
                      ${vals.map(v => `<td class="mono">${v}</td>`).join('')}
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- SECTION 4: Unified Fixed-Column Detailed Specs (99spokes Spec1.png & Spec2.png) -->
      <div class="surface" style="overflow:hidden;">
        <div style="padding:18px 20px 10px;">
          <div class="section-kicker">DETAILED SPECIFICATIONS</div>
          <h3 style="margin:0;font-size:1.25rem;">完整零件規格細表 (Specs)</h3>
        </div>
        <div class="table-scroll">
          <table class="cmp-table cmp-fixed-table">
            <colgroup>
              <col style="width:195px;" />
              ${bikes.map(() => `<col style="width:${(100 / bikes.length).toFixed(2)}%;" />`).join('')}
            </colgroup>
            <thead>
              <tr>
                <th class="cmp-label-col">規格項目</th>
                ${bikes.map((b, idx) => `
                  <th style="border-bottom:3px solid ${SLOT_COLORS[idx]};">
                    <div style="font-weight:700;color:var(--text-primary);">${b.model}</div>
                    <div style="font-size:0.75rem;font-weight:500;color:var(--text-muted);">${b.year}${b.yearKind==='launch'?' 上市':''} ${b.brand}</div>
                  </th>
                `).join('')}
              </tr>
            </thead>
            <tbody>
              ${specSections.map(sec => {
                const rows = sec.rows.filter(r => {
                  const vals = bikes.map(b => cmpGetSpec(b, r.k));
                  if (vals.every(v => v === '—' || v === 'None' || v === '無')) return false;
                  if (uiState.onlyDiff && bikes.length > 1 && new Set(vals.map(v => String(v).toLowerCase())).size <= 1) return false;
                  return true;
                });
                if (!rows.length) return '';
                return `
                  <tr class="cmp-section-divider">
                    <td colspan="${bikes.length + 1}">${sec.title}</td>
                  </tr>
                  ${rows.map(r => `
                    <tr>
                      <td class="cmp-row-lbl">${r.label}</td>
                      ${bikes.map(b => `<td>${cmpGetSpec(b, r.k)}</td>`).join('')}
                    </tr>
                  `).join('')}
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    // Bind Compare events
    container.querySelector('#cmp-back-browse').addEventListener('click', () => {
      uiState.mode = 'browse';
      render(container);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    const quickAdd = container.querySelector('#cmp-quick-add');
    if (quickAdd) {
      quickAdd.addEventListener('change', e => {
        if (e.target.value) {
          addToCompare(e.target.value, quickAdd, container);
        }
      });
    }

    container.querySelector('#cmp-only-diff').addEventListener('change', e => {
      uiState.onlyDiff = e.target.checked;
      render(container);
    });

    container.querySelector('#cmp-clear-all').addEventListener('click', () => {
      uiState.compareIds = [];
      uiState.mode = 'browse';
      render(container);
    });

    container.querySelectorAll('[data-cmp-rm]').forEach(btn => {
      btn.addEventListener('click', () => removeFromCompare(btn.dataset.cmpRm, container));
    });

    container.querySelectorAll('[data-hm-scope]').forEach(btn => {
      btn.addEventListener('click', () => {
        uiState.heatmapScope = btn.dataset.hmScope;
        render(container);
      });
    });

    // Heatmap hover tooltip & click-to-add
    const hmTip = container.querySelector('#hm-tooltip');
    container.querySelectorAll('[data-tip]').forEach(el => {
      el.addEventListener('mouseenter', () => {
        if (hmTip) hmTip.textContent = el.dataset.tip;
      });
    });
    container.querySelectorAll('[data-pick-bike]').forEach(el => {
      el.style.cursor = 'pointer';
      el.addEventListener('click', () => {
        addToCompare(el.dataset.pickBike, el, container);
      });
    });

    // Geometry alignment toggle (BB vs Ground)
    container.querySelectorAll('[data-geo-align]').forEach(btn => {
      btn.addEventListener('click', () => {
        uiState.geoAlign = btn.dataset.geoAlign;
        container.querySelectorAll('[data-geo-align]').forEach(b => b.classList.toggle('active', b === btn));
        const svgWrap = container.querySelector('#cmp-geo-svg-wrap');
        if (svgWrap) svgWrap.innerHTML = buildGeoOverlaySvg(bikes, uiState.hoverGeoKey);
      });
    });

    // Geometry size selector (preserves scroll & dynamically updates SVG + table)
    container.querySelectorAll('[data-geo-size]').forEach(sel => {
      sel.addEventListener('change', e => {
        uiState.selectedSizes[sel.dataset.geoSize] = e.target.value;
        const y = window.scrollY;
        render(container);
        window.scrollTo(0, y);
      });
    });

    // Geometry row hover & click dynamically updates BOTH SVG overlay and delta readout
    function activateGeoRow(tr) {
      const key = tr.dataset.geoKey;
      uiState.hoverGeoKey = key;
      container.querySelectorAll('.geo-hover-row').forEach(r => r.classList.toggle('active-geo-row', r === tr));
      const svgWrap = container.querySelector('#cmp-geo-svg-wrap');
      if (svgWrap) {
        svgWrap.innerHTML = buildGeoOverlaySvg(bikes, key);
      }
      const deltaWrap = container.querySelector('#cmp-geo-delta-wrap');
      if (deltaWrap) {
        deltaWrap.innerHTML = buildGeoDeltaReadout(bikes, key, tr.dataset.geoLabel, tr.dataset.geoUnit);
      }
    }

    container.querySelectorAll('.geo-hover-row').forEach(tr => {
      tr.addEventListener('mouseenter', () => activateGeoRow(tr));
      tr.addEventListener('click', () => activateGeoRow(tr));
    });
  }

  function render(container, activeGlobalCat, focusId) {
    container.addEventListener('error', photoError, true);
    if(activeGlobalCat && activeGlobalCat!==uiState.globalCategory){
      uiState.globalCategory=activeGlobalCat;
      const c=activeGlobalCat==='urban'?'urban-ebike':activeGlobalCat;
      if(CATEGORY_META.some(x=>x.id===c)){uiState.category=c;uiState.page=1;}
    }
    wireDetailRoute(container,focusId);
    if (trendActive() && !detailId) { renderTrends(container); return; }
    if (uiState.mode === 'detail' && detailId) {
      renderBikeDetail(container);
      renderCompareDock(container);
      return;
    }
    document.title='參考市售產品 | BikeDesignGuideLine';

    if (uiState.mode === 'compare' && uiState.compareIds.length > 0) {
      renderCompare(container);
    } else {
      uiState.mode = 'browse';
      renderBrowse(container);
    }
    renderCompareDock(container);
  }

  return { render, renderCompareDock };
})();
