/**
 * Work Documentation Gallery (16 Original Photos) & Accessible Lightbox Modal
 */
(() => {
  'use strict';

  const BNNL = (window.BNNL = window.BNNL || {});

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  BNNL.initGallery = () => {
    const docs = Array.isArray(BNNL.DOCUMENTATION) ? BNNL.DOCUMENTATION : [];
    const galleryGrid = document.getElementById('gallery-grid');
    const filterWrap = document.getElementById('gallery-filters');

    // Lightbox Elements
    const lightbox = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightbox-img');
    const lbCaption = document.getElementById('lightbox-caption');
    const lbCategory = document.getElementById('lightbox-category');
    const lbCounter = document.getElementById('lightbox-counter');
    const lbClose = document.getElementById('lightbox-close');
    const lbPrev = document.getElementById('lightbox-prev');
    const lbNext = document.getElementById('lightbox-next');

    let activeFilter = 'all';
    let currentItems = [];
    let currentIndex = 0;
    let lastTriggerEl = null;

    const renderGallery = (filter = 'all') => {
      if (!galleryGrid) return;
      const visibleDocs = filter === 'all' ? docs : docs.filter((item) => item.category === filter);

      galleryGrid.innerHTML = visibleDocs
        .map(
          (item, idx) => `
          <figure class="gallery-card is-filtered-in" style="animation-delay: ${Math.min(idx * 30, 240)}ms">
            <button
              type="button"
              class="gallery-card-btn"
              data-lightbox-group="documentation"
              data-lightbox-index="${idx}"
              aria-label="Perbesar dokumentasi: ${escapeHtml(item.title)}"
            >
              <div class="gallery-thumb">
                <img
                  src="${escapeHtml(item.src)}"
                  alt="${escapeHtml(item.alt)}"
                  width="${item.width}"
                  height="${item.height}"
                  loading="lazy"
                >
                <span class="gallery-zoom-hint" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                    <circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>
                  </svg>
                </span>
              </div>
              <figcaption class="gallery-caption-wrap">
                <span class="gallery-caption-cat">${escapeHtml(item.categoryLabel)}</span>
                <span class="gallery-caption-title">${escapeHtml(item.title)}</span>
              </figcaption>
            </button>
          </figure>`
        )
        .join('');
    };

    const updateLightboxContent = () => {
      const item = currentItems[currentIndex];
      if (!item || !lbImg) return;
      lbImg.src = item.src;
      lbImg.alt = item.alt || item.title;
      if (lbCaption) lbCaption.textContent = item.title;
      if (lbCategory) lbCategory.textContent = item.categoryLabel || '';
      if (lbCounter) lbCounter.textContent = `${currentIndex + 1} / ${currentItems.length}`;

      const hasMultiple = currentItems.length > 1;
      if (lbPrev) lbPrev.hidden = !hasMultiple;
      if (lbNext) lbNext.hidden = !hasMultiple;
    };

    const openLightbox = (items, index, triggerEl) => {
      if (!lightbox || !items.length) return;
      currentItems = items;
      currentIndex = index;
      lastTriggerEl = triggerEl || document.activeElement;

      updateLightboxContent();
      lightbox.hidden = false;
      requestAnimationFrame(() => lightbox.classList.add('is-open'));
      document.body.classList.add('no-scroll');
      if (lbClose) lbClose.focus();
    };

    const closeLightbox = () => {
      if (!lightbox || lightbox.hidden) return;
      lightbox.classList.remove('is-open');
      lightbox.hidden = true;
      document.body.classList.remove('no-scroll');
      if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
        lastTriggerEl.focus();
      }
    };

    const stepLightbox = (delta) => {
      if (currentItems.length <= 1) return;
      currentIndex = (currentIndex + delta + currentItems.length) % currentItems.length;
      updateLightboxContent();
    };

    // Gallery filter tabs
    if (filterWrap) {
      filterWrap.addEventListener('click', (event) => {
        const btn = event.target.closest('button[data-filter]');
        if (!btn) return;
        activeFilter = btn.dataset.filter;
        filterWrap.querySelectorAll('button').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
        });
        renderGallery(activeFilter);
      });
    }

    // Open lightbox from Work Documentation grid
    if (galleryGrid) {
      galleryGrid.addEventListener('click', (event) => {
        const trigger = event.target.closest('[data-lightbox-group="documentation"]');
        if (!trigger) return;
        const visibleDocs = activeFilter === 'all' ? docs : docs.filter((item) => item.category === activeFilter);
        const index = Number(trigger.dataset.lightboxIndex) || 0;
        openLightbox(visibleDocs, index, trigger);
      });
    }

    // Open lightbox from About Us 3-photo showcase
    const aboutTriggers = Array.from(document.querySelectorAll('[data-lightbox-group="about"]'));
    if (aboutTriggers.length > 0) {
      const aboutItems = aboutTriggers.map((btn) => {
        const img = btn.querySelector('img');
        return {
          src: btn.dataset.lightboxSrc,
          title: btn.dataset.lightboxCaption || '',
          categoryLabel: btn.dataset.lightboxCategory || '',
          alt: img ? img.alt : btn.dataset.lightboxCaption || ''
        };
      });

      aboutTriggers.forEach((btn, idx) => {
        btn.addEventListener('click', () => openLightbox(aboutItems, idx, btn));
      });
    }

    // Lightbox Controls
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbPrev) lbPrev.addEventListener('click', () => stepLightbox(-1));
    if (lbNext) lbNext.addEventListener('click', () => stepLightbox(1));

    if (lightbox) {
      lightbox.addEventListener('click', (event) => {
        if (event.target.hasAttribute('data-lightbox-close')) {
          closeLightbox();
        }
      });
    }

    document.addEventListener('keydown', (event) => {
      if (!lightbox || lightbox.hidden) return;
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        stepLightbox(-1);
      } else if (event.key === 'ArrowRight') {
        stepLightbox(1);
      }
    });

    renderGallery('all');
  };
})();
