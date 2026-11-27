window.BIKE_GUIDE_VIEWS = window.BIKE_GUIDE_VIEWS || {};

window.BIKE_GUIDE_VIEWS.techDocs = (function () {
  let brandFilter = 'all';
  let currentList = [];
  let currentIndex = 0;
  let isZoomed = false;

  function brandBadgeClass(brand) {
    if (brand === 'Shimano') return 'badge-blue';
    if (brand === 'SRAM') return 'badge-signal';
    return 'badge-ok';
  }

  function renderDocCard(doc, focusId) {
    const isFocus = focusId === doc.id ? 'jump-highlight' : '';
    const bullets = doc.takeaways.slice(0, 2).map(t => `<li>${t}</li>`).join('');
    return `
      <article class="doc-card ${isFocus}" id="card-${doc.id}" data-open-doc="${doc.id}">
        <div class="doc-thumb-wrap">
          <img src="${doc.image}" alt="${doc.title}" loading="lazy" class="doc-thumb" />
          <span class="doc-zoom-pill">🔍 點擊放大檢視原圖</span>
        </div>
        <div class="doc-card-body">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
            <span class="badge ${brandBadgeClass(doc.brand)}">${doc.brand}</span>
            <span class="mono" style="font-size:0.71rem;color:var(--text-muted);">${doc.docCode}</span>
          </div>
          <h4 class="doc-card-title">${doc.title}</h4>
          <p class="doc-card-summary">${doc.summary}</p>
          <ul class="dt-warnings" style="margin-top:4px;">${bullets}</ul>
        </div>
      </article>
    `;
  }

  function buildInlineSection(moduleKey, titleText) {
    const allDocs = (window.BIKE_GUIDE_DATA.techDocs && window.BIKE_GUIDE_DATA.techDocs.docs) || [];
    const docs = allDocs.filter(d => d.module === moduleKey);
    if (!docs.length) return '';

    return `
      <section class="surface surface-pad">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;flex-wrap:wrap;">
          <div>
            <div class="sub-heading" style="margin:0;">${titleText}</div>
            <div style="font-size:0.82rem;color:var(--text-secondary);margin-top:2px;">擷取自原廠官方技術手冊 PDF，點擊任意圖面可開啟全螢幕高清放大檢視 (Zoom Lightbox)</div>
          </div>
          <span class="badge badge-signal mono">官方技術文件截圖 · ${docs.length} 張</span>
        </div>
        <div class="doc-grid">
          ${docs.map(d => renderDocCard(d)).join('')}
        </div>
      </section>
    `;
  }

  function bindDocCards(container) {
    const allDocs = (window.BIKE_GUIDE_DATA.techDocs && window.BIKE_GUIDE_DATA.techDocs.docs) || [];
    container.querySelectorAll('[data-open-doc]').forEach(el => {
      el.addEventListener('click', () => {
        const docId = el.dataset.openDoc;
        const idx = allDocs.findIndex(d => d.id === docId);
        if (idx >= 0) {
          currentList = allDocs;
          currentIndex = idx;
          openLightbox();
        }
      });
    });
  }

  function renderLightboxContent() {
    const doc = currentList[currentIndex];
    if (!doc) return;
    isZoomed = false;

    const imgEl = document.getElementById('lb-img');
    const stageEl = document.getElementById('lb-stage');
    const brandEl = document.getElementById('lb-brand');
    const codeEl = document.getElementById('lb-code');
    const titleEl = document.getElementById('lb-title');
    const summaryEl = document.getElementById('lb-summary');
    const listEl = document.getElementById('lb-takeaways');
    const linkEl = document.getElementById('lb-source-link');
    const countEl = document.getElementById('lb-counter');
    const zoomBtn = document.getElementById('lb-zoom-btn');

    imgEl.src = doc.image;
    imgEl.alt = doc.title;
    imgEl.classList.remove('zoomed');
    stageEl.scrollTop = 0;
    stageEl.scrollLeft = 0;
    zoomBtn.textContent = '🔍 放大細節 (170%)';

    brandEl.className = `badge ${brandBadgeClass(doc.brand)}`;
    brandEl.textContent = doc.brand;
    codeEl.textContent = doc.docCode;
    titleEl.textContent = doc.title;
    summaryEl.textContent = doc.summary;
    listEl.innerHTML = doc.takeaways.map(t => `<li>${t}</li>`).join('');
    linkEl.href = doc.sourceUrl;
    countEl.textContent = `${currentIndex + 1} / ${currentList.length}`;
  }

  function openLightbox() {
    const modal = document.getElementById('doc-lightbox');
    if (!modal) return;
    renderLightboxContent();
    modal.classList.add('open');
  }

  function closeLightbox() {
    const modal = document.getElementById('doc-lightbox');
    if (modal) modal.classList.remove('open');
  }

  function openDocById(docId) {
    const allDocs = (window.BIKE_GUIDE_DATA.techDocs && window.BIKE_GUIDE_DATA.techDocs.docs) || [];
    const idx = allDocs.findIndex(d => d.id === docId);
    if (idx >= 0) {
      currentList = allDocs;
      currentIndex = idx;
      openLightbox();
    }
  }

  function initLightboxEvents() {
    const modal = document.getElementById('doc-lightbox');
    if (!modal || modal.dataset.bound === '1') return;
    modal.dataset.bound = '1';

    document.getElementById('lb-close-btn').addEventListener('click', closeLightbox);
    modal.addEventListener('click', e => {
      if (e.target === modal) closeLightbox();
    });

    document.getElementById('lb-prev-btn').addEventListener('click', () => {
      if (!currentList.length) return;
      currentIndex = (currentIndex - 1 + currentList.length) % currentList.length;
      renderLightboxContent();
    });

    document.getElementById('lb-next-btn').addEventListener('click', () => {
      if (!currentList.length) return;
      currentIndex = (currentIndex + 1) % currentList.length;
      renderLightboxContent();
    });

    const toggleZoom = () => {
      isZoomed = !isZoomed;
      const imgEl = document.getElementById('lb-img');
      const zoomBtn = document.getElementById('lb-zoom-btn');
      imgEl.classList.toggle('zoomed', isZoomed);
      zoomBtn.textContent = isZoomed ? '⊟ 恢復符合視窗' : '🔍 放大細節 (170%)';
    };

    document.getElementById('lb-zoom-btn').addEventListener('click', toggleZoom);
    document.getElementById('lb-img').addEventListener('click', toggleZoom);

    document.addEventListener('keydown', e => {
      if (!modal.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') {
        currentIndex = (currentIndex + 1) % currentList.length;
        renderLightboxContent();
      }
      if (e.key === 'ArrowLeft') {
        currentIndex = (currentIndex - 1 + currentList.length) % currentList.length;
        renderLightboxContent();
      }
    });
  }

  function render(container, activeCat, focusId) {
    initLightboxEvents();
    const data = window.BIKE_GUIDE_DATA.techDocs;
    const filtered = data.docs.filter(d => brandFilter === 'all' || d.brand === brandFilter);

    container.innerHTML = `
      <div class="section-header">
        <div>
          <div class="section-kicker">MODULE 08 · OFFICIAL TECHNICAL DOCUMENTATION GALLERY</div>
          <h2>原廠技術文件圖庫 (Shimano / SRAM / Gates 官方截圖)</h2>
          <p class="section-desc">${data.intro}</p>
        </div>
      </div>

      <div class="stack-md">
        <div class="filter-bar">
          <div class="seg-group" role="group" aria-label="原廠品牌篩選">
            <button type="button" class="seg-btn ${brandFilter === 'all' ? 'active' : ''}" data-doc-brand="all">全部圖面 (${data.docs.length})</button>
            <button type="button" class="seg-btn ${brandFilter === 'Shimano' ? 'active' : ''}" data-doc-brand="Shimano">Shimano (2026 Ver 2.9)</button>
            <button type="button" class="seg-btn ${brandFilter === 'SRAM' ? 'active' : ''}" data-doc-brand="SRAM">SRAM (© 2026 Frame Fit &amp; AXS)</button>
            <button type="button" class="seg-btn ${brandFilter === 'Gates' ? 'active' : ''}" data-doc-brand="Gates">Gates Carbon Drive</button>
          </div>
          <span class="mono" style="font-size:0.78rem;color:var(--text-muted);margin-left:auto;">顯示 ${filtered.length} 張官方技術圖面</span>
        </div>

        <div class="doc-grid">
          ${filtered.map(d => renderDocCard(d, focusId)).join('')}
        </div>
      </div>
    `;

    container.querySelectorAll('[data-doc-brand]').forEach(btn => {
      btn.addEventListener('click', () => {
        brandFilter = btn.dataset.docBrand;
        render(container, activeCat);
      });
    });

    bindDocCards(container);

    if (focusId) {
      const target = container.querySelector(`#card-${focusId}`);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  return {
    render,
    buildInlineSection,
    bindDocCards,
    initLightboxEvents,
    openDocById
  };
})();
