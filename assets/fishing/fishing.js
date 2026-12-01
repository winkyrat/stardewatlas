(() => {
  const $ = (sel) => document.querySelector(sel);
  const t = (key, vars) => I18N.t(key, vars);
  const locale = () => (I18N.LOCALES && I18N.LOCALES[I18N.lang]) || 'en-US';
  const money = (n) => `${new Intl.NumberFormat(locale(), { maximumFractionDigits: 0 }).format(n)}g`;
  const pct = (x) => {
    const v = x * 100;
    const digits = v > 0 && v < 10 ? 1 : 0;
    return `${new Intl.NumberFormat(locale(), { maximumFractionDigits: digits }).format(v)}%`;
  };
  const FISH = window.FISH_DATA || [];
  const SPAWN = window.FISH_SPAWN || {};

  const ZONES = [
    { id: 'beach', x: 69, y: 92.2 },
    { id: 'river', x: 57, y: 61.1 },
    { id: 'lake', x: 77, y: 22.2 },
    { id: 'forest', x: 33, y: 68.9 },
    { id: 'secret', x: 18, y: 82.2 },
    { id: 'sewer', x: 26, y: 93.3 },
    { id: 'desert', x: 13, y: 14.4 },
    { id: 'witch', x: 8, y: 61.1 },
  ];

  const ZONE_COLORS = {
    beach: ['#F7E3B8', '#8A6420'],
    river: ['#CDE6F2', '#2F6075'],
    lake: ['#CBE3DA', '#2F5C4E'],
    forest: ['#D7E6C5', '#456B36'],
    secret: ['#BBD4A8', '#31502A'],
    sewer: ['#D8D1C7', '#5C5348'],
    desert: ['#F0D8A8', '#7A5B1E'],
    witch: ['#E0CDEA', '#5B3E6B'],
  };

  const MAPS = {
    spring: '../assets/fishing/world-spring.png?v=20261201y',
    summer: '../assets/fishing/world-summer.png?v=20261201y',
    fall: '../assets/fishing/world-fall.png?v=20261201y',
    winter: '../assets/fishing/world-winter.png?v=20261201y',
  };

  const warmedMaps = new Set();
  function warmMap(season) {
    if (!MAPS[season] || season === state.season || warmedMaps.has(season)) return;
    warmedMaps.add(season);
    const img = new Image();
    img.decoding = 'async';
    img.src = MAPS[season];
  }
  function warmAllMaps() {
    Object.keys(MAPS).forEach((season) => { if (season !== state.season) warmMap(season); });
  }

  const state = {
    season: 'spring',
    weather: 'sun',
    minutes: 720,
    profession: 'none',
    legendary: false,
    access: { secret: false, sewer: false, desert: false, witch: false },
    level: 10,
    distance: 5,
    perfect: false,
    bobber: false,
    zone: null,
  };

  /* Probabilidades de calidad base por distancia y nivel (wiki, 1.6).
     Índice = nivel / 2: 0-1, 2-3, 4-5, 6-7, 8-9, 10-11. */
  const QUALITY = {
    1: [[100, 0, 0], [100, 0, 0], [100, 0, 0], [100, 0, 0], [100, 0, 0], [100, 0, 0]],
    2: [[73, 27, 0], [67, 33, 0], [56, 44, 0], [33, 67, 0], [0, 100, 0], [0, 100, 0]],
    3: [[42, 57, 1], [27, 71, 1], [3, 95, 2], [0, 98, 2], [0, 95, 5], [0, 10, 90]],
    5: [[20, 39, 41], [0, 49, 51], [0, 32, 68], [0, 0, 100], [0, 0, 100], [0, 0, 100]],
  };

  function qualityWeights(s = state) {
    const i = Math.min(5, Math.floor(s.level / 2));
    let w;
    if (s.distance === 4) {
      w = QUALITY[3][i].map((v, k) => (v + QUALITY[5][i][k]) / 2);
    } else {
      w = QUALITY[s.distance][i].slice();
    }
    let q = [w[0] / 100, w[1] / 100, w[2] / 100, 0];
    if (s.bobber) q = [0, q[0], q[1], q[2] + q[3]];
    if (s.perfect) q = [q[0], 0, q[1], q[2] + q[3]];
    return q;
  }

  function avgQuality(s = state) {
    const q = qualityWeights(s);
    return q[0] + q[1] * 1.25 + q[2] * 1.5 + q[3] * 2;
  }

  const zoneName = (z) => t(`fish.zone.${z.id}`);
  const fishName = (f) => (f.names && f.names[I18N.lang]) || f.name;
  const diffOf = (f) => (f.difficulty == null ? '—' : f.difficulty);

  function zoneIds(f) {
    const sp = SPAWN[f.id];
    if (sp && sp.z) return sp.z;
    // Respaldo por etiqueta de la ficha si falta el dato de aparición.
    const s = String(f.location || '').toLowerCase();
    const out = [];
    for (const raw of s.split(',')) {
      const part = raw.trim();
      if (part === 'ocean' || part.startsWith('ocean ') || part === 'saltwater locations') out.push('beach');
      if (part === 'river') out.push('river');
      if (part === 'mountain lake') out.push('lake');
      if (part === 'forest pond' || part.startsWith('forest (')) out.push('forest');
      if (part === 'secret woods') out.push('secret');
      if (part === 'sewers' || part === 'mutant bug lair') out.push('sewer');
      if (part === 'desert') out.push('desert');
      if (part === "witch's swamp") out.push('witch');
      if (part === 'freshwater locations') out.push('river', 'lake', 'forest', 'secret', 'desert');
    }
    return [...new Set(out)];
  }

  function toMinutes(text) {
    const m = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(text.trim());
    if (!m) return null;
    let h = Number(m[1]) % 12;
    if (m[3].toUpperCase() === 'PM') h += 12;
    return h * 60 + Number(m[2]);
  }

  function timeRanges(text) {
    return String(text || '')
      .split(',')
      .map((part) => {
        const bits = part.split(/[–-]/).map((s) => s.trim()).filter(Boolean);
        if (bits.length !== 2) return null;
        const a = toMinutes(bits[0]);
        const b = toMinutes(bits[1]);
        return a == null || b == null ? null : [a, b];
      })
      .filter(Boolean);
  }

  for (const f of FISH) f.ranges = timeRanges(f.time);

  function isActive(f, minutes) {
    const tm = ((minutes % 1440) + 1440) % 1440;
    return f.ranges.some(([a, b]) => (b > a ? tm >= a && tm < b : tm >= a || tm < b));
  }

  function weatherOk(f, s = state) {
    if (f.weather === 'both') return true;
    if (s.weather === 'sun') return f.weather === 'sunny';
    return f.weather === 'rainy';
  }

  const legendary = (f) => String(f.category || '').includes('legendary');
  const isOther = (f) => f.category === 'other';

  function availableFor(zoneId, s = state) {
    return FISH.filter((f) => {
      if (f.type !== 'rod') return false;
      if (f.category === 'night-market') return false;
      if (!f.seasons || !f.seasons.includes(s.season)) return false;
      if (!weatherOk(f, s)) return false;
      if (!isActive(f, s.minutes)) return false;
      if (legendary(f) && !s.legendary) return false;
      return zoneIds(f).includes(zoneId);
    });
  }

  const multiplier = (s = state) => (s.profession === 'angler' ? 1.5 : s.profession === 'fisher' ? 1.25 : 1);
  const priceOf = (f, s = state) => Math.round(f.price * (isOther(f) ? 1 : avgQuality(s) * multiplier(s)));
  const timeLabel = (f) => String(f.time || '');

  /* Probabilidad de que un pez pase su chequeo, antes de competir por orden.
     Nivel y distancia salen de Data/Fish; los legendarios usan su regla. */
  function catchChance(f, s = state) {
    const sp = SPAWN[f.id];
    if (!sp) return 0;
    if (sp.flat != null) return sp.flat;
    if (sp.boss != null) {
      if (s.level < (sp.minLevel || 0) || s.distance < (sp.minDepth || 0)) return 0;
      return sp.boss;
    }
    let p = sp.base;
    p -= Math.max(0, sp.depth - s.distance) * sp.mul * sp.base;
    p += s.level / 50;
    p = Math.max(0, Math.min(0.9, p));
    if (sp.loc != null) p *= sp.loc;
    return p;
  }

  /* El juego recorre los candidatos en orden aleatorio y se queda con el
     primero que pasa. P_i = p_i * integral de prod(1 - p_j*u). */
  function winProbs(ps) {
    const N = 96;
    const us = [];
    for (let k = 0; k <= N; k++) us.push(k / N);
    const F = us.map((u) => ps.reduce((a, p) => a * (1 - p * u), 1));
    return ps.map((p) => {
      if (p <= 0) return 0;
      let sum = 0;
      for (let k = 0; k <= N; k++) {
        const w = k === 0 || k === N ? 1 : (k % 2 ? 4 : 2);
        sum += (w / 3 / N) * (F[k] / (1 - p * us[k]));
      }
      return p * sum;
    });
  }

  function zoneStats(zoneId, s = state) {
    const list = availableFor(zoneId, s);
    const regular = list.filter((f) => !legendary(f));
    const unique = list.filter((f) => legendary(f));
    const ps = regular.map((f) => catchChance(f, s));
    const probs = winProbs(ps);
    const Q = regular.reduce((a, f, i) => a * (1 - ps[i]), 1);
    const caught = 1 - Q;
    const rows = regular.map((f, i) => {
      const price = priceOf(f, s);
      return { f, p: ps[i], P: caught ? probs[i] / caught : 0, price, ev: probs[i] * price };
    }).sort((a, b) => b.ev - a.ev || b.P - a.P);
    const evCast = rows.reduce((a, r) => a + r.ev, 0);
    const uniqueRows = unique.map((f) => ({
      f,
      p: catchChance(f, s),
      price: priceOf(f, s),
    })).sort((a, b) => b.price - a.price);
    return {
      zoneId,
      rows,
      unique: uniqueRows,
      caught,
      evCast,
      evCatch: caught ? evCast / caught : 0,
      top: rows.find((r) => !isOther(r.f)) || rows[0] || null,
    };
  }

  function formatHour(m) {
    return String(Math.floor(m / 60) % 24).padStart(2, '0');
  }

  function weatherTag(f) {
    if (f.weather === 'sunny') return ` · ${t('fish.sun')}`;
    if (f.weather === 'rainy') return ` · ${t('fish.rain')}`;
    return '';
  }

  function updateTimeLabel() {
    const h = Math.floor(state.minutes / 60) % 24;
    $('#timeOut').textContent = `${String(h).padStart(2, '0')}:00`;
  }

  function updateMapMood() {
    const h = ((state.minutes / 60) % 24 + 24) % 24;
    let bg;
    if (h < 5) bg = 'rgba(8, 18, 48, .58)';
    else if (h < 7) bg = 'rgba(75, 50, 40, .34)';
    else if (h < 9) bg = 'rgba(60, 45, 32, .23)';
    else if (h < 17) bg = 'rgba(18, 26, 16, .22)';
    else if (h < 19) bg = 'rgba(80, 50, 35, .32)';
    else if (h < 21) bg = 'rgba(25, 35, 70, .40)';
    else bg = 'rgba(8, 18, 48, .58)';
    const light = $('#mapLight');
    if (light) light.style.background = bg;
    const frame = $('.map-frame');
    if (frame) frame.classList.toggle('is-rain', state.weather === 'rain');
  }

  function initRain() {
    const box = $('#rain');
    if (!box || box.childElementCount) return;
    const count = 64;
    for (let i = 0; i < count; i++) {
      const d = document.createElement('i');
      const x = ((i + 0.2 + Math.random() * 0.6) / count) * 100;
      d.style.setProperty('--x', `${x.toFixed(2)}%`);
      d.style.setProperty('--rot', `${-(16 + Math.random() * 8).toFixed(1)}deg`);
      d.style.setProperty('--dx', `${(10 + Math.random() * 30).toFixed(1)}px`);
      d.style.height = `${(8 + Math.random() * 14).toFixed(1)}px`;
      d.style.animationDuration = `${(0.7 + Math.random() * 0.7).toFixed(2)}s`;
      d.style.animationDelay = `${(-Math.random() * 1.4).toFixed(2)}s`;
      d.style.opacity = `${(0.25 + Math.random() * 0.45).toFixed(2)}`;
      box.appendChild(d);
    }
  }

  let routeCache = { key: '', slots: [] };

  function renderPins(zones, stats, bestId) {
    const pins = $('#pins');
    pins.innerHTML = zones.map((z) => {
      const st = stats[z.id];
      const top = st.top;
      const cls = ['pin', state.zone === z.id ? 'is-active' : '', z.id === bestId ? 'is-best' : ''].filter(Boolean).join(' ');
      return `<button class="${cls}" data-zone="${z.id}" style="left:${z.x}%;top:${z.y}%" title="${zoneName(z)}${top ? ': ' + fishName(top.f) + ' ? ' + money(top.price) + ' ? ' + money(st.evCast) + ' ' + t('fish.perCast') : ''}">
        <span class="pin-dot"></span>
        <span class="pin-label">${zoneName(z)}</span>
      </button>`;
    }).join('');
    pins.querySelectorAll('.pin').forEach((b) => {
      b.addEventListener('click', () => {
        state.zone = b.dataset.zone;
        if (window.sdvTrack) window.sdvTrack('fish_zone', { zone: state.zone, season: state.season, weather: state.weather });
        render();
      });
    });
  }

  function renderRoute(zones) {
    const el = $('#route');
    if (!el) return;
    const key = [zones.map((z) => z.id).join(','), state.season, state.weather, state.level, state.distance, state.profession, state.perfect ? 1 : 0, state.bobber ? 1 : 0, state.legendary ? 1 : 0].join('|');
    if (routeCache.key !== key) {
      const slots = [];
      for (let start = 360; start <= 1440; start += 120) {
        const mid = start + 60;
        const opts = { ...state, minutes: mid };
        const cand = zones.map((z) => zoneStats(z.id, opts)).filter((st) => st.rows.length);
        cand.sort((a, b) => b.evCast - a.evCast);
        const best = cand[0];
        if (best) slots.push({
          start,
          mid,
          label: `${formatHour(start)}–${formatHour(start + 120)}`,
          zone: zones.find((z) => z.id === best.zoneId),
          ev: best.evCast,
          evCatch: best.evCatch,
          rate: best.caught,
          top: best.top,
        });
      }
      routeCache = { key, slots };
    }
    const used = [];
    for (const s of routeCache.slots) if (!used.some((z) => z.id === s.zone.id)) used.push(s.zone);
    const legend = $('#routeLegend');
    if (legend) {
      legend.innerHTML = used.map((z) => {
        const [zc, zi] = ZONE_COLORS[z.id] || ['#FFFDF8', '#33302B'];
        return `<span class="route-key" style="--zc:${zc};--zi:${zi}"><i></i>${zoneName(z)}</span>`;
      }).join('');
    }
    const scroller = el.parentElement;
    const keepScroll = scroller ? scroller.scrollLeft : 0;
    el.innerHTML = routeCache.slots.map((s) => {
      const [zc, zi] = ZONE_COLORS[s.zone.id] || ['#FFFDF8', '#33302B'];
      const active = state.minutes >= s.start && state.minutes < s.start + 120;
      const title = `${zoneName(s.zone)} · ${money(s.ev)} ${t('fish.perCast')} · ${money(s.evCatch)} ${t('fish.perCatch')} · ${pct(s.rate)} ${t('fish.catchRate')}${s.top ? ' · ' + fishName(s.top.f) + ' ' + pct(s.top.P) : ''}`;
      return `<button type="button" class="route-seg${active ? ' is-active' : ''}" style="--zc:${zc};--zi:${zi}" data-route-time="${s.mid}" data-route-zone="${s.zone.id}" title="${title}">
        <span class="route-time">${s.label}</span>
        <span class="route-rate">${pct(s.rate)}</span>
        <span class="route-zone">${zoneName(s.zone)}</span>
        <span class="route-ev">${money(s.ev)}<small>/${t('fish.perCast')}</small></span>
        <span class="route-catch">${money(s.evCatch)} ${t('fish.perCatch')}</span>
        <span class="route-target">${s.top ? fishName(s.top.f) + ' · ' + pct(s.top.P) : '—'}</span>
      </button>`;
    }).join('');
    if (scroller) scroller.scrollLeft = keepScroll;
    el.querySelectorAll('[data-route-zone]').forEach((b) => {
      b.addEventListener('click', () => {
        state.minutes = Number(b.dataset.routeTime);
        state.zone = b.dataset.routeZone;
        $('#time').value = state.minutes;
        if (window.sdvTrack) window.sdvTrack('fish_route', { zone: state.zone, season: state.season, weather: state.weather, time: state.minutes });
        render();
      });
    });
  }

  function render() {
    updateTimeLabel();
    updateMapMood();
    const qf = new Intl.NumberFormat(locale(), { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const qw = qualityWeights();
    $('#qualityOut').textContent = '×' + qf.format(avgQuality());
    $('#qualityOut').title = [
      t('quality.normal') + ' ' + Math.round(qw[0] * 100) + '%',
      t('quality.silver') + ' ' + Math.round(qw[1] * 100) + '%',
      t('quality.gold') + ' ' + Math.round(qw[2] * 100) + '%',
      t('quality.iridium') + ' ' + Math.round(qw[3] * 100) + '%',
    ].join(' · ');
    $('#mapImage').src = MAPS[state.season];

    const base = new Set(['beach', 'river', 'lake', 'forest']);
    const zones = ZONES.filter((z) => base.has(z.id) || state.access[z.id]);
    const stats = {};
    zones.forEach((z) => { stats[z.id] = zoneStats(z.id); });

    const ranked = zones.map((z) => ({ z, ...stats[z.id] }))
      .filter((r) => r.rows.length)
      .sort((a, b) => b.evCast - a.evCast || b.caught - a.caught);

    const best = ranked[0];
    const bestZone = best ? best.z : null;

    if (best) {
      $('#bestZone').textContent = zoneName(bestZone);
      $('#bestFish').innerHTML = `${t('fish.evLine', { ev: money(best.evCast), rate: pct(best.caught) })}<br><span class="fish-percatch">${t('fish.evCatchLine', { ev: money(best.evCatch) })}</span><br><span class="fish-target">${t('fish.target')}: ${best.top ? fishName(best.top.f) + ' · ' + pct(best.top.P) : t('fish.noFish')}</span>`;
    } else {
      $('#bestZone').textContent = t('fish.noFish');
      $('#bestFish').textContent = t('fish.tryOther');
    }

    $('#ranking').innerHTML = ranked.slice(0, 6).map((r, i) => `
      <div class="rank-row">
        <span class="rank-n">${i + 1}</span>
        <button type="button" data-rank-zone="${r.z.id}">${zoneName(r.z)}<br><small>${t('fish.rankMeta', { n: r.rows.length, rate: pct(r.caught) })}</small></button>
        <b>${money(r.evCast)}<small>/${t('fish.perCast')}</small></b>
      </div>`).join('') || `<p class="fish-empty">${t('fish.noFish')}</p>`;
    $('#ranking').querySelectorAll('[data-rank-zone]').forEach((b) => {
      b.addEventListener('click', () => { state.zone = b.dataset.rankZone; render(); });
    });

    if (!state.zone || !(stats[state.zone] || { rows: [] }).rows.length) state.zone = bestZone ? bestZone.id : zones[0].id;

    renderPins(zones, stats, bestZone ? bestZone.id : null);

    const zone = zones.find((z) => z.id === state.zone) || zones[0];
    const st = stats[zone.id];
    const top = st.top;
    $('#zonePanel').innerHTML = `
      <div class="zone-head">
        <h2>${zoneName(zone)}</h2>
        <p>${t('fish.zoneMeta', { n: st.rows.length, ev: money(st.evCast), rate: pct(st.caught) })}</p>
      </div>
      <p class="zone-catch">${t('fish.evCatchLine', { ev: money(st.evCatch) })}</p>
      ${top ? `<p class="zone-target">${t('fish.target')}: <b>${fishName(top.f)}</b> · ${pct(top.P)} · ${money(top.price)}</p>` : ''}
      ${st.rows.length ? `<div class="fish-list">${st.rows.map((r) => `
        <div class="fish-row${isOther(r.f) ? ' is-other' : ''}">
          <img src="../assets/fishing/fish/${r.f.id}.png" alt="${fishName(r.f)}" loading="lazy" decoding="async">
          <span class="fish-name"><b>${fishName(r.f)}${isOther(r.f) ? ' ' : ''}${isOther(r.f) ? `<span class="fish-badge">${t('fish.notFish')}</span>` : ''}</b><small>${r.f.difficulty == null ? '' : t('fish.difficulty') + ' ' + diffOf(r.f) + ' · '}${timeLabel(r.f)}${weatherTag(r.f)}</small></span>
          <span class="fish-price"><b>${money(r.price)}</b><small>${pct(r.P)} ${t('fish.share')}</small></span>
        </div>`).join('')}</div>` : `<p class="fish-empty">${t('fish.emptyZone')}</p>`}
      ${st.unique.length ? `
        <h3 class="fish-subhead">${t('fish.uniqueTitle')}</h3>
        <div class="fish-list">${st.unique.map((r) => `
          <div class="fish-row is-unique">
            <img src="../assets/fishing/fish/${r.f.id}.png" alt="${fishName(r.f)}" loading="lazy" decoding="async">
            <span class="fish-name"><b>${fishName(r.f)} <span class="fish-badge">${t('fish.unique')}</span></b><small>${r.f.difficulty == null ? '' : t('fish.difficulty') + ' ' + diffOf(r.f) + ' · '}${timeLabel(r.f)}${weatherTag(r.f)}</small></span>
            <span class="fish-price"><b>${money(r.price)}</b><small>${pct(r.p)} ${t('fish.perCast')}</small></span>
          </div>`).join('')}</div>` : ''}
    `;
    renderRoute(zones);
  }

  function applyDocMeta() {
    document.title = t('fish.docTitle');
    const desc = t('fish.docDesc');
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', desc);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', document.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', desc);
  }

  function syncLangPicker() {
    const btn = $('#langButton');
    if (!btn) return;
    const flag = $('#langCurrentFlag');
    if (flag) flag.src = `../assets/flags/${I18N.lang}.png`;
    btn.setAttribute('aria-label', `${t('label.lang')}: ${I18N.langName(I18N.lang)}`);
    document.querySelectorAll('#langList .lang-option').forEach((li) => {
      li.setAttribute('aria-selected', li.dataset.lang === I18N.lang ? 'true' : 'false');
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
    render();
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
    syncLangPicker();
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
  ['secret', 'sewer', 'desert', 'witch'].forEach((k) => { if (q.get(k) === '1') state.access[k] = true; });
  I18N.apply(document);
  applyDocMeta();
  initLangMenu();

  document.querySelectorAll('[data-season]').forEach((b) => {
    const warm = () => warmMap(b.dataset.season);
    b.addEventListener('mouseenter', warm, { once: true });
    b.addEventListener('focus', warm, { once: true });
    b.addEventListener('click', () => {
      state.season = b.dataset.season;
      document.querySelectorAll('[data-season]').forEach((x) => x.classList.toggle('is-active', x === b));
      render();
    });
  });
  document.querySelectorAll('[data-weather]').forEach((b) => {
    b.addEventListener('click', () => {
      state.weather = b.dataset.weather;
      document.querySelectorAll('[data-weather]').forEach((x) => x.classList.toggle('is-active', x === b));
      render();
    });
  });
  $('#time').addEventListener('input', (e) => {
    state.minutes = Number(e.target.value);
    render();
  });
  $('#profession').addEventListener('change', (e) => {
    state.profession = e.target.value;
    render();
  });

  $('#fishLevel').addEventListener('change', (e) => {
    state.level = Number(e.target.value);
    render();
  });
  $('#distance').addEventListener('change', (e) => {
    state.distance = Number(e.target.value);
    render();
  });
  $('#perfect').addEventListener('change', (e) => {
    state.perfect = e.target.checked;
    render();
  });
  $('#bobber').addEventListener('change', (e) => {
    state.bobber = e.target.checked;
    render();
  });
  $('#legendary').addEventListener('change', (e) => {
    state.legendary = e.target.checked;
    render();
  });
  const access = { zoneSecret: 'secret', zoneSewer: 'sewer', zoneDesert: 'desert', zoneWitch: 'witch' };
  Object.entries(access).forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.checked = state.access[key];
    el.addEventListener('change', (e) => {
      state.access[key] = e.target.checked;
      try {
        const url = new URL(location.href);
        if (state.access[key]) url.searchParams.set(key, '1');
        else url.searchParams.delete(key);
        history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
      } catch (e2) { /* file:// */ }
      render();
    });
  });

  initRain();
  render();
  if ('requestIdleCallback' in window) requestIdleCallback(warmAllMaps, { timeout: 1200 });
  else setTimeout(warmAllMaps, 400);
})();
