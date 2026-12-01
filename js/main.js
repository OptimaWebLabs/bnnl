/**
 * Main Application Entry Point — Scroll Reveal & Module Orchestration
 */
(() => {
  'use strict';

  const BNNL = (window.BNNL = window.BNNL || {});

  const initScrollReveal = () => {
    const revealEls = Array.from(document.querySelectorAll('.reveal'));
    if (!revealEls.length) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    document.documentElement.classList.add('js-ready');

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '0px 0px -8% 0px',
        threshold: 0.08
      }
    );

    revealEls.forEach((el) => observer.observe(el));
  };

  const initFooterYear = () => {
    const yearEl = document.getElementById('footer-year');
    if (yearEl) {
      const currentYear = new Date().getFullYear();
      yearEl.textContent = currentYear >= 2026 ? String(currentYear) : '2026';
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
    initFooterYear();

    if (typeof BNNL.initNavigation === 'function') BNNL.initNavigation();
    if (typeof BNNL.initProjects === 'function') BNNL.initProjects();
    if (typeof BNNL.initGallery === 'function') BNNL.initGallery();
    if (typeof BNNL.initContact === 'function') BNNL.initContact();
  });
})();
