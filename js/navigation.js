/**
 * Navigation, Sticky Header, Mobile Drawer, Active Section Tracking & Back-to-Top
 */
(() => {
  'use strict';

  const BNNL = (window.BNNL = window.BNNL || {});

  BNNL.initNavigation = () => {
    const header = document.getElementById('site-header');
    const menuToggle = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const drawerClose = document.getElementById('drawer-close');
    const backdrop = document.getElementById('mobile-backdrop');
    const backToTop = document.getElementById('back-to-top');
    const desktopLinks = Array.from(document.querySelectorAll('.nav-link'));
    const mobileLinks = Array.from(document.querySelectorAll('.mobile-nav-link, .mobile-cta'));

    let isDrawerOpen = false;
    let lastFocusedEl = null;

    const openDrawer = () => {
      if (!drawer || !backdrop || !menuToggle) return;
      lastFocusedEl = document.activeElement;
      isDrawerOpen = true;
      backdrop.hidden = false;
      requestAnimationFrame(() => {
        backdrop.classList.add('is-open');
        drawer.classList.add('is-open');
      });
      drawer.setAttribute('aria-hidden', 'false');
      menuToggle.setAttribute('aria-expanded', 'true');
      document.body.classList.add('no-scroll');
      if (drawerClose) drawerClose.focus();
    };

    const closeDrawer = ({ restoreFocus = true } = {}) => {
      if (!isDrawerOpen || !drawer || !backdrop || !menuToggle) return;
      isDrawerOpen = false;
      backdrop.classList.remove('is-open');
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      menuToggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('no-scroll');

      window.setTimeout(() => {
        if (!isDrawerOpen) backdrop.hidden = true;
      }, 280);

      if (restoreFocus && lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
        lastFocusedEl.focus();
      }
    };

    if (menuToggle) {
      menuToggle.addEventListener('click', () => {
        if (isDrawerOpen) {
          closeDrawer();
        } else {
          openDrawer();
        }
      });
    }

    if (drawerClose) {
      drawerClose.addEventListener('click', () => closeDrawer());
    }

    if (backdrop) {
      backdrop.addEventListener('click', () => closeDrawer());
    }

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => closeDrawer({ restoreFocus: false }));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && isDrawerOpen) {
        closeDrawer();
      }
    });

    // Close drawer cleanly if resized up to desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024 && isDrawerOpen) {
        closeDrawer({ restoreFocus: false });
      }
    });

    // Sticky header elevation + Back-to-Top visibility
    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset;
      if (header) {
        header.classList.toggle('is-scrolled', y > 16);
      }
      if (backToTop) {
        backToTop.hidden = y < 480;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Active Navigation Highlighting via IntersectionObserver
    const sectionIds = ['beranda', 'tentang', 'visi-misi', 'layanan', 'informasi', 'legalitas', 'organisasi', 'proyek', 'dokumentasi', 'kontak'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const navMap = {
      'visi-misi': 'tentang',
      informasi: 'legalitas'
    };

    const setActiveLink = (sectionId) => {
      const targetId = navMap[sectionId] || sectionId;
      desktopLinks.forEach((link) => {
        const hrefId = (link.getAttribute('href') || '').replace('#', '');
        link.classList.toggle('is-active', hrefId === targetId);
      });
      mobileLinks.forEach((link) => {
        const hrefId = (link.getAttribute('href') || '').replace('#', '');
        link.classList.toggle('is-active', hrefId === sectionId);
      });
    };

    if ('IntersectionObserver' in window && sections.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible.length > 0) {
            setActiveLink(visible[0].target.id);
          }
        },
        {
          rootMargin: '-25% 0px -55% 0px',
          threshold: [0.1, 0.25, 0.5]
        }
      );

      sections.forEach((section) => observer.observe(section));
    }
  };
})();
