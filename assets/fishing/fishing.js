(() => {
  const $ = (sel) => document.querySelector(sel);
  const money = (n) => `${new Intl.NumberFormat('es-ES', { maximumFractionDigits: 0 }).format(n)}g`;
  const nameOf = (f) => f.nameEs || f.name;
  const diffOf = (f) => (f.difficulty == null ? '—' : f.difficulty);
  const FISH = window.FISH_DATA || [];

  const ZONES = [
    { id: 'beach', name: 'Playa y océano', x: 69, y: 83 },
    { id: 'river', name: 'Río del pueblo', x: 57, y: 55 },
    { id: 'lake', name: 'Lago de la montaña', x: 77, y: 20 },
    { id: 'forest', name: 'Bosque y estanque', x: 33, y: 62 },
    { id: 'secret', name: 'Bosque Secreto', x: 18, y: 74 },
    { id: 'sewer', name: 'Alcantarilla', x: 26, y: 84 },
    { id: 'desert', name: 'Desierto', x: 13, y: 13 },
    { id: 'witch', name: 'Pantano de la bruja', x: 8, y: 55 },
  ];

  const MAPS = {
    spring: '../assets/fishing/world-spring.png',
    summer: '../assets/fishing/world-summer.png',
    fall: '../assets/fishing/world-fall.png',
    winter: '../assets/fishing/world-winter.png',
  };

  const state = {
    season: 'spring',
    weather: 'sun',
    minutes: 720,
    profession: 'none',
    legendary: false,
    zone: null,
  };

  function zoneIds(location) {
    const s = String(location || '').toLowerCase();
    const out = [];
    if (s.includes('ocean') || s.includes('saltwater') || s.includes('night market')) out.push('beach');
    if (s === 'river') out.push('river');
    if (s.includes('mountain lake')) out.push('lake');
    if (s.includes('forest pond') || s.includes('forest (')) out.push('forest');
    if (s.includes('secret woods')) out.push('secret');
    if (s.includes('sewers') || s.includes('mutant bug')) out.push('sewer');
    if (s.includes('desert')) out.push('desert');
    if (s.includes("witch's swamp")) out.push('witch');
    return out;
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
    const t = ((minutes % 1440) + 1440) % 1440;
    return f.ranges.some(([a, b]) => (b > a ? t >= a && t < b : t >= a || t < b));
  }

  function weatherOk(f) {
    if (f.weather === 'both') return true;
    if (state.weather === 'sun') return f.weather === 'sunny';
    return f.weather === 'rainy';
  }

  function legendary(f) {
    return String(f.category || '').includes('legendary');
  }

  function availableFor(zoneId) {
    return FISH.filter((f) => {
      if (f.type !== 'rod') return false;
      if (!f.seasons || !f.seasons.includes(state.season)) return false;
      if (!weatherOk(f)) return false;
      if (!isActive(f, state.minutes)) return false;
      if (f.category === 'night-market' || f.category === 'other') return false;
      if (legendary(f) && !state.legendary) return false;
      return zoneIds(f.location).includes(zoneId);
    }).sort((a, b) => b.price - a.price);
  }

  function multiplier() {
    return state.profession === 'angler' ? 1.5 : state.profession === 'fisher' ? 1.25 : 1;
  }

  function priceOf(f) {
    return Math.round(f.price * multiplier());
  }

  function timeLabel(f) {
    return String(f.time || '').replace('–', '–');
  }

  function updateTimeLabel() {
    const h = Math.floor(state.minutes / 60) % 24;
    $('#timeOut').textContent = `${String(h).padStart(2, '0')}:00`;
  }

  function renderPins(data, bestId) {
    const pins = $('#pins');
    pins.innerHTML = ZONES.map((z) => {
      const list = data[z.id] || [];
      const top = list[0];
      const cls = [
        'pin',
        state.zone === z.id ? 'is-active' : '',
        z.id === bestId ? 'is-best' : '',
      ].filter(Boolean).join(' ');
      return `<button class="${cls}" data-zone="${z.id}" style="left:${z.x}%;top:${z.y}%" title="${z.name}${top ? ': ' + nameOf(top) + ' · ' + money(priceOf(top)) : ''}">
        <span class="pin-dot"></span>
        <span class="pin-label">${z.name}</span>
      </button>`;
    }).join('');
    pins.querySelectorAll('.pin').forEach((b) => {
      b.addEventListener('click', () => {
        state.zone = b.dataset.zone;
        render();
      });
    });
  }

  let bestFish = null;

  function render() {
    updateTimeLabel();
    $('#mapImage').src = MAPS[state.season];

    const data = {};
    ZONES.forEach((z) => { data[z.id] = availableFor(z.id); });

    const ranked = ZONES.map((z) => {
      const list = data[z.id];
      return { z, list, top: list[0], max: list[0] ? priceOf(list[0]) : 0, avg: list.length ? Math.round(list.reduce((a, f) => a + priceOf(f), 0) / list.length) : 0 };
    }).filter((r) => r.list.length).sort((a, b) => b.max - a.max || b.avg - a.avg);

    const best = ranked[0];
    let bestZone = best ? best.z : null;
    bestFish = best ? best.top : null;

    if (bestZone) {
      $('#bestZone').textContent = bestZone.name;
      $('#bestFish').textContent = `${nameOf(bestFish)} · ${money(priceOf(bestFish))}${bestFish.difficulty == null ? '' : ' · dificultad ' + diffOf(bestFish)}`;
    } else {
      $('#bestZone').textContent = 'Sin peces';
      $('#bestFish').textContent = 'Probá otra estación, clima u hora.';
    }

    $('#ranking').innerHTML = ranked.slice(0, 6).map((r, i) => `
      <div class="rank-row">
        <span class="rank-n">${i + 1}</span>
        <button type="button" data-rank-zone="${r.z.id}">${r.z.name}<br><small>${r.list.length} peces · media ${money(r.avg)}</small></button>
        <b>${money(r.max)}</b>
      </div>`).join('') || '<p class="fish-empty">Nada disponible.</p>';
    $('#ranking').querySelectorAll('[data-rank-zone]').forEach((b) => {
      b.addEventListener('click', () => { state.zone = b.dataset.rankZone; render(); });
    });

    if (!state.zone || !(data[state.zone] || []).length) state.zone = bestZone ? bestZone.id : 'beach';

    renderPins(data, bestZone ? bestZone.id : null);

    const zone = ZONES.find((z) => z.id === state.zone) || ZONES[0];
    const list = data[zone.id] || [];
    const zoneTop = list[0];
    $('#zonePanel').innerHTML = `
      <div class="zone-head">
        <h2>${zone.name}</h2>
        <p>${list.length} peces disponibles${zoneTop ? ` · el más caro: ${nameOf(zoneTop)} (${money(priceOf(zoneTop))})` : ''}</p>
      </div>
      ${list.length ? `<div class="fish-list">${list.map((f) => `
        <div class="fish-row">
          <img src="../assets/fishing/fish/${f.id}.png" alt="${nameOf(f)}" loading="lazy" decoding="async">
          <span class="fish-name"><b>${nameOf(f)}</b><small>${f.difficulty == null ? '' : 'Dificultad ' + diffOf(f) + ' · '}${timeLabel(f)}${weatherTag(f)}</small></span>
          <span class="fish-price"><b>${money(priceOf(f))}</b><small>por captura</small></span>
        </div>`).join('')}</div>` : '<p class="fish-empty">No hay peces de caña en esta zona con esas condiciones.</p>'}
    `;
  }

  function weatherTag(f) {
    if (f.weather === 'sunny') return ' · sol';
    if (f.weather === 'rainy') return ' · lluvia';
    return '';
  }

  document.querySelectorAll('[data-season]').forEach((b) => {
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
  $('#legendary').addEventListener('change', (e) => {
    state.legendary = e.target.checked;
    render();
  });

  render();
})();
