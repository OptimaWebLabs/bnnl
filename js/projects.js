/**
 * Interactive 44-Project Experience Table & Mobile Cards
 * Supports category filter, year filter, live search, and expand/collapse.
 */
(() => {
  'use strict';

  const BNNL = (window.BNNL = window.BNNL || {});

  const INITIAL_VISIBLE = 12;

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const getBadgeClass = (category) => {
    if (category === 'Mechanical Work') return 'cat-badge cat-mechanical';
    if (category === 'Electrical Work') return 'cat-badge cat-electrical';
    return 'cat-badge cat-me';
  };

  BNNL.initProjects = () => {
    const projects = Array.isArray(BNNL.PROJECTS) ? BNNL.PROJECTS : [];
    const tbody = document.getElementById('projects-tbody');
    const cardsContainer = document.getElementById('projects-cards');
    const countEl = document.getElementById('projects-count');
    const emptyEl = document.getElementById('projects-empty');
    const toggleAllBtn = document.getElementById('projects-toggle-all');
    const resetBtn = document.getElementById('projects-reset');
    const searchInput = document.getElementById('project-search');
    const categoryContainer = document.getElementById('project-category-filters');
    const yearContainer = document.getElementById('project-year-filters');

    if (!tbody || !cardsContainer) return;

    const state = {
      category: 'all',
      year: 'all',
      query: '',
      showAll: false
    };

    const getFiltered = () => {
      const q = state.query.trim().toLowerCase();
      return projects.filter((item) => {
        const matchCat = state.category === 'all' || item.category === state.category;
        const matchYear = state.year === 'all' || item.year === state.year;
        const matchQuery =
          !q ||
          item.name.toLowerCase().includes(q) ||
          item.scope.toLowerCase().includes(q) ||
          item.customer.toLowerCase().includes(q) ||
          item.year.includes(q);
        return matchCat && matchYear && matchQuery;
      });
    };

    const render = () => {
      const filtered = getFiltered();
      const isFiltering = state.category !== 'all' || state.year !== 'all' || state.query.trim() !== '';
      const displayList = isFiltering || state.showAll ? filtered : filtered.slice(0, INITIAL_VISIBLE);

      // Render Desktop Table Rows
      tbody.innerHTML = displayList
        .map(
          (item) => `
          <tr>
            <td class="col-no">${item.no}</td>
            <td class="col-year">${escapeHtml(item.year)}</td>
            <td class="col-name">${escapeHtml(item.name)}</td>
            <td class="col-scope">${escapeHtml(item.scope)}</td>
            <td class="col-cat"><span class="${getBadgeClass(item.category)}">${escapeHtml(item.category)}</span></td>
            <td class="col-customer">${escapeHtml(item.customer)}</td>
          </tr>`
        )
        .join('');

      // Render Mobile Cards
      cardsContainer.innerHTML = displayList
        .map(
          (item) => `
          <article class="project-mobile-card">
            <div class="pmc-top">
              <span class="pmc-meta">#${item.no} · ${escapeHtml(item.year)}</span>
              <span class="${getBadgeClass(item.category)}">${escapeHtml(item.category)}</span>
            </div>
            <h3 class="pmc-title">${escapeHtml(item.name)}</h3>
            <p class="pmc-scope">${escapeHtml(item.scope)}</p>
            <p class="pmc-customer">Customer: <strong>${escapeHtml(item.customer)}</strong></p>
          </article>`
        )
        .join('');

      // Empty state & count text
      const hasResults = filtered.length > 0;
      if (emptyEl) emptyEl.hidden = hasResults;

      if (countEl) {
        if (!hasResults) {
          countEl.textContent = '0 proyek ditemukan';
        } else if (isFiltering) {
          countEl.textContent = `Menampilkan ${filtered.length} proyek sesuai filter (dari ${projects.length} total)`;
        } else {
          countEl.textContent = `Menampilkan ${displayList.length} dari ${projects.length} proyek`;
        }
      }

      // Toggle all button visibility
      if (toggleAllBtn) {
        if (isFiltering || filtered.length <= INITIAL_VISIBLE) {
          toggleAllBtn.hidden = true;
        } else {
          toggleAllBtn.hidden = false;
          toggleAllBtn.setAttribute('aria-expanded', String(state.showAll));
          toggleAllBtn.textContent = state.showAll
            ? 'Tampilkan Ringkas (12 Proyek)'
            : `Tampilkan Semua ${projects.length} Proyek`;
        }
      }
    };

    if (categoryContainer) {
      categoryContainer.addEventListener('click', (event) => {
        const btn = event.target.closest('button[data-category]');
        if (!btn) return;
        state.category = btn.dataset.category;
        categoryContainer.querySelectorAll('button').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
        });
        render();
      });
    }

    if (yearContainer) {
      yearContainer.addEventListener('click', (event) => {
        const btn = event.target.closest('button[data-year]');
        if (!btn) return;
        state.year = btn.dataset.year;
        yearContainer.querySelectorAll('button').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
        });
        render();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (event) => {
        state.query = event.target.value;
        render();
      });
    }

    if (toggleAllBtn) {
      toggleAllBtn.addEventListener('click', () => {
        state.showAll = !state.showAll;
        render();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.category = 'all';
        state.year = 'all';
        state.query = '';
        if (searchInput) searchInput.value = '';
        if (categoryContainer) {
          categoryContainer.querySelectorAll('button').forEach((b) => {
            b.classList.toggle('is-active', b.dataset.category === 'all');
          });
        }
        if (yearContainer) {
          yearContainer.querySelectorAll('button').forEach((b) => {
            b.classList.toggle('is-active', b.dataset.year === 'all');
          });
        }
        render();
      });
    }

    render();
  };
})();
