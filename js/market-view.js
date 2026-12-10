window.BIKE_GUIDE_VIEWS = window.BIKE_GUIDE_VIEWS || {};

window.BIKE_GUIDE_VIEWS.market = (function () {
  const MAX_COMPARE = 3;
  const SLOT_COLORS = ['#2ec4d6', '#84b825', '#8b2fc9'];
  const CATEGORY_META = [
    { id: 'all', label: '全部車款 (All)' },
    { id: 'emtb', label: 'E-MTB' },
    { id: 'mtb', label: 'MTB' },
    { id: 'urban-ebike', label: 'Urban E-Bike' },
    { id: 'road', label: 'Road' }
  ];

  const uiState = {
    mode: 'browse', // 'browse' | 'compare'
    category: 'all',
    brand: 'all',
    year: 'all',
    search: '',
    sortBy: 'spec-desc',
    compareIds: [],
    selectedSizes: {}, // { bikeId: 'M' }
    onlyDiff: false,
    heatmapScope: 'category', // 'category' | 'all'
    hoverGeoKey: 'stack',
    geoAlign: 'bb' // 'bb' | 'ground'
  };

  function getBikes() {
    return (window.BIKE_GUIDE_DATA && window.BIKE_GUIDE_DATA.marketBikes) || [];
  }

  function getBikeById(id) {
    return getBikes().find(b => b.id === id);
  }

  function formatPrice(bike) {
    if (bike.priceDisplay) return bike.priceDisplay;
    return bike.priceUsd ? `$${bike.priceUsd.toLocaleString()}` : '—';
  }

  function getCategoryLabel(cat) {
    const found = CATEGORY_META.find(c => c.id === cat);
    return found ? found.label : cat;
  }

  function getDefaultSize(bike) {
    const sizes = Object.keys(bike.geometry || {});
    if (!sizes.length) return 'M';
    if (bike.defaultSize && bike.geometry[bike.defaultSize]) return bike.defaultSize;
    return sizes[Math.floor(sizes.length / 2)];
  }

  function getSelectedSize(bike) {
    const saved = uiState.selectedSizes[bike.id];
    if (saved && bike.geometry && bike.geometry[saved]) return saved;
    const def = getDefaultSize(bike);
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
    if (!sourceEl || !dock) return;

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
          <img src="${bike.image}" alt="" />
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

    if ((!inMarket && bikes.length === 0) || (inMarket && uiState.mode === 'compare')) {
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
          <img src="${b.image}" alt="${b.model}" />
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
        uiState.mode = 'compare';
        const navBtn = document.getElementById('nav-market');
        if (navBtn && !navBtn.classList.contains('active')) {
          navBtn.click();
        } else {
          render(container);
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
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
    if (uiState.mode === 'browse') {
      updateBrowseButtons(container);
    } else {
      render(container);
    }
  }

  function removeFromCompare(bikeId, container) {
    uiState.compareIds = uiState.compareIds.filter(id => id !== bikeId);
    if (uiState.mode === 'compare' && uiState.compareIds.length === 0) {
      uiState.mode = 'browse';
    }
    render(container);
  }

  function plusIconSvg(isAdded) {
    if (isAdded) {
      return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
    }
    return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"></circle><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>`;
  }

  function updateBrowseButtons(container) {
    container.querySelectorAll('[data-add-compare]').forEach(btn => {
      const id = btn.dataset.addCompare;
      const idx = uiState.compareIds.indexOf(id);
      if (idx >= 0) {
        btn.classList.add('added');
        btn.style.background = SLOT_COLORS[idx];
        btn.style.borderColor = SLOT_COLORS[idx];
        btn.title = `已加入比較 #${idx + 1}（點擊移除）`;
        btn.innerHTML = plusIconSvg(true);
      } else {
        btn.classList.remove('added');
        btn.style.background = '';
        btn.style.borderColor = '';
        btn.title = '加入比較 (Add to Compare)';
        btn.innerHTML = plusIconSvg(false);
      }
    });
  }

  // =========================================================================
  // Spec Level Scatter / Density Heatmap SVG (99spokes Spec_Level.png)
  // =========================================================================
  function buildSpecHeatmapSvg(comparedBikes, allBikes) {
    const W = 820;
    const H = 370;
    const pad = { top: 24, right: 30, bottom: 48, left: 56 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;

    const cats = new Set(comparedBikes.map(b => b.category));
    const pool = (uiState.heatmapScope === 'category' && cats.size > 0
      ? allBikes.filter(b => cats.has(b.category))
      : allBikes).filter(b => typeof b.priceUsd === 'number' && b.priceUsd > 0);

    const prices = pool.map(b => b.priceUsd);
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
      const cx = xOf(b.priceUsd);
      const cy = yOf(b.specLevel);
      return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="26" fill="url(#spec-heat-grad)" opacity="0.28" pointer-events="none"/>`;
    }).join('');

    // Grey market dots
    const comparedSet = new Set(comparedBikes.map(b => b.id));
    const bgDots = pool.filter(b => !comparedSet.has(b.id)).map(b => {
      const cx = xOf(b.priceUsd);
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
      if (typeof b.priceUsd !== 'number' || b.priceUsd <= 0) return '';
      const cx = xOf(b.priceUsd);
      const cy = yOf(b.specLevel);
      const col = SLOT_COLORS[idx];
      const tip = `${b.year} ${b.brand} ${b.model}｜${formatPrice(b)}｜Spec ${b.specLevel.toFixed(1)}｜${b.weightKg ? b.weightKg + ' kg' : '重量未公布'}`;
      return `
        <g class="hm-dot-fg" data-tip="${tip.replace(/"/g, '&quot;')}">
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
              <text x="${x.toFixed(1)}" y="${H - pad.bottom + 20}" text-anchor="middle" font-size="11" font-family="JetBrains Mono, monospace" fill="var(--text-muted)">$${p.toLocaleString()}</text>
            `;
          }).join('')}

          <!-- Axes -->
          <line x1="${pad.left}" y1="${pad.top}" x2="${pad.left}" y2="${H - pad.bottom}" stroke="var(--text-secondary)" stroke-width="1.4"/>
          <line x1="${pad.left}" y1="${H - pad.bottom}" x2="${W - pad.right}" y2="${H - pad.bottom}" stroke="var(--text-secondary)" stroke-width="1.4"/>

          <!-- Axis labels & Value Quadrant Hints -->
          <text x="${pad.left + 8}" y="${pad.top + 14}" font-size="10.5" fill="var(--status-ok)" font-weight="600">▲ 高規格 / 高 CP 值區 (越左上越超值)</text>
          <text x="${W - pad.right - 8}" y="${H - pad.bottom - 10}" text-anchor="end" font-size="10.5" fill="var(--text-muted)">溢價 / 品牌精品區 ▶</text>
          <text x="${pad.left + plotW / 2}" y="${H - 8}" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--text-secondary)">建議售價 MSRP (USD)</text>
          <text x="16" y="${pad.top + plotH / 2}" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--text-secondary)" transform="rotate(-90 16 ${pad.top + plotH / 2})">Spec Level 配置等級 (1–10)</text>

          <!-- Trend band -->
          <line x1="${trendX1.toFixed(1)}" y1="${trendY1.toFixed(1)}" x2="${trendX2.toFixed(1)}" y2="${trendY2.toFixed(1)}" stroke="var(--border-strong)" stroke-width="1.4" stroke-dasharray="5 4"/>

          ${heatBlobs}
          ${bgDots}
          ${fgDots}
        </svg>
        <div class="heatmap-tooltip" id="hm-tooltip">滑鼠移至圓點檢視市售車款定位；點擊灰色圓點可直接加入比較</div>
      </div>
    `;
  }

  // =========================================================================
  // Overlaid Parametric Geometry Wireframe SVG (99spokes Dynamic Highlight)
  // =========================================================================
  function buildGeoOverlaySvg(comparedBikes, activeGeoKey) {
    const W = 460;
    const H = 315;
    const key = activeGeoKey || uiState.hoverGeoKey || 'stack';
    const alignGround = uiState.geoAlign === 'ground' || key === 'bbHeight' || key === 'standover' || key === 'trail';

    // Step 1: Compute exact physical coordinates in mm (X right, Y up)
    const models = comparedBikes.map((b, idx) => {
      const sz = getSelectedSize(b);
      const g = (b.geometry && b.geometry[sz]) || {};
      const col = SLOT_COLORS[idx];

      const reach = g.reach || 450;
      const stack = g.stack || 620;
      const cs = g.chainstay || 440;
      const wheelStr = String(g.wheels || b.summarySpecs.wheelSize || '29');
      const isRoad = b.category === 'road' || wheelStr.includes('700');
      const is26 = wheelStr.includes('26');
      const isMX = /mx|mullet|27\.5/i.test(wheelStr) && !wheelStr.startsWith('29" / 29');
      const rFront = isRoad ? 342 : is26 ? 332 : 372;
      const rRear = isRoad ? 342 : is26 ? 332 : (isMX ? 354 : 372);

      const bbDrop = g.bbDrop != null
        ? g.bbDrop
        : (g.bbHeight != null ? Math.max(10, rRear - g.bbHeight) : (isRoad ? 70 : 32));
      const bbHeight = g.bbHeight != null ? g.bbHeight : (rRear - bbDrop);

      const htaDeg = g.headTubeAngle || (isRoad ? 73.0 : 65.0);
      const staDeg = g.seatTubeAngle || (isRoad ? 73.5 : 76.5);
      const hta = (htaDeg * Math.PI) / 180;
      const sta = (staDeg * Math.PI) / 180;
      const stLen = g.seatTube || (isRoad ? 510 : 430);
      const htLen = g.headTube || 120;
      const rake = g.rake != null ? g.rake : 44;
      const stemLen = g.stem || (isRoad ? 100 : 45);
      const crankLen = g.crank || 170;

      // Base BB coordinates in mm
      const bbX = 0;
      const bbY = alignGround ? bbHeight : 0;
      const groundY = bbY - bbHeight;

      // Rear axle
      const rearDx = Math.sqrt(Math.max(10000, cs * cs - bbDrop * bbDrop));
      const rx = bbX - rearDx;
      const ry = bbY + bbDrop;

      // Head tube top & bottom
      const htTopX = bbX + reach;
      const htTopY = bbY + stack;
      const htBotX = htTopX + Math.cos(hta) * htLen;
      const htBotY = htTopY - Math.sin(hta) * htLen;

      // Front axle
      let fx;
      if (g.wheelbase) {
        fx = rx + g.wheelbase;
      } else if (g.frontCenter) {
        fx = bbX + Math.sqrt(Math.max(10000, g.frontCenter * g.frontCenter - bbDrop * bbDrop));
      } else {
        const dropToAxle = htBotY - (bbY + bbDrop);
        fx = htBotX + dropToAxle / Math.tan(hta) + rake / Math.sin(hta);
      }
      const fy = bbY + (rFront - bbHeight); // exact front axle height above ground

      // Seat tube top, seatpost stub, seatstay junction
      const stTopX = bbX - Math.cos(sta) * stLen;
      const stTopY = bbY + Math.sin(sta) * stLen;
      const spX = stTopX - Math.cos(sta) * 110;
      const spY = stTopY + Math.sin(sta) * 110;
      const ssX = bbX - Math.cos(sta) * (stLen * 0.84);
      const ssY = bbY + Math.sin(sta) * (stLen * 0.84);

      // Effective Top Tube horizontal intersection on seat-tube axis at htTopY
      const ettSeatX = bbX - (stack / Math.tan(sta));

      // Steerer axis intersection with ground (for Trail & HTA)
      const steererGroundX = htTopX + (htTopY - groundY) / Math.tan(hta);
      // Point on steerer axis at front axle height (for Rake visualization)
      const steererAtAxleX = htTopX + (htTopY - fy) / Math.tan(hta);

      // Standover reference point (mid top tube)
      const soX = (ssX + htTopX) * 0.5;
      const soY = g.standover != null ? (groundY + g.standover) : ((ssY + htTopY) * 0.5);

      // Stem / bar point
      const stemAng = ((90 - htaDeg) - 6) * Math.PI / 180;
      const barX = htTopX + Math.cos(stemAng) * stemLen;
      const barY = htTopY + 18 + Math.sin(stemAng) * stemLen;

      return {
        bike: b, idx, sz, g, col,
        bbX, bbY, groundY, rx, ry, fx, fy, rFront, rRear,
        htTopX, htTopY, htBotX, htBotY,
        stTopX, stTopY, spX, spY, ssX, ssY,
        ettSeatX, steererGroundX, steererAtAxleX, soX, soY,
        barX, barY, htaDeg, staDeg, hta, sta, crankLen
      };
    });

    // Step 2: Auto-fit bounding box to SVG viewport
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    models.forEach(m => {
      minX = Math.min(minX, m.rx - m.rRear);
      maxX = Math.max(maxX, m.fx + m.rFront, m.steererGroundX);
      minY = Math.min(minY, m.groundY);
      maxY = Math.max(maxY, m.spY + 20, m.htTopY + 60, m.barY + 20);
    });
    const padL = 26, padR = 26, padT = 30, padB = 34;
    const sc = Math.min((W - padL - padR) / Math.max(100, maxX - minX), (H - padT - padB) / Math.max(100, maxY - minY));
    const offsetX = padL + ((W - padL - padR) - (maxX - minX) * sc) * 0.5 - minX * sc;
    const offsetY = H - padB + minY * sc;
    const sx = x => offsetX + x * sc;
    const sy = y => offsetY - y * sc;

    // Step 3: Base wireframes (dimmed slightly so dynamic highlight pops!)
    const baseOpacity = 0.48;
    const wireframes = models.map(m => {
      const rx = sx(m.rx), ry = sy(m.ry), fx = sx(m.fx), fy = sy(m.fy);
      const bbx = sx(m.bbX), bby = sy(m.bbY);
      const htTx = sx(m.htTopX), htTy = sy(m.htTopY), htBx = sx(m.htBotX), htBy = sy(m.htBotY);
      const stTx = sx(m.stTopX), stTy = sy(m.stTopY), spx = sx(m.spX), spy = sy(m.spY);
      const ssx = sx(m.ssX), ssy = sy(m.ssY);
      const rR = m.rRear * sc, rF = m.rFront * sc;
      const wheelW = key === 'wheels' ? 4.4 : 2.6;
      const wheelOp = key === 'wheels' ? 0.95 : 0.42;

      return `
        <g stroke="${m.col}" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="${rx.toFixed(1)}" cy="${ry.toFixed(1)}" r="${rR.toFixed(1)}" stroke-width="${wheelW}" opacity="${wheelOp}"/>
          <circle cx="${fx.toFixed(1)}" cy="${fy.toFixed(1)}" r="${rF.toFixed(1)}" stroke-width="${wheelW}" opacity="${wheelOp}"/>
          <g opacity="${baseOpacity}">
            <line x1="${rx.toFixed(1)}" y1="${ry.toFixed(1)}" x2="${bbx.toFixed(1)}" y2="${bby.toFixed(1)}" stroke-width="2.8"/>
            <line x1="${rx.toFixed(1)}" y1="${ry.toFixed(1)}" x2="${ssx.toFixed(1)}" y2="${ssy.toFixed(1)}" stroke-width="2.4"/>
            <line x1="${bbx.toFixed(1)}" y1="${bby.toFixed(1)}" x2="${stTx.toFixed(1)}" y2="${stTy.toFixed(1)}" stroke-width="3"/>
            <line x1="${stTx.toFixed(1)}" y1="${stTy.toFixed(1)}" x2="${spx.toFixed(1)}" y2="${spy.toFixed(1)}" stroke-width="2" stroke-dasharray="3 2"/>
            <line x1="${ssx.toFixed(1)}" y1="${ssy.toFixed(1)}" x2="${htTx.toFixed(1)}" y2="${htTy.toFixed(1)}" stroke-width="2.8"/>
            <line x1="${bbx.toFixed(1)}" y1="${bby.toFixed(1)}" x2="${htBx.toFixed(1)}" y2="${htBy.toFixed(1)}" stroke-width="3.1"/>
            <line x1="${htTx.toFixed(1)}" y1="${htTy.toFixed(1)}" x2="${htBx.toFixed(1)}" y2="${htBy.toFixed(1)}" stroke-width="3.5"/>
            <line x1="${htBx.toFixed(1)}" y1="${htBy.toFixed(1)}" x2="${fx.toFixed(1)}" y2="${fy.toFixed(1)}" stroke-width="2.8"/>
          </g>
        </g>
      `;
    }).join('');

    // Step 4: Dynamic highlight overlay for activeGeoKey
    function drawDimLine(x1, y1, x2, y2, col, dashed = false) {
      return `
        <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"
          stroke="${col}" stroke-width="2.6" ${dashed ? 'stroke-dasharray="4 3"' : ''} stroke-linecap="round"/>
        <circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="3.4" fill="${col}"/>
        <circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="3.4" fill="${col}"/>
      `;
    }

    const highlights = models.map(m => {
      const col = m.col;
      const bbx = sx(m.bbX), bby = sy(m.bbY);
      const rx = sx(m.rx), ry = sy(m.ry), fx = sx(m.fx), fy = sy(m.fy);
      const htTx = sx(m.htTopX), htTy = sy(m.htTopY), htBx = sx(m.htBotX), htBy = sy(m.htBotY);
      const stTx = sx(m.stTopX), stTy = sy(m.stTopY);
      const gY = sy(m.groundY);
      const off = m.idx * 5; // subtle pixel stagger so multi-bike lines never hide each other

      switch (key) {
        case 'stack':
          return `
            <line x1="${bbx.toFixed(1)}" y1="${htTy.toFixed(1)}" x2="${htTx.toFixed(1)}" y2="${htTy.toFixed(1)}" stroke="${col}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.7"/>
            ${drawDimLine(bbx + off, bby, bbx + off, htTy, col)}
          `;
        case 'reach':
          return `
            <line x1="${bbx.toFixed(1)}" y1="${bby.toFixed(1)}" x2="${bbx.toFixed(1)}" y2="${htTy.toFixed(1)}" stroke="${col}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.7"/>
            ${drawDimLine(bbx, htTy - off, htTx, htTy - off, col)}
          `;
        case 'stackReach':
          return `
            ${drawDimLine(bbx + off, bby, bbx + off, htTy, col)}
            ${drawDimLine(bbx, htTy - off, htTx, htTy - off, col)}
          `;
        case 'topTube': {
          const ex = sx(m.ettSeatX);
          return `
            <line x1="${stTx.toFixed(1)}" y1="${stTy.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${htTy.toFixed(1)}" stroke="${col}" stroke-width="1.3" stroke-dasharray="3 3" opacity="0.7"/>
            ${drawDimLine(ex, htTy - off, htTx, htTy - off, col)}
          `;
        }
        case 'seatTube':
          return `<line x1="${bbx.toFixed(1)}" y1="${bby.toFixed(1)}" x2="${stTx.toFixed(1)}" y2="${stTy.toFixed(1)}" stroke="${col}" stroke-width="5.2" stroke-linecap="round"/>
            <circle cx="${bbx.toFixed(1)}" cy="${bby.toFixed(1)}" r="3.8" fill="${col}"/>
            <circle cx="${stTx.toFixed(1)}" cy="${stTy.toFixed(1)}" r="3.8" fill="${col}"/>`;
        case 'seatTubeAngle': {
          const rArc = 38 + m.idx * 9;
          const xStart = bbx - rArc;
          const xEnd = bbx - Math.cos(m.sta) * rArc;
          const yEnd = bby - Math.sin(m.sta) * rArc;
          return `
            <line x1="${(bbx - rArc - 10).toFixed(1)}" y1="${bby.toFixed(1)}" x2="${bbx.toFixed(1)}" y2="${bby.toFixed(1)}" stroke="${col}" stroke-width="1.4" stroke-dasharray="3 2"/>
            <line x1="${bbx.toFixed(1)}" y1="${bby.toFixed(1)}" x2="${stTx.toFixed(1)}" y2="${stTy.toFixed(1)}" stroke="${col}" stroke-width="4" stroke-linecap="round"/>
            <path d="M ${xStart.toFixed(1)} ${bby.toFixed(1)} A ${rArc} ${rArc} 0 0 1 ${xEnd.toFixed(1)} ${yEnd.toFixed(1)}" fill="none" stroke="${col}" stroke-width="2.4"/>
          `;
        }
        case 'headTube':
          return `<line x1="${htTx.toFixed(1)}" y1="${htTy.toFixed(1)}" x2="${htBx.toFixed(1)}" y2="${htBy.toFixed(1)}" stroke="${col}" stroke-width="6" stroke-linecap="round"/>
            <circle cx="${htTx.toFixed(1)}" cy="${htTy.toFixed(1)}" r="3.8" fill="${col}"/>
            <circle cx="${htBx.toFixed(1)}" cy="${htBy.toFixed(1)}" r="3.8" fill="${col}"/>`;
        case 'headTubeAngle': {
          const sgx = sx(m.steererGroundX);
          const rArc = 34 + m.idx * 8;
          const xStart = sgx - rArc;
          const xEnd = sgx - Math.cos(m.hta) * rArc;
          const yEnd = gY - Math.sin(m.hta) * rArc;
          return `
            <line x1="${htTx.toFixed(1)}" y1="${htTy.toFixed(1)}" x2="${sgx.toFixed(1)}" y2="${gY.toFixed(1)}" stroke="${col}" stroke-width="2.4" stroke-dasharray="4 3"/>
            <path d="M ${xStart.toFixed(1)} ${gY.toFixed(1)} A ${rArc} ${rArc} 0 0 1 ${xEnd.toFixed(1)} ${yEnd.toFixed(1)}" fill="none" stroke="${col}" stroke-width="2.5"/>
          `;
        }
        case 'bbDrop':
          return `
            <line x1="${rx.toFixed(1)}" y1="${ry.toFixed(1)}" x2="${fx.toFixed(1)}" y2="${ry.toFixed(1)}" stroke="${col}" stroke-width="1.3" stroke-dasharray="4 3" opacity="0.75"/>
            ${drawDimLine(bbx + off, ry, bbx + off, bby, col)}
          `;
        case 'bbHeight':
          return drawDimLine(bbx + off, gY, bbx + off, bby, col);
        case 'frontCenter':
          return drawDimLine(bbx, bby + off, fx, fy + off, col);
        case 'chainstay':
          return `<line x1="${rx.toFixed(1)}" y1="${ry.toFixed(1)}" x2="${bbx.toFixed(1)}" y2="${bby.toFixed(1)}" stroke="${col}" stroke-width="5.2" stroke-linecap="round"/>
            <circle cx="${rx.toFixed(1)}" cy="${ry.toFixed(1)}" r="3.8" fill="${col}"/>
            <circle cx="${bbx.toFixed(1)}" cy="${bby.toFixed(1)}" r="3.8" fill="${col}"/>`;
        case 'wheelbase': {
          const yLine = gY + 12 + m.idx * 6;
          return `
            <line x1="${rx.toFixed(1)}" y1="${ry.toFixed(1)}" x2="${rx.toFixed(1)}" y2="${yLine.toFixed(1)}" stroke="${col}" stroke-width="1" stroke-dasharray="2 2" opacity="0.6"/>
            <line x1="${fx.toFixed(1)}" y1="${fy.toFixed(1)}" x2="${fx.toFixed(1)}" y2="${yLine.toFixed(1)}" stroke="${col}" stroke-width="1" stroke-dasharray="2 2" opacity="0.6"/>
            ${drawDimLine(rx, yLine, fx, yLine, col)}
          `;
        }
        case 'rake': {
          const stAx = sx(m.steererAtAxleX);
          return `
            <line x1="${htTx.toFixed(1)}" y1="${htTy.toFixed(1)}" x2="${stAx.toFixed(1)}" y2="${fy.toFixed(1)}" stroke="${col}" stroke-width="1.8" stroke-dasharray="4 3"/>
            <line x1="${htBx.toFixed(1)}" y1="${htBy.toFixed(1)}" x2="${fx.toFixed(1)}" y2="${fy.toFixed(1)}" stroke="${col}" stroke-width="3.6"/>
            ${drawDimLine(stAx, fy, fx, fy, col)}
          `;
        }
        case 'trail': {
          const sgx = sx(m.steererGroundX);
          return `
            <line x1="${htTx.toFixed(1)}" y1="${htTy.toFixed(1)}" x2="${sgx.toFixed(1)}" y2="${gY.toFixed(1)}" stroke="${col}" stroke-width="1.8" stroke-dasharray="4 3"/>
            <line x1="${fx.toFixed(1)}" y1="${fy.toFixed(1)}" x2="${fx.toFixed(1)}" y2="${gY.toFixed(1)}" stroke="${col}" stroke-width="1.4" stroke-dasharray="3 2"/>
            ${drawDimLine(fx, gY + off, sgx, gY + off, col)}
          `;
        }
        case 'standover': {
          const sox = sx(m.soX) + off;
          const soy = sy(m.soY);
          return drawDimLine(sox, gY, sox, soy, col);
        }
        case 'stem':
        case 'handlebar': {
          const bx = sx(m.barX), by = sy(m.barY);
          return `
            <line x1="${htTx.toFixed(1)}" y1="${htTy.toFixed(1)}" x2="${htTx.toFixed(1)}" y2="${(htTy - 7).toFixed(1)}" stroke="${col}" stroke-width="3"/>
            ${drawDimLine(htTx, htTy - 7, bx, by, col)}
            <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="5" fill="none" stroke="${col}" stroke-width="2.2"/>
          `;
        }
        case 'crank': {
          const crPx = m.crankLen * sc;
          return `
            <circle cx="${bbx.toFixed(1)}" cy="${bby.toFixed(1)}" r="${crPx.toFixed(1)}" fill="none" stroke="${col}" stroke-width="1.6" stroke-dasharray="4 3"/>
            ${drawDimLine(bbx, bby, bbx + crPx, bby, col)}
          `;
        }
        case 'wheels':
          return `
            ${drawDimLine(rx - m.rRear * sc, ry, rx + m.rRear * sc, ry, col, true)}
            ${drawDimLine(fx - m.rFront * sc, fy, fx + m.rFront * sc, fy, col, true)}
          `;
        default:
          return '';
      }
    }).join('');

    const refBbX = sx(models[0].bbX);
    const refBbY = sy(models[0].bbY);
    const refGroundY = sy(models[0].groundY);

    return `
      <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" role="img" aria-label="車架幾何動態疊圖比較">
        <!-- Ground plane -->
        <line x1="16" y1="${refGroundY.toFixed(1)}" x2="${W - 16}" y2="${refGroundY.toFixed(1)}" stroke="var(--border-strong)" stroke-width="1.4" stroke-dasharray="6 4"/>
        <!-- BB Crosshair -->
        <line x1="${refBbX.toFixed(1)}" y1="18" x2="${refBbX.toFixed(1)}" y2="${refGroundY.toFixed(1)}" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="3 3" opacity="0.7"/>
        ${wireframes}
        ${highlights}
        <circle cx="${refBbX.toFixed(1)}" cy="${refBbY.toFixed(1)}" r="4" fill="var(--text-primary)" stroke="var(--bg-surface)" stroke-width="1.4"/>
        <text x="16" y="18" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700" fill="var(--accent-primary)">
          動態標註：${key.toUpperCase()} ｜ ${alignGround ? '地面水平對齊' : 'BB 五通對齊'}
        </text>
      </svg>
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
  function renderBrowse(container) {
    const allBikes = getBikes();
    const brands = Array.from(new Set(allBikes.map(b => b.brand))).sort();
    const years = Array.from(new Set(allBikes.map(b => b.year))).sort((a, b) => b - a);
    const yearRangeText = years.length > 1 ? `${years[years.length - 1]}–${years[0]}` : `${years[0] || 2025}`;

    let filtered = allBikes.filter(b => {
      if (uiState.category !== 'all' && b.category !== uiState.category) return false;
      if (uiState.brand !== 'all' && b.brand !== uiState.brand) return false;
      if (uiState.year !== 'all' && String(b.year) !== uiState.year) return false;
      if (uiState.search.trim()) {
        const q = uiState.search.trim().toLowerCase();
        const hay = `${b.year} ${b.brand} ${b.model} ${b.subcategory} ${b.summarySpecs.motor || ''} ${b.summarySpecs.groupset || ''} ${b.summarySpecs.fork || ''} ${b.analysis || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    filtered.sort((a, b) => {
      if (uiState.sortBy === 'price-asc') return (a.priceUsd || 99999) - (b.priceUsd || 99999);
      if (uiState.sortBy === 'price-desc') return (b.priceUsd || 0) - (a.priceUsd || 0);
      if (uiState.sortBy === 'weight-asc') return (a.weightKg || 99) - (b.weightKg || 99);
      if (uiState.sortBy === 'year-desc') return (b.year - a.year) || (b.specLevel - a.specLevel);
      return (b.specLevel || 0) - (a.specLevel || 0);
    });

    const catCounts = { all: allBikes.length };
    CATEGORY_META.slice(1).forEach(c => {
      catCounts[c.id] = allBikes.filter(b => b.category === c.id).length;
    });

    container.innerHTML = `
      <div class="section-header">
        <div>
          <div class="section-kicker">MODULE 09 · MARKET REFERENCE BIKES (${yearRangeText})</div>
          <h2>參考市售產品與 99spokes 式多車比較</h2>
          <p class="section-desc">收錄 14 大主力品牌（Amflow、Aventon、BH、Canyon、Cannondale、Cube、Norco、Orbea、Santa Cruz、Scott、Specialized、Unno、Trek、Yeti）經官方網站交叉查核之 ${yearRangeText} 最新市售車款，涵蓋 E-MTB、MTB、Urban E-Bike 與 Road。點擊 <strong>+ Add to Compare</strong> 呼叫獨角獸將車款拉入右上角比較車庫（最多 3 台），進入完整規格、等級熱力圖與幾何疊圖比較。</p>
        </div>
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
          <input type="text" id="market-search-input" class="market-search" value="${uiState.search.replace(/"/g, '&quot;')}" placeholder="搜尋車款、電機 (Avinox / Bosch / TQ)、變速器..." />
          <select id="market-brand-select" class="market-select">
            <option value="all">全部品牌 (${brands.length} 家)</option>
            ${brands.map(br => `<option value="${br}" ${uiState.brand === br ? 'selected' : ''}>${br}</option>`).join('')}
          </select>
          <select id="market-year-select" class="market-select">
            <option value="all" ${uiState.year === 'all' ? 'selected' : ''}>全部年份 (${yearRangeText})</option>
            ${years.map((yr, idx) => `<option value="${yr}" ${uiState.year === String(yr) ? 'selected' : ''}>${yr}${idx === 0 ? ' 最新' : ''}</option>`).join('')}
          </select>
          <select id="market-sort-select" class="market-select">
            <option value="spec-desc" ${uiState.sortBy === 'spec-desc' ? 'selected' : ''}>排序：Spec Level 等級高→低</option>
            <option value="price-asc" ${uiState.sortBy === 'price-asc' ? 'selected' : ''}>排序：售價 低→高</option>
            <option value="price-desc" ${uiState.sortBy === 'price-desc' ? 'selected' : ''}>排序：售價 高→低</option>
            <option value="weight-asc" ${uiState.sortBy === 'weight-asc' ? 'selected' : ''}>排序：重量 輕→重</option>
            <option value="year-desc" ${uiState.sortBy === 'year-desc' ? 'selected' : ''}>排序：年份最新</option>
          </select>
        </div>

        <!-- Brand quick pills -->
        <div class="market-brand-pills">
          <button type="button" class="cat-pill ${uiState.brand === 'all' ? 'active' : ''}" data-mbrand="all">全部品牌</button>
          ${brands.map(br => `
            <button type="button" class="cat-pill ${uiState.brand === br ? 'active' : ''}" data-mbrand="${br}">${br}</button>
          `).join('')}
        </div>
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
        ${uiState.compareIds.length ? `<button type="button" class="btn-primary" id="browse-go-compare" style="padding:6px 12px;font-size:0.8rem;">立即比較已選 ${uiState.compareIds.length} 台車 ➔</button>` : ''}
      </div>

      <div class="market-grid">
        ${filtered.length ? filtered.map(b => {
          const cmpIdx = uiState.compareIds.indexOf(b.id);
          const isAdded = cmpIdx >= 0;
          return `
            <article class="market-card simple-bike-card surface" data-bike-card="${b.id}" role="button" tabindex="0" aria-label="檢視 ${b.year} ${b.brand} ${b.model} 規格與幾何">
              <button type="button" class="card-plus-btn ${isAdded ? 'added' : ''}" data-add-compare="${b.id}"
                style="${isAdded ? `background:${SLOT_COLORS[cmpIdx]};border-color:${SLOT_COLORS[cmpIdx]};` : ''}"
                title="${isAdded ? `已加入比較 #${cmpIdx + 1}（點擊移除）` : '加入比較 (Add to Compare)'}"
                aria-label="${isAdded ? '從比較移除' : '加入比較'}">
                ${plusIconSvg(isAdded)}
              </button>
              <div class="market-card-media simple-card-media">
                <img src="${b.image}" alt="${b.year} ${b.brand} ${b.model}" loading="lazy" />
              </div>
              <div class="simple-card-info">
                <div class="simple-card-meta">${b.year} ${b.brand}</div>
                <h3 class="simple-card-title">${b.model}</h3>
                <div class="simple-card-price">${formatPrice(b)}</div>
              </div>
            </article>
          `;
        }).join('') : `<div class="surface surface-pad" style="grid-column:1/-1;text-align:center;color:var(--text-secondary);">找不到符合條件的車款，請清除篩選條件再試。</div>`}
      </div>
    `;

    // Bind events
    container.querySelectorAll('[data-mcat]').forEach(btn => {
      btn.addEventListener('click', () => {
        uiState.category = btn.dataset.mcat;
        render(container);
      });
    });

    container.querySelectorAll('[data-mbrand]').forEach(btn => {
      btn.addEventListener('click', () => {
        uiState.brand = btn.dataset.mbrand;
        render(container);
      });
    });

    container.querySelector('#market-brand-select').addEventListener('change', e => {
      uiState.brand = e.target.value;
      render(container);
    });
    container.querySelector('#market-year-select').addEventListener('change', e => {
      uiState.year = e.target.value;
      render(container);
    });
    container.querySelector('#market-sort-select').addEventListener('change', e => {
      uiState.sortBy = e.target.value;
      render(container);
    });
    const searchEl = container.querySelector('#market-search-input');
    searchEl.addEventListener('input', e => {
      uiState.search = e.target.value;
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

    function openBikeDetail(id) {
      if (!uiState.compareIds.includes(id)) {
        if (uiState.compareIds.length >= MAX_COMPARE) {
          uiState.compareIds[MAX_COMPARE - 1] = id;
        } else {
          uiState.compareIds.push(id);
        }
      }
      uiState.mode = 'compare';
      render(container);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    container.querySelectorAll('[data-bike-card]').forEach(card => {
      card.addEventListener('click', () => openBikeDetail(card.dataset.bikeCard));
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openBikeDetail(card.dataset.bikeCard);
        }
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
      { label: 'Fork 前叉', get: b => b.summarySpecs.fork },
      { label: 'Shock 後避震', get: b => b.summarySpecs.shock || '—' },
      { label: 'Wheels 輪組', get: b => b.summarySpecs.wheels },
      { label: 'Wheel Size 輪徑', get: b => b.summarySpecs.wheelSize, mono: true },
      { label: 'Brakes 煞車', get: b => b.summarySpecs.brakes },
      { label: 'Motor 馬達', get: b => b.summarySpecs.motor || '無（人力車）' },
      { label: 'Battery 電池', get: b => b.summarySpecs.battery || '—' },
      { label: 'Groupset 變速套件', get: b => b.summarySpecs.groupset },
      { label: 'Drivetrain 傳動形式', get: b => b.summarySpecs.drivetrain },
      { label: 'Suspension 避震結構', get: b => b.summarySpecs.suspension },
      { label: 'Front Travel 前行程', get: b => b.summarySpecs.frontTravel || '—', mono: true },
      { label: 'Rear Travel 後行程', get: b => b.summarySpecs.rearTravel || '—', mono: true },
      { label: '官網連結 Brand Site', get: b => b.brandUrl, isLink: true },
      { label: '工程分析 Summary', get: b => b.analysis }
    ]);

    const geoRows = [
      { key: 'wheels', label: 'Wheels 輪徑', unit: '' },
      { key: 'stack', label: 'Stack 堆高', unit: ' mm' },
      { key: 'reach', label: 'Reach 前伸量', unit: ' mm' },
      { key: 'stackReach', label: 'Stack / Reach Ratio', unit: '' },
      { key: 'topTube', label: 'Top Tube 上管水平長', unit: ' mm' },
      { key: 'seatTube', label: 'Seat Tube 立管長', unit: ' mm' },
      { key: 'seatTubeAngle', label: 'Seat Tube Angle 座管角', unit: '°' },
      { key: 'headTube', label: 'Head Tube 頭管長', unit: ' mm' },
      { key: 'headTubeAngle', label: 'Head Tube Angle 頭管角', unit: '°' },
      { key: 'bbDrop', label: 'BB Drop 五通下沉', unit: ' mm' },
      { key: 'bbHeight', label: 'BB Height 五通離地高', unit: ' mm' },
      { key: 'frontCenter', label: 'Front Center 前中心距', unit: ' mm' },
      { key: 'chainstay', label: 'Chainstay 後下叉長 (RC)', unit: ' mm' },
      { key: 'wheelbase', label: 'Wheelbase 軸距', unit: ' mm' },
      { key: 'rake', label: 'Fork Rake 前叉偏移', unit: ' mm' },
      { key: 'trail', label: 'Trail 拖曳距', unit: ' mm' },
      { key: 'standover', label: 'Standover 跨高', unit: ' mm' },
      { key: 'stem', label: 'Stem 龍頭長', unit: ' mm' },
      { key: 'crank', label: 'Crank 曲柄長', unit: ' mm' },
      { key: 'handlebar', label: 'Handlebar 車把寬', unit: ' mm' }
    ];

    const specSections = [
      {
        title: 'Frameset & Cockpit 車架與座艙',
        rows: [
          { label: 'Frame 車架', k: 'frame' },
          { label: 'Fork 前叉', k: 'fork' },
          { label: 'Shock 後避震', k: 'shock' },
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
          { label: 'Rear Derailleur 後變', k: 'rearDerailleur' },
          { label: 'Crank 曲柄大盤', k: 'crank' },
          { label: 'Shifters 變把', k: 'shifters' },
          { label: 'Cassette 飛輪', k: 'cassette' },
          { label: 'Chain / Belt 鏈條/皮帶', k: 'chain' },
          { label: 'Brakes 煞車卡鉗', k: 'brakes' }
        ]
      },
      {
        title: 'Wheels 輪組與外胎',
        rows: [
          { label: 'Rims / Wheelset 輪組', k: 'rims' },
          { label: 'Tires 外胎', k: 'tires' },
          { label: 'Disc Rotors 碟盤', k: 'rotors' }
        ]
      },
      {
        title: 'Electric Components 電控系統',
        rows: [
          { label: 'Motor 馬達', k: 'motor' },
          { label: 'Battery 電池', k: 'battery' },
          { label: 'Display 顯示器', k: 'display' },
          { label: 'Charger 充電器', k: 'charger' }
        ]
      }
    ];

    // Auto-generated side-by-side insight banner
    const cheapest = [...bikes].sort((a, b) => a.priceUsd - b.priceUsd)[0];
    const highestSpec = [...bikes].sort((a, b) => b.specLevel - a.specLevel)[0];
    const lightest = bikes.filter(b => b.weightKg).sort((a, b) => a.weightKg - b.weightKg)[0];
    const autoSummary = bikes.length > 1
      ? `本次對比 ${bikes.length} 台車：<strong>${highestSpec.brand} ${highestSpec.model}</strong> 配置等級最高（Spec Level ${highestSpec.specLevel.toFixed(1)}），<strong>${cheapest.brand} ${cheapest.model}</strong> 入手價最低（${formatPrice(cheapest)}）${lightest ? `，<strong>${lightest.brand} ${lightest.model}</strong> 整車最輕（${lightest.weightKg} kg）` : ''}。`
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
          <table class="cmp-table">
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
                      <img src="${b.image}" alt="${b.year} ${b.brand} ${b.model}" />
                    </div>
                    <div class="cmp-bike-name">${b.model}</div>
                    <div class="cmp-bike-meta">${b.year} ${b.brand}</div>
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
            <div style="font-size:0.82rem;color:var(--text-secondary);margin-top:2px;">依據車架材質、避震/前叉等級、輪組、變速套件、煞車與電機系統加權評分（1–10 分），呈現市售車款在價格與規格光譜中的性價比落點。</div>
          </div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="cat-pill ${uiState.heatmapScope === 'category' ? 'active' : ''}" data-hm-scope="category">僅顯示同車種背景點</button>
            <button type="button" class="cat-pill ${uiState.heatmapScope === 'all' ? 'active' : ''}" data-hm-scope="all">顯示全市場 ${allBikes.length} 台背景點</button>
          </div>
        </div>

        ${buildSpecHeatmapSvg(bikes, allBikes)}

        <div class="hm-legend">
          ${bikes.map((b, idx) => `
            <span class="hm-legend-item"><span class="slot-dot" style="background:${SLOT_COLORS[idx]};"></span> ${b.brand} ${b.model} (${formatPrice(b)} · ${b.specLevel.toFixed(1)})</span>
          `).join('')}
          <span class="hm-legend-item"><span class="slot-dot" style="background:var(--text-muted);opacity:0.45;"></span> 同級市售車款 (Similar Bikes)</span>
        </div>
      </div>

      <!-- SECTION 3: Geometry Overlay & Size-Selectable Table (99spokes CL.png) -->
      <div class="surface surface-pad" style="margin-bottom:22px;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
          <div>
            <div class="section-kicker">GEOMETRY COMPARISON</div>
            <h3 style="margin:0;font-size:1.25rem;">幾何疊圖與多尺寸對照 (Geometry)</h3>
            <div style="font-size:0.82rem;color:var(--text-secondary);margin-top:2px;">右側切換尺寸或滑鼠移過/點擊任一幾何參數列，左側車架線圖將即時動態標註該尺寸線與差值。</div>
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
            <table class="cmp-table cmp-geo-table">
              <thead>
                <tr>
                  <th style="width:185px;">幾何參數 (mm / °)</th>
                  ${bikes.map((b, idx) => {
                    const sizes = Object.keys(b.geometry || {});
                    const curSz = getSelectedSize(b);
                    return `
                      <th style="border-bottom:3px solid ${SLOT_COLORS[idx]};">
                        <div style="font-size:0.82rem;font-weight:700;margin-bottom:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:160px;">${b.model}</div>
                        <select class="geo-size-select" data-geo-size="${b.id}">
                          ${sizes.map(s => `<option value="${s}" ${s === curSz ? 'selected' : ''}>${s}</option>`).join('')}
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
                    return g[r.key] != null ? `${g[r.key]}${r.unit}` : '—';
                  });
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

      <!-- SECTION 4: Detailed Specs (99spokes Spec1.png & Spec2.png) -->
      <div class="surface surface-pad">
        <div style="margin-bottom:14px;">
          <div class="section-kicker">DETAILED SPECIFICATIONS</div>
          <h3 style="margin:0;font-size:1.25rem;">完整零件規格細表 (Specs)</h3>
        </div>
        ${specSections.map(sec => {
          const rows = sec.rows.filter(r => {
            const vals = bikes.map(b => (b.detailedSpecs && b.detailedSpecs[r.k]) || '—');
            if (vals.every(v => v === '—' || v === 'None' || v === '無')) return false;
            if (uiState.onlyDiff && bikes.length > 1 && new Set(vals.map(v => v.toLowerCase())).size <= 1) return false;
            return true;
          });
          if (!rows.length) return '';
          return `
            <div style="margin-bottom:18px;">
              <div class="sub-heading" style="font-size:0.95rem;margin-bottom:8px;">${sec.title}</div>
              <div class="table-scroll">
                <table class="cmp-table">
                  <thead>
                    <tr>
                      <th class="cmp-label-col">規格項目</th>
                      ${bikes.map((b, idx) => `<th style="border-bottom:3px solid ${SLOT_COLORS[idx]};">${b.brand} ${b.model}</th>`).join('')}
                    </tr>
                  </thead>
                  <tbody>
                    ${rows.map(r => `
                      <tr>
                        <td class="cmp-row-lbl">${r.label}</td>
                        ${bikes.map(b => `<td>${(b.detailedSpecs && b.detailedSpecs[r.k]) || '—'}</td>`).join('')}
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          `;
        }).join('')}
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
    // Sync focusId (from Ctrl+K search) -> jump directly into inspecting that bike
    if (focusId && getBikeById(focusId)) {
      if (!uiState.compareIds.includes(focusId)) {
        if (uiState.compareIds.length >= MAX_COMPARE) uiState.compareIds[0] = focusId;
        else uiState.compareIds.push(focusId);
      }
      uiState.mode = 'compare';
    }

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
