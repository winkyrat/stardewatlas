/* Landing de Stardew Atlas: idioma, metadatos y enlaces. */
(() => {
  const $ = (sel) => document.querySelector(sel);
  const t = (key, vars) => I18N.t(key, vars);

  function applyDocMeta() {
    document.title = t('landing.docTitle');
    const desc = t('landing.docDesc');
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', desc);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', document.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', desc);
    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute('content', document.title);
    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute('content', desc);
  }

  function syncLangPicker() {
    const btn = $('#langButton');
    if (!btn) return;
    const flag = $('#langCurrentFlag');
    if (flag) flag.src = `assets/flags/${I18N.lang}.png`;
    btn.setAttribute('aria-label', `${t('label.lang')}: ${I18N.langName(I18N.lang)}`);
    document.querySelectorAll('#langList .lang-option').forEach((li) => {
      li.setAttribute('aria-selected', li.dataset.lang === I18N.lang ? 'true' : 'false');
    });
  }

  function updateFooterLinks() {
    document.querySelectorAll('.footer-langs a').forEach((link) => {
      const lang = link.getAttribute('hreflang');
      if (!lang) return;
      try {
        const url = new URL(location.href);
        url.searchParams.set('lang', lang);
        link.href = `${url.pathname}${url.search}`;
      } catch (e) { /* file:// */ }
    });
  }

  function closeLangMenu(focus) {
    const btn = $('#langButton');
    const list = $('#langList');
    if (!btn || !list || list.hidden) return;
    list.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    if (focus) btn.focus({ preventScroll: true });
  }

  function openLangMenu(direction) {
    const btn = $('#langButton');
    const list = $('#langList');
    if (!btn || !list) return;
    list.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    const opts = [...list.querySelectorAll('.lang-option')];
    if (!opts.length) return;
    if (direction === 0) {
      const cur = opts.find((o) => o.dataset.lang === I18N.lang) || opts[0];
      cur.focus({ preventScroll: true });
    } else if (direction > 0) {
      const i = opts.findIndex((o) => o.dataset.lang === I18N.lang);
      (opts[i + 1] || opts[0]).focus({ preventScroll: true });
    } else {
      opts[opts.length - 1].focus({ preventScroll: true });
    }
  }

  function setLanguage(lang) {
    I18N.setLang(lang);
    try { localStorage.setItem('sdv-lang', I18N.lang); } catch (e) { /* no storage */ }
    try {
      const url = new URL(location.href);
      url.searchParams.set('lang', I18N.lang);
      history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
    } catch (e) { /* file:// */ }
    I18N.apply(document);
    applyDocMeta();
    syncLangPicker();
    updateFooterLinks();
  }

  function initFloats() {
    const buttons = [...document.querySelectorAll('.landing-float')];
    const sounds = new Map();
    buttons.forEach((button) => {
      const name = button.dataset.sfx;
      if (!name) return;
      if (!sounds.has(name)) {
        const audio = new Audio(`assets/sfx/${name}.mp3`);
        audio.preload = 'auto';
        audio.volume = 0.45;
        sounds.set(name, audio);
      }
      button.addEventListener('click', () => {
        button.classList.remove('is-pop');
        void button.offsetWidth;
        button.classList.add('is-pop');
        clearTimeout(button._popTimer);
        button._popTimer = setTimeout(() => button.classList.remove('is-pop'), 720);
        const audio = sounds.get(name);
        if (!audio) return;
        try {
          audio.currentTime = 0;
          const playing = audio.play();
          if (playing && playing.catch) playing.catch(() => {});
        } catch (e) { /* audio no disponible */ }
      });
    });
  }

  function initLangMenu() {
    const btn = $('#langButton');
    const list = $('#langList');
    if (!btn || !list) return;
    btn.addEventListener('click', () => (list.hidden ? openLangMenu(0) : closeLangMenu()));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        openLangMenu(e.key === 'ArrowDown' ? 1 : -1);
      }
    });
    list.addEventListener('click', (e) => {
      const opt = e.target.closest('.lang-option');
      if (!opt) return;
      setLanguage(opt.dataset.lang);
      closeLangMenu(true);
    });
    list.addEventListener('keydown', (e) => {
      const opts = [...list.querySelectorAll('.lang-option')];
      const i = opts.indexOf(document.activeElement);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const step = e.key === 'ArrowDown' ? 1 : -1;
        opts[(i + step + opts.length) % opts.length].focus({ preventScroll: true });
      } else if (e.key === 'Home' || e.key === 'End') {
        e.preventDefault();
        opts[e.key === 'Home' ? 0 : opts.length - 1].focus({ preventScroll: true });
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (opts[i]) { setLanguage(opts[i].dataset.lang); closeLangMenu(true); }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closeLangMenu(true);
      }
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.lang-menu')) closeLangMenu();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLangMenu();
    });
  }

  const q = new URLSearchParams(location.search);
  let saved = null;
  try { saved = localStorage.getItem('sdv-lang'); } catch (e) { /* no storage */ }
  const browser = (() => {
    const list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || 'en'];
    for (const code of list) {
      const base = String(code).toLowerCase().split('-')[0];
      if (I18N.LANGS.includes(base)) return base;
    }
    return 'en';
  })();
  I18N.setLang(q.get('lang') || saved || browser);
  I18N.apply(document);
  applyDocMeta();
  initFloats();
  initLangMenu();
  syncLangPicker();
  updateFooterLinks();
})();
