/* Analítica: Google Analytics 4 con consentimiento.
   Pegá tu ID de medición en GA_ID (Admin → Flujo de datos → tu web).
   Si GA_ID queda vacío, el banner no aparece y no se hace ninguna petición. */
(() => {
  const GA_ID = 'G-FBY9Z80VX9'; // ejemplo: 'G-ABC123DEF4'
  const KEY = 'sdv-consent';
  const host = location.hostname;
  const isLocal = /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/.test(host);
  const forced = new URLSearchParams(location.search).get('ga') === '1';
  const enabled = /^G-[A-Z0-9]{6,}$/i.test(GA_ID) && (!isLocal || forced);

  window.sdvTrack = () => {};

  if (!enabled) {
    const banner = document.getElementById('consentBanner');
    if (banner) banner.hidden = true;
    return;
  }

  let choice = null;
  try { choice = localStorage.getItem(KEY); } catch (e) { /* almacenamiento bloqueado */ }

  let loaded = false;

  function loadGtag() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'granted',
    });
    window.gtag('config', GA_ID, { anonymize_ip: true, send_page_view: true });
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
    document.head.appendChild(s);
    window.sdvTrack = (name, params) => {
      try { window.gtag('event', name, params || {}); } catch (e) { /* sin analítica */ }
    };
  }

  function decide(value) {
    choice = value;
    try { localStorage.setItem(KEY, value); } catch (e) { /* sin almacenamiento */ }
    const banner = document.getElementById('consentBanner');
    if (banner) banner.hidden = true;
    if (value === 'granted') {
      loadGtag();
      window.gtag('event', 'consent_granted');
    }
  }

  if (choice === 'granted') {
    loadGtag();
  } else if (choice !== 'denied') {
    const banner = document.getElementById('consentBanner');
    if (banner) {
      banner.hidden = false;
      const accept = document.getElementById('consentAccept');
      const reject = document.getElementById('consentReject');
      if (accept) accept.addEventListener('click', () => decide('granted'));
      if (reject) reject.addEventListener('click', () => decide('denied'));
      if (accept) {
        try { accept.focus({ preventScroll: true }); } catch (e) { /* sin foco */ }
      }
    }
  }
})();
