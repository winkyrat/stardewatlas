/* Selector día/noche. Arranca con prefers-color-scheme y recuerda la elección. */
(() => {
  const KEY = 'sdv-theme';
  const root = document.documentElement;
  const media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function stored() {
    try {
      const value = localStorage.getItem(KEY);
      return value === 'light' || value === 'dark' ? value : null;
    } catch (e) {
      return null;
    }
  }

  function apply(theme, persist) {
    root.dataset.theme = theme;
    if (persist) {
      try { localStorage.setItem(KEY, theme); } catch (e) { /* sin storage */ }
    }
    document.querySelectorAll('.theme-option').forEach((button) => {
      button.setAttribute('aria-pressed', button.dataset.theme === theme ? 'true' : 'false');
    });
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#1B1A17' : '#FBF6EC');
  }

  function init() {
    const initial = root.dataset.theme === 'dark' ? 'dark' : 'light';
    apply(initial, false);
    document.querySelectorAll('.theme-option').forEach((button) => {
      button.addEventListener('click', () => apply(button.dataset.theme === 'dark' ? 'dark' : 'light', true));
    });
    if (media && media.addEventListener) {
      media.addEventListener('change', (event) => {
        if (!stored()) apply(event.matches ? 'dark' : 'light', false);
      });
    }
    document.addEventListener('click', (event) => {
      document.querySelectorAll('.project-menu[open]').forEach((menu) => {
        if (!menu.contains(event.target)) menu.open = false;
      });
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        document.querySelectorAll('.project-menu[open]').forEach((menu) => { menu.open = false; });
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
