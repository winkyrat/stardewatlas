/* Selector de profesión con iconos, sincronizado con el <select> nativo. */
(() => {
  const pickers = [...document.querySelectorAll('[data-prof-picker]')];
  if (!pickers.length) return;

  function init(root) {
    const select = root.querySelector('select');
    const btn = root.querySelector('.prof-picker-btn');
    const list = root.querySelector('.prof-picker-list');
    const icon = root.querySelector('.prof-picker-icon');
    const label = root.querySelector('.prof-picker-label');
    if (!select || !btn || !list) return;
    const base = root.dataset.iconBase || '';

    const fieldLabel = () => {
      const field = root.closest('.fish-perk, .animal-field');
      const span = field && field.querySelector(':scope > span');
      return span ? span.textContent.trim() : '';
    };

    function build() {
      const value = select.value;
      list.innerHTML = [...select.options].map((opt) => {
        const iconHtml = opt.value === 'none'
          ? '<span class="prof-noicon"></span>'
          : `<img src="${base}${opt.value}.png" alt="">`;
        return `<li role="option" data-value="${opt.value}" aria-selected="${opt.value === value}" tabindex="-1">${iconHtml}<span>${opt.textContent}</span></li>`;
      }).join('');
    }

    function sync() {
      const opt = select.options[select.selectedIndex];
      const value = select.value;
      const hasIcon = value && value !== 'none';
      if (icon) {
        icon.hidden = !hasIcon;
        if (hasIcon) icon.src = `${base}${value}.png`;
      }
      if (label) label.textContent = opt ? opt.textContent : '';
      const prefix = fieldLabel();
      btn.setAttribute('aria-label', `${prefix}: ${label ? label.textContent : ''}`);
      list.querySelectorAll('[role="option"]').forEach((li) => {
        li.setAttribute('aria-selected', li.dataset.value === value ? 'true' : 'false');
      });
    }

    function close(focus) {
      if (list.hidden) return;
      list.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
      if (focus) btn.focus({ preventScroll: true });
    }

    function open() {
      build();
      sync();
      list.hidden = false;
      btn.setAttribute('aria-expanded', 'true');
      const opts = [...list.querySelectorAll('[role="option"]')];
      const selected = opts.find((o) => o.getAttribute('aria-selected') === 'true') || opts[0];
      if (selected) selected.focus({ preventScroll: true });
    }

    function pick(value) {
      if (![...select.options].some((o) => o.value === value)) return;
      select.value = value;
      select.dispatchEvent(new Event('change', { bubbles: true }));
      sync();
      close(true);
    }

    btn.addEventListener('click', () => (list.hidden ? open() : close()));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        open();
      }
    });

    list.addEventListener('click', (e) => {
      const li = e.target.closest('[role="option"]');
      if (li) pick(li.dataset.value);
    });

    list.addEventListener('keydown', (e) => {
      const opts = [...list.querySelectorAll('[role="option"]')];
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
        if (opts[i]) pick(opts[i].dataset.value);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        close(true);
      }
    });

    document.addEventListener('click', (e) => {
      if (!root.contains(e.target)) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });

    select.addEventListener('change', () => {
      build();
      sync();
    });

    new MutationObserver(() => {
      const wasOpen = !list.hidden;
      build();
      sync();
      if (wasOpen) {
        list.hidden = false;
        btn.setAttribute('aria-expanded', 'true');
      }
    }).observe(select, { childList: true, subtree: true, characterData: true });

    build();
    sync();
  }

  pickers.forEach(init);
})();
