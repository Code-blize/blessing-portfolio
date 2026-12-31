/* =========================================================
   Obasi-Uzoma Blessing — Sunset Dusk Theme Controller
   ========================================================= */
(() => {
  'use strict';

  const root = document.documentElement;
  const toggleBtn = document.getElementById('themeToggle');
  const liveRegion = document.getElementById('liveRegion');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
  let transitionTimer = null;

  function isDark() {
    return root.getAttribute('data-theme') === 'dark';
  }

  function syncButton() {
    if (!toggleBtn) return;
    const dark = isDark();
    toggleBtn.setAttribute('aria-pressed', String(dark));
    toggleBtn.setAttribute(
      'aria-label',
      dark ? 'Switch to daylight mode' : 'Switch to sunset dark mode'
    );
    toggleBtn.setAttribute(
      'title',
      dark ? 'Switch to daylight' : 'Switch to sunset dusk'
    );
  }

  function announce(msg) {
    if (!liveRegion) return;
    liveRegion.textContent = '';
    requestAnimationFrame(() => {
      liveRegion.textContent = msg;
    });
  }

  function applyTheme(next, animate) {
    if (animate) {
      root.classList.add('theme-transitioning');
      clearTimeout(transitionTimer);
      transitionTimer = setTimeout(() => {
        root.classList.remove('theme-transitioning');
      }, 760);
    }

    root.setAttribute('data-theme', next);
    syncButton();
  }

  syncButton();

  if (toggleBtn) {
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const next = isDark() ? 'light' : 'dark';
      applyTheme(next, true);
      try {
        localStorage.setItem('theme', next);
      } catch (_) {
        /* ignore storage restrictions */
      }
      announce(
        next === 'dark'
          ? 'Sunset dark mode enabled. Butterflies shifted to fireflies.'
          : 'Daylight mode enabled.'
      );
    });
  }

  // Follow device theme changes only if the visitor hasn't toggled manually
  prefersDark.addEventListener?.('change', (e) => {
    let saved = null;
    try {
      saved = localStorage.getItem('theme');
    } catch (_) {
      return;
    }
    if (!saved) {
      applyTheme(e.matches ? 'dark' : 'light', true);
    }
  });
})();
