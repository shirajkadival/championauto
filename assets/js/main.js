/* ==========================================================================
   CHAMPION AUTO — Shared Frontend Logic
   Navbar, Active Link, Mobile Drawer, WhatsApp Helper, Catalog Filters,
   Quick View Modal, Product Detail Loader, Contact Form Handler
   ========================================================================== */

(function () {
  'use strict';

  const CONFIG = window.CHAMPION_CONFIG || {};
  const PRODUCTS = window.CHAMPION_PRODUCTS || [];
  const CATEGORIES = window.CHAMPION_CATEGORIES || [];
  const BRANDS = window.CHAMPION_BRANDS || [];

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
    });
  }

  function formatINR(num) {
    return '₹' + Number(num || 0).toLocaleString('en-IN');
  }

  function buildWhatsAppUrl(message, phoneRaw) {
    const target = phoneRaw || CONFIG.phone1Raw || '919967677262';
    return 'https://wa.me/' + target + '?text=' + encodeURIComponent(message);
  }

  function buildProductInquiryMessage(product) {
    return [
      'Hello Champion Auto,',
      'I would like to inquire about the following spare part:',
      '',
      'Part Name: ' + product.name,
      'Brand: ' + product.brand,
      'SKU: ' + product.sku,
      'Category: ' + product.category,
      'Est. Range: ' + formatINR(product.priceMin) + ' – ' + formatINR(product.priceMax),
      '',
      'Please share best retail/wholesale price and availability.'
    ].join('\n');
  }

  function getBadgeClass(availability) {
    if (availability === 'Fast Moving') return 'badge-fast';
    if (availability === 'New Stock') return 'badge-new';
    return 'badge-wholesale';
  }

  function getWhatsAppIcon() {
    return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .1 5.36.1 11.96c0 2.11.55 4.17 1.6 5.98L0 24l6.22-1.63a11.9 11.9 0 0 0 5.83 1.49h.01c6.59 0 11.95-5.36 11.95-11.96 0-3.19-1.24-6.19-3.49-8.42zM12.06 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.69.97.99-3.6-.24-.37a9.85 9.85 0 0 1-1.51-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 7c0 5.45-4.44 9.83-9.93 9.83zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z"/></svg>';
  }

  function getPhoneIcon() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
  }

  function getEyeIcon() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>';
  }

  window.CHAMPION_HELPERS = {
    buildWhatsAppUrl: buildWhatsAppUrl,
    buildProductInquiryMessage: buildProductInquiryMessage,
    formatINR: formatINR
  };

  /* ------------------------------------------------------------------------
     1. Sticky Header, Active Page Link Highlighting & Mobile Drawer
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.querySelector('.site-header');
    const toggleBtn = document.getElementById('navToggle');
    const drawer = document.getElementById('mobileDrawer');
    const backdrop = document.getElementById('drawerBackdrop');

    // Determine active page filename
    const pathParts = window.location.pathname.split('/').filter(Boolean);
    let currentFile = pathParts.length ? pathParts[pathParts.length - 1].toLowerCase() : 'index.html';
    if (currentFile === '' || !currentFile.endsWith('.html')) {
      currentFile = 'index.html';
    }
    // Highlight Products nav link when viewing product-detail.html
    const matchFile = currentFile === 'product-detail.html' ? 'products.html' : currentFile;

    document.querySelectorAll('[data-nav-link]').forEach(function (link) {
      const target = (link.getAttribute('href') || '').split('?')[0].toLowerCase();
      if (target === matchFile) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      }
    });

    // Scroll elevation
    function onScroll() {
      if (!header) return;
      header.classList.toggle('scrolled', window.scrollY > 18);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Drawer toggle
    function setDrawer(open) {
      if (!drawer || !toggleBtn || !backdrop) return;
      drawer.classList.toggle('open', open);
      backdrop.classList.toggle('open', open);
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
      toggleBtn.innerHTML = open
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
    }

    if (toggleBtn && drawer) {
      toggleBtn.addEventListener('click', function () {
        setDrawer(!drawer.classList.contains('open'));
      });
    }
    if (backdrop) {
      backdrop.addEventListener('click', function () { setDrawer(false); });
    }
    if (drawer) {
      drawer.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () { setDrawer(false); });
      });
    }
    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        setDrawer(false);
        closeQuickView();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 768) setDrawer(false);
    });
  }

  /* ------------------------------------------------------------------------
     2. Render Product Card HTML
     ------------------------------------------------------------------------ */
  function getArrowIcon() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
  }

  function renderProductCard(product, showQuickView) {
    const waHref = buildWhatsAppUrl(buildProductInquiryMessage(product));
    const detailHref = 'product-detail.html?id=' + encodeURIComponent(product.id);
    const maxVisibleModels = 2;
    const visibleModels = product.compatibility.slice(0, maxVisibleModels);
    const extraCount = product.compatibility.length - visibleModels.length;

    const compatChips = visibleModels.map(function (model) {
      return '<span class="product-card__chip">' + escapeHtml(model) + '</span>';
    }).join('') + (extraCount > 0
      ? '<span class="product-card__chip product-card__chip--more">+' + extraCount + ' more</span>'
      : '');

    return (
      '<article class="card card-interactive product-card">' +
        '<div class="product-card__media">' +
          '<a href="' + detailHref + '" class="product-card__media-link" aria-label="View details for ' + escapeHtml(product.name) + '">' +
            '<img src="' + escapeHtml(product.image) + '" alt="' + escapeHtml(product.name + ' - ' + product.brand) + '" loading="lazy">' +
          '</a>' +
          '<div class="product-card__badges">' +
            '<span class="badge badge-brand">' + escapeHtml(product.brand) + '</span>' +
            '<span class="badge ' + getBadgeClass(product.availability) + '">' + escapeHtml(product.availability) + '</span>' +
          '</div>' +
          (showQuickView
            ? '<button type="button" class="quick-view-trigger" data-quick-view="' + escapeHtml(product.id) + '" aria-label="Quick view ' + escapeHtml(product.name) + '">' +
                getEyeIcon() + '<span>Quick View</span>' +
              '</button>'
            : '') +
        '</div>' +
        '<div class="product-card__body">' +
          '<div class="product-card__meta">' +
            '<span class="product-card__cat">' + escapeHtml(product.category) + '</span>' +
            '<span class="product-card__sku">' + escapeHtml(product.sku) + '</span>' +
          '</div>' +
          '<a href="' + detailHref + '" class="product-card__title">' + escapeHtml(product.name) + '</a>' +
          '<div class="product-card__compat" aria-label="Compatible vehicles">' +
            '<span class="product-card__compat-label">Fits:</span>' +
            '<div class="product-card__chips">' + compatChips + '</div>' +
          '</div>' +
          '<div class="product-card__footer">' +
            '<div class="product-card__price-row">' +
              '<div class="product-card__price-block">' +
                '<span class="product-card__price-label">Est. Retail Range</span>' +
                '<span class="product-card__price">' + formatINR(product.priceMin) + ' – ' + formatINR(product.priceMax) + '</span>' +
              '</div>' +
              '<span class="product-card__stock"><span class="stock-dot" aria-hidden="true"></span>In Stock</span>' +
            '</div>' +
            '<div class="product-card__actions">' +
              '<a href="' + detailHref + '" class="btn-card-details">' +
                '<span>Details</span>' + getArrowIcon() +
              '</a>' +
              '<a href="' + waHref + '" target="_blank" rel="noopener noreferrer" class="btn-card-wa">' +
                getWhatsAppIcon() + '<span>Inquire</span>' +
              '</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  /* ------------------------------------------------------------------------
     3. Quick View Modal
     ------------------------------------------------------------------------ */
  function ensureQuickViewModal() {
    let overlay = document.getElementById('quickViewModal');
    if (overlay) return overlay;

    overlay = document.createElement('div');
    overlay.id = 'quickViewModal';
    overlay.className = 'modal-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'qvTitle');
    overlay.innerHTML =
      '<div class="modal-dialog">' +
        '<button type="button" class="modal-close" id="qvCloseBtn" aria-label="Close quick view">' +
          '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>' +
        '</button>' +
        '<div class="modal-grid" id="qvContent"></div>' +
      '</div>';

    document.body.appendChild(overlay);
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeQuickView();
    });
    overlay.querySelector('#qvCloseBtn').addEventListener('click', closeQuickView);
    return overlay;
  }

  function openQuickView(productId) {
    const product = PRODUCTS.find(function (p) { return p.id === productId; });
    if (!product) return;

    const overlay = ensureQuickViewModal();
    const content = overlay.querySelector('#qvContent');
    const waHref = buildWhatsAppUrl(buildProductInquiryMessage(product));
    const detailHref = 'product-detail.html?id=' + encodeURIComponent(product.id);

    content.innerHTML =
      '<div class="modal-media">' +
        '<img src="' + escapeHtml(product.image) + '" alt="' + escapeHtml(product.name) + '">' +
      '</div>' +
      '<div class="modal-body">' +
        '<div class="detail-badges">' +
          '<span class="badge badge-brand">' + escapeHtml(product.brand) + '</span>' +
          '<span class="badge ' + getBadgeClass(product.availability) + '">' + escapeHtml(product.availability) + '</span>' +
        '</div>' +
        '<h2 id="qvTitle" style="font-size:1.38rem;font-weight:800;">' + escapeHtml(product.name) + '</h2>' +
        '<div class="detail-sku-row">' +
          '<span>SKU: <code>' + escapeHtml(product.sku) + '</code></span>' +
          '<span>' + escapeHtml(product.category) + '</span>' +
        '</div>' +
        '<p style="font-size:0.9rem;color:#9CA3AF;">' + escapeHtml(product.description) + '</p>' +
        '<div style="font-family:var(--font-heading);font-size:1.35rem;font-weight:800;">' +
          formatINR(product.priceMin) + ' – ' + formatINR(product.priceMax) +
          '<span style="display:block;font-family:var(--font-body);font-size:0.78rem;color:#22C55E;font-weight:600;margin-top:2px;">' + escapeHtml(product.stockStatus) + '</span>' +
        '</div>' +
        '<div>' +
          '<div style="font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#9CA3AF;margin-bottom:8px;">Compatible Models</div>' +
          '<div class="brand-models">' +
            product.compatibility.map(function (m) {
              return '<span class="model-chip">' + escapeHtml(m) + '</span>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<div style="display:grid;gap:10px;margin-top:auto;padding-top:8px;">' +
          '<a href="' + waHref + '" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-block">' +
            getWhatsAppIcon() + '<span>Inquire on WhatsApp</span>' +
          '</a>' +
          '<a href="' + detailHref + '" class="btn btn-outline btn-block">View Full Specifications →</a>' +
        '</div>' +
      '</div>';

    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeQuickView() {
    const overlay = document.getElementById('quickViewModal');
    if (overlay && overlay.classList.contains('open')) {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  /* ------------------------------------------------------------------------
     4. Catalog Page (products.html) — Multi-Filter, Live Search, Sort
     ------------------------------------------------------------------------ */
  function initCatalogPage() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    const searchInput = document.getElementById('catalogSearch');
    const searchClear = document.getElementById('searchClear');
    const categoryPills = document.getElementById('categoryPills');
    const brandSelect = document.getElementById('brandFilter');
    const availabilitySelect = document.getElementById('availabilityFilter');
    const sortSelect = document.getElementById('sortFilter');
    const resultCount = document.getElementById('resultCount');
    const clearAllBtn = document.getElementById('clearAllFilters');
    const filterToggleBtn = document.getElementById('filterToggleBtn');
    const filtersPanel = document.getElementById('filtersPanel');
    const filterBadge = document.getElementById('filterBadgeCount');

    const state = {
      search: '',
      category: 'All',
      brand: 'All',
      availability: 'All',
      sort: 'featured'
    };

    // Hydrate from URL query parameters
    const params = new URLSearchParams(window.location.search);
    if (params.get('brand')) {
      const b = params.get('brand');
      const matchedBrand = BRANDS.find(function (item) {
        return item.name.toLowerCase() === b.toLowerCase();
      });
      if (matchedBrand) state.brand = matchedBrand.name;
    }
    if (params.get('category')) {
      const c = params.get('category');
      const matchedCat = CATEGORIES.find(function (item) {
        return item.name.toLowerCase() === c.toLowerCase();
      });
      if (matchedCat) state.category = matchedCat.name;
    }
    if (params.get('search')) {
      state.search = params.get('search').trim();
    }

    // Build category pills
    const catNames = ['All'].concat(CATEGORIES.map(function (c) { return c.name; }));
    if (categoryPills) {
      categoryPills.innerHTML = catNames.map(function (cat) {
        return '<button type="button" class="pill-btn' + (cat === state.category ? ' active' : '') + '" data-category="' + escapeHtml(cat) + '">' + escapeHtml(cat) + '</button>';
      }).join('');
    }

    // Sync controls to initial state
    if (searchInput) searchInput.value = state.search;
    if (brandSelect) brandSelect.value = state.brand;
    if (availabilitySelect) availabilitySelect.value = state.availability;
    if (sortSelect) sortSelect.value = state.sort;

    function updateUrl() {
      const next = new URLSearchParams();
      if (state.brand !== 'All') next.set('brand', state.brand);
      if (state.category !== 'All') next.set('category', state.category);
      if (state.search) next.set('search', state.search);
      const qs = next.toString();
      const targetUrl = window.location.pathname + (qs ? '?' + qs : '');
      window.history.replaceState({}, '', targetUrl);
    }

    function updateBadgeCount() {
      if (!filterBadge) return;
      let active = 0;
      if (state.brand !== 'All') active++;
      if (state.availability !== 'All') active++;
      if (state.sort !== 'featured') active++;
      filterBadge.textContent = String(active);
      filterBadge.style.display = active > 0 ? 'inline-flex' : 'none';
    }

    function applyFilters() {
      const q = state.search.toLowerCase().trim();

      let list = PRODUCTS.filter(function (p) {
        if (state.category !== 'All' && p.category !== state.category) return false;
        if (state.brand !== 'All' && p.brand !== state.brand) return false;
        if (state.availability !== 'All' && p.availability !== state.availability) return false;
        if (q) {
          const haystack = [
            p.name,
            p.sku,
            p.brand,
            p.category,
            p.compatibility.join(' ')
          ].join(' ').toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        return true;
      });

      if (state.sort === 'price-asc') {
        list = list.slice().sort(function (a, b) { return a.priceSort - b.priceSort; });
      } else if (state.sort === 'price-desc') {
        list = list.slice().sort(function (a, b) { return b.priceSort - a.priceSort; });
      } else if (state.sort === 'name-asc') {
        list = list.slice().sort(function (a, b) { return a.name.localeCompare(b.name); });
      }

      if (searchClear) {
        searchClear.classList.toggle('visible', state.search.length > 0);
      }

      if (resultCount) {
        const label = list.length === 1 ? 'part' : 'parts';
        let summary = 'Showing <strong>' + list.length + '</strong> of <strong>' + PRODUCTS.length + '</strong> ' + label;
        if (state.brand !== 'All') summary += ' for <strong>' + escapeHtml(state.brand) + '</strong>';
        if (state.category !== 'All') summary += ' in <strong>' + escapeHtml(state.category) + '</strong>';
        resultCount.innerHTML = summary;
      }

      updateBadgeCount();

      if (list.length === 0) {
        const requestMsg = 'Hello Champion Auto, I am looking for a spare part' +
          (state.search ? ' matching "' + state.search + '"' : '') +
          (state.brand !== 'All' ? ' for ' + state.brand : '') +
          (state.category !== 'All' ? ' (' + state.category + ')' : '') +
          '. Could you please check stock and share the price?';
        grid.className = '';
        grid.innerHTML =
          '<div class="empty-state">' +
            '<div class="empty-state__icon">' +
              '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>' +
            '</div>' +
            '<h3 class="empty-state__title">No Matching Parts Found</h3>' +
            '<p class="empty-state__desc">We stock 500+ ready two-wheeler parts at our Chhapi Highway warehouse — even items not yet listed online. Message us directly on WhatsApp and we will check instantly.</p>' +
            '<div class="empty-state__actions">' +
              '<a href="' + buildWhatsAppUrl(requestMsg) + '" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">' +
                getWhatsAppIcon() + '<span>Request This Part on WhatsApp</span>' +
              '</a>' +
              '<button type="button" class="btn btn-outline" id="emptyResetBtn">Reset Filters</button>' +
            '</div>' +
          '</div>';
        const emptyReset = document.getElementById('emptyResetBtn');
        if (emptyReset) emptyReset.addEventListener('click', resetAll);
        return;
      }

      grid.className = 'products-grid';
      grid.innerHTML = list.map(function (p) { return renderProductCard(p, true); }).join('');
    }

    function resetAll() {
      state.search = '';
      state.category = 'All';
      state.brand = 'All';
      state.availability = 'All';
      state.sort = 'featured';
      if (searchInput) searchInput.value = '';
      if (brandSelect) brandSelect.value = 'All';
      if (availabilitySelect) availabilitySelect.value = 'All';
      if (sortSelect) sortSelect.value = 'featured';
      if (categoryPills) {
        categoryPills.querySelectorAll('.pill-btn').forEach(function (btn) {
          btn.classList.toggle('active', btn.getAttribute('data-category') === 'All');
        });
      }
      updateUrl();
      applyFilters();
    }

    // Event bindings
    if (searchInput) {
      searchInput.addEventListener('input', function (e) {
        state.search = e.target.value;
        updateUrl();
        applyFilters();
      });
    }
    if (searchClear) {
      searchClear.addEventListener('click', function () {
        state.search = '';
        if (searchInput) searchInput.value = '';
        updateUrl();
        applyFilters();
        if (searchInput) searchInput.focus();
      });
    }
    if (categoryPills) {
      categoryPills.addEventListener('click', function (e) {
        const btn = e.target.closest('.pill-btn');
        if (!btn) return;
        state.category = btn.getAttribute('data-category');
        categoryPills.querySelectorAll('.pill-btn').forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        updateUrl();
        applyFilters();
      });
    }
    if (brandSelect) {
      brandSelect.addEventListener('change', function (e) {
        state.brand = e.target.value;
        updateUrl();
        applyFilters();
      });
    }
    if (availabilitySelect) {
      availabilitySelect.addEventListener('change', function (e) {
        state.availability = e.target.value;
        applyFilters();
      });
    }
    if (sortSelect) {
      sortSelect.addEventListener('change', function (e) {
        state.sort = e.target.value;
        applyFilters();
      });
    }
    if (clearAllBtn) {
      clearAllBtn.addEventListener('click', resetAll);
    }
    if (filterToggleBtn && filtersPanel) {
      filterToggleBtn.addEventListener('click', function () {
        const open = filtersPanel.classList.toggle('open');
        filterToggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }

    // Event delegation for Quick View triggers
    grid.addEventListener('click', function (e) {
      const trigger = e.target.closest('[data-quick-view]');
      if (!trigger) return;
      e.preventDefault();
      openQuickView(trigger.getAttribute('data-quick-view'));
    });

    applyFilters();
  }

  /* ------------------------------------------------------------------------
     5. Product Detail Page (product-detail.html?id=ca-001)
     ------------------------------------------------------------------------ */
  function initProductDetailPage() {
    const container = document.getElementById('productDetailContainer');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const product = PRODUCTS.find(function (p) { return p.id === id; }) || PRODUCTS[0];

    if (!product) {
      container.innerHTML = '<div class="empty-state"><h2>Product not found</h2><a href="products.html" class="btn btn-primary">Back to Catalog</a></div>';
      return;
    }

    // Update page title & breadcrumb
    document.title = product.name + ' (' + product.brand + ') | Champion Auto';
    const crumbName = document.getElementById('breadcrumbPartName');
    if (crumbName) crumbName.textContent = product.name;

    const waHref = buildWhatsAppUrl(buildProductInquiryMessage(product));
    const fitCheckMsg = [
      'Hello Champion Auto,',
      'Can you please confirm fitment for this part on my bike?',
      '',
      'Part: ' + product.name,
      'SKU: ' + product.sku,
      'Brand: ' + product.brand
    ].join('\n');
    const fitCheckHref = buildWhatsAppUrl(fitCheckMsg);

    const specsRows = Object.keys(product.specs || {}).map(function (key) {
      return (
        '<div class="spec-row">' +
          '<span class="spec-row__key">' + escapeHtml(key) + '</span>' +
          '<span class="spec-row__val">' + escapeHtml(product.specs[key]) + '</span>' +
        '</div>'
      );
    }).join('');

    const compatChips = product.compatibility.map(function (m) {
      return '<span class="compat-chip">' + escapeHtml(m) + '</span>';
    }).join('');

    const modelCountLabel = product.compatibility.length + (product.compatibility.length === 1 ? ' Model' : ' Models');
    const storeHours = CONFIG.hours || 'Mon – Sat: 9:00 AM – 8:30 PM';
    const phoneDisplay = CONFIG.phone1Display || '+91 99676 77262';

    container.innerHTML =
      '<div class="detail-layout">' +
        '<div class="detail-media-card">' +
          '<div class="detail-media-frame">' +
            '<img src="' + escapeHtml(product.image) + '" alt="' + escapeHtml(product.name + ' - ' + product.brand) + '">' +
          '</div>' +
          '<div class="detail-media-strip">' +
            '<div class="detail-trust-item">' +
              '<span class="detail-trust-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span>' +
              '<span>OEM Spec Fitment</span>' +
            '</div>' +
            '<div class="detail-trust-item">' +
              '<span class="detail-trust-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span>' +
              '<span>Retail &amp; Wholesale</span>' +
            '</div>' +
            '<div class="detail-trust-item">' +
              '<span class="detail-trust-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span>' +
              '<span>Same-Day Dispatch</span>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="detail-info">' +
          '<div class="detail-header">' +
            '<div class="detail-badges">' +
              '<a href="products.html?brand=' + encodeURIComponent(product.brand) + '" class="badge badge-brand">' + escapeHtml(product.brand) + '</a>' +
              '<a href="products.html?category=' + encodeURIComponent(product.category) + '" class="badge badge-wholesale">' + escapeHtml(product.category) + '</a>' +
              '<span class="badge ' + getBadgeClass(product.availability) + '">' + escapeHtml(product.availability) + '</span>' +
            '</div>' +
            '<h1 class="detail-title">' + escapeHtml(product.name) + '</h1>' +
            '<div class="detail-sku-row">' +
              '<span class="detail-sku-tag">SKU: <code>' + escapeHtml(product.sku) + '</code></span>' +
              '<span class="product-card__stock"><span class="stock-dot" aria-hidden="true"></span>' + escapeHtml(product.stockStatus) + '</span>' +
            '</div>' +
          '</div>' +

          '<p class="detail-description">' + escapeHtml(product.description) + '</p>' +

          '<div class="detail-purchase-card">' +
            '<div class="detail-price-box">' +
              '<div class="detail-price-box__meta">' +
                '<div class="detail-price-box__note">Estimated Retail Price Range</div>' +
                '<div class="detail-price-box__value">' + formatINR(product.priceMin) + ' – ' + formatINR(product.priceMax) + '</div>' +
              '</div>' +
              '<span class="badge badge-new">Wholesale Margin</span>' +
            '</div>' +

            '<div class="detail-wholesale-note">' +
              '<span class="detail-wholesale-icon" aria-hidden="true">' +
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/></svg>' +
              '</span>' +
              '<p><strong>Wholesale Note:</strong> ' + escapeHtml(product.wholesaleNote) + '</p>' +
            '</div>' +

            '<div class="detail-ctas">' +
              '<a href="' + waHref + '" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-lg detail-cta-wa">' +
                getWhatsAppIcon() + '<span>Order on WhatsApp</span>' +
              '</a>' +
              '<a href="tel:+' + CONFIG.phone1Raw + '" class="btn detail-cta-call btn-lg">' +
                getPhoneIcon() + '<span>Call Store</span>' +
              '</a>' +
            '</div>' +

            '<div class="detail-support-meta">' +
              '<span>Direct desk: <strong>' + escapeHtml(phoneDisplay) + '</strong></span>' +
              '<span class="detail-support-dot" aria-hidden="true">•</span>' +
              '<span>' + escapeHtml(storeHours) + '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="detail-details-grid">' +
        '<section class="detail-section-box" aria-labelledby="specsHeading">' +
          '<div class="detail-section-head">' +
            '<div class="detail-section-title">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h6M7 16h8"/></svg>' +
              '<h2 id="specsHeading">Part Specifications</h2>' +
            '</div>' +
            '<span class="detail-section-meta">' + escapeHtml(product.sku) + '</span>' +
          '</div>' +
          '<div class="spec-list">' + specsRows + '</div>' +
        '</section>' +

        '<section class="detail-section-box" aria-labelledby="compatHeading">' +
          '<div class="detail-section-head">' +
            '<div class="detail-section-title">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm-3 11.5V14l-3-3 4-3 2 3h2"/></svg>' +
              '<h2 id="compatHeading">Vehicle Compatibility</h2>' +
            '</div>' +
            '<span class="detail-section-meta">' + escapeHtml(modelCountLabel) + '</span>' +
          '</div>' +
          '<div class="compat-grid">' + compatChips + '</div>' +
          '<div class="compat-help">' +
            '<span>Not sure if this fits your model or variant?</span>' +
            '<a href="' + fitCheckHref + '" target="_blank" rel="noopener noreferrer">Confirm on WhatsApp ' + getArrowIcon() + '</a>' +
          '</div>' +
        '</section>' +
      '</div>';

    // Related parts (same brand or same category, excluding current)
    const relatedGrid = document.getElementById('relatedProductsGrid');
    if (relatedGrid) {
      let related = PRODUCTS.filter(function (p) {
        return p.id !== product.id && (p.brand === product.brand || p.category === product.category);
      });
      // Prioritize same category & brand first
      related.sort(function (a, b) {
        const aScore = (a.category === product.category ? 2 : 0) + (a.brand === product.brand ? 1 : 0);
        const bScore = (b.category === product.category ? 2 : 0) + (b.brand === product.brand ? 1 : 0);
        return bScore - aScore;
      });
      related = related.slice(0, 4);
      relatedGrid.innerHTML = related.map(function (p) { return renderProductCard(p, true); }).join('');
      relatedGrid.addEventListener('click', function (e) {
        const trigger = e.target.closest('[data-quick-view]');
        if (!trigger) return;
        e.preventDefault();
        openQuickView(trigger.getAttribute('data-quick-view'));
      });
    }
  }

  /* ------------------------------------------------------------------------
     6. Contact Inquiry Form -> Launches Pre-filled WhatsApp Message
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById('inquiryForm');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = (document.getElementById('inqName').value || '').trim();
      const phone = (document.getElementById('inqPhone').value || '').trim();
      const type = (document.getElementById('inqType').value || 'Wholesale / Bulk Order').trim();
      const brand = (document.getElementById('inqBrand').value || 'Multiple Brands').trim();
      const city = (document.getElementById('inqCity').value || '').trim();
      const parts = (document.getElementById('inqMessage').value || '').trim();
      const line = (document.getElementById('inqTargetLine').value || CONFIG.phone1Raw);

      const lines = [
        'Hello Champion Auto,',
        'New ' + type + ' Inquiry from Website:',
        '',
        'Name / Shop: ' + name,
        'Phone: ' + phone,
        city ? 'City / Area: ' + city : null,
        'Brand Interest: ' + brand,
        '',
        'Required Parts / Message:',
        parts
      ].filter(Boolean);

      window.open(buildWhatsAppUrl(lines.join('\n'), line), '_blank', 'noopener,noreferrer');
    });
  }

  /* ------------------------------------------------------------------------
     7. Dynamic Year & Footer / FAB Links
     ------------------------------------------------------------------------ */
  function initGlobalEnhancements() {
    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  /* Boot */
  document.addEventListener('DOMContentLoaded', function () {
    initNavigation();
    initCatalogPage();
    initProductDetailPage();
    initContactForm();
    initGlobalEnhancements();
  });
})();
