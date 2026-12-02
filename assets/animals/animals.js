(() => {
  const $ = (sel) => document.querySelector(sel);
  const t = (key, vars) => I18N.t(key, vars);
  const locale = () => (I18N.LOCALES && I18N.LOCALES[I18N.lang]) || 'en-US';
  const money = (n) => `${new Intl.NumberFormat(locale(), { maximumFractionDigits: 0 }).format(Math.round(n))}g`;
  const num = (n, digits = 2) => new Intl.NumberFormat(locale(), { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n);
  const DATA = window.ANIMAL_DATA || { animals: [], buildings: [], products: {}, machines: {} };
  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  const nameOf = (obj) => (obj.n && obj.n[I18N.lang]) || (obj.n && obj.n.en) || obj.id;
  const productName = (id) => (DATA.products[id] ? nameOf(DATA.products[id]) : id);
  const machineName = (id) => (DATA.machines[id] ? nameOf(DATA.machines[id]) : id);

  const state = {
    season: 'spring',
    weather: 'sun',
    profession: 'none',
    botanist: false,
    hay: 50,
    hearts: 5,
    mode: 'best',
    building: 'deluxe-barn',
    animal: null,
  };

  function qualityProbs(friendship) {
    const score = friendship / 1000 - (1 - 255 / 225);
    let pI = 0;
    if (score > 0.95) pI = Math.min(1, score / 2);
    const pG = (1 - pI) * Math.min(1, score / 2);
    const pS = (1 - pI - pG) * Math.min(1, score);
    const pN = Math.max(0, 1 - pI - pG - pS);
    return { pN, pS, pG, pI };
  }

  function qualityMult(friendship) {
    const q = qualityProbs(friendship);
    return q.pN + q.pS * 1.25 + q.pG * 1.5 + q.pI * 2;
  }

  function largeChance(friendship) {
    if (friendship < 200) return 0;
    return clamp((friendship + 255 * 1.5) / 1200, 0, 1);
  }

  function deluxeChance(a, friendship) {
    const div = a.deluxeMode === 'duck' ? 4750 : 5000;
    return clamp((friendship + 255 * 1.5) / div, 0, 1);
  }

  function truffleCount(friendship) {
    const p = clamp(friendship / 1500, 0, 0.99);
    return 1 / (1 - p);
  }

  function effectiveHay() {
    if ((state.season === 'winter' || state.weather === 'rain') && state.hay === 0) return 50;
    return state.hay;
  }

  function pigAvailable() {
    return state.season !== 'winter' && state.weather !== 'rain';
  }

  function valueOfProduct(id) {
    const p = DATA.products[id];
    if (!p) return 0;
    let value = p.price;
    if (p.q) value *= qualityMult(state.hearts * 200);
    if (id === 'truffle' && state.botanist) value *= 2;
    if (state.profession === 'rancher' && id !== 'truffle') value *= 1.2;
    return value;
  }

  function valueProcessed(id) {
    const p = DATA.products[id];
    if (!p || !p.machine) return 0;
    const out = DATA.products[p.out];
    let value = out.price * (p.qty || 1);
    if (p.oq === 'gold') value *= 1.5;
    else if (p.oq === 'same') value *= qualityMult(state.hearts * 200);
    if (p.doubleCloth) {
      const q = qualityProbs(state.hearts * 200);
      value *= 1 + q.pI + q.pG * 0.5 + q.pS * 0.1;
    }
    if (state.profession === 'artisan') value *= 1.4;
    return value;
  }

  function rawCycle(a) {
    const friendship = state.hearts * 200;
    if (a.pig) {
      if (!pigAvailable()) return 0;
      let count = truffleCount(friendship);
      if (state.botanist) count *= 1.2;
      return count * (state.botanist ? 1250 : 625);
    }
    const normal = valueOfProduct(a.product);
    if (a.large) {
      const p = largeChance(friendship);
      return p * valueOfProduct(a.large) + (1 - p) * normal;
    }
    if (a.deluxe) {
      const p = deluxeChance(a, friendship);
      let deluxe = DATA.products[a.deluxe] ? DATA.products[a.deluxe].price : 0;
      if (state.profession === 'rancher') deluxe *= 1.2;
      return p * deluxe + (1 - p) * normal;
    }
    return normal;
  }

  function procCycle(a) {
    const product = DATA.products[a.product];
    if (!product || !product.machine) return 0;
    if (a.pig) {
      if (!pigAvailable()) return 0;
      let count = truffleCount(state.hearts * 200);
      if (state.botanist) count *= 1.2;
      return count * valueProcessed('truffle');
    }
    if (a.large) {
      const p = largeChance(state.hearts * 200);
      return p * valueProcessed(a.large) + (1 - p) * valueProcessed(a.product);
    }
    if (a.deluxe) {
      const p = deluxeChance(a, state.hearts * 200);
      let deluxe = DATA.products[a.deluxe] ? DATA.products[a.deluxe].price : 0;
      if (state.profession === 'rancher') deluxe *= 1.2;
      return p * deluxe + (1 - p) * valueProcessed(a.product);
    }
    return valueProcessed(a.product);
  }

  function machineCount(a, capacity) {
    const product = DATA.products[a.product];
    if (!product || !product.machine) return 0;
    let daily = capacity;
    if (a.pig) {
      if (!pigAvailable()) return 0;
      daily = truffleCount(state.hearts * 200) * capacity;
      if (state.botanist) daily *= 1.2;
    } else {
      daily = capacity / a.interval;
      if (a.deluxe) daily *= 1 - deluxeChance(a, state.hearts * 200);
    }
    const perMachine = Math.floor(1440 / DATA.machines[product.machine].min);
    return perMachine > 0 ? Math.ceil(daily / perMachine) : 0;
  }

  function statsFor(a) {
    const feed = effectiveHay();
    const rawDay = rawCycle(a) / a.interval;
    const procDay = procCycle(a) / a.interval;
    const netRaw = rawDay - feed;
    const netProc = procDay - feed;
    let net;
    let kind;
    if (state.mode === 'raw') {
      net = netRaw;
      kind = 'raw';
    } else if (state.mode === 'processed') {
      net = netProc;
      kind = 'processed';
    } else {
      net = Math.max(netRaw, netProc);
      kind = netProc > netRaw ? 'processed' : 'raw';
    }
    const payback = net > 0 ? a.price / net + a.mature : Infinity;
    return { a, rawDay, procDay, netRaw, netProc, feed, net, kind, payback };
  }

  function buildingStats(b) {
    const candidates = DATA.animals
      .filter((a) => a.type === b.type && !a.special)
      .map(statsFor)
      .sort((x, y) => y.net - x.net);
    const best = candidates[0];
    if (!best) return null;
    const animalCost = best.a.price * b.cap;
    const total = b.cost + animalCost;
    const net = best.net * b.cap;
    const feed = best.feed * b.cap;
    const payback = net > 0 ? total / net + best.a.mature : Infinity;
    const machines = best.kind === 'processed' ? machineCount(best.a, b.cap) : 0;
    return {
      b,
      best,
      animalCost,
      total,
      net,
      feed,
      payback,
      machines,
      special: !!best.a.special,
    };
  }

  function selectedStats() {
    const stats = DATA.animals.map(statsFor).sort((a, b) => b.net - a.net);
    return stats.find((s) => s.a.id === state.animal) || stats[0];
  }

  function paybackText(days) {
    return Number.isFinite(days) ? t('animal.days', { n: Math.ceil(days) }) : '—';
  }

  function machinesText(n) {
    return n === 1 ? t('animal.machineOne') : t('animal.machineCount', { n });
  }

  function card(st) {
    const a = st.a;
    const building = DATA.buildings.find((b) => b.id === a.type) || { n: {} };
    const product = productName(a.product);
    const badge = a.special ? `<span class="animal-badge">${t('animal.special')}</span>` : '';
    const unavailable = a.pig && !pigAvailable() ? `<span class="animal-badge">${t('animal.noTruffles')}</span>` : '';
    return `<button type="button" class="animal-card${state.animal === a.id ? ' is-selected' : ''}" data-animal="${a.id}">
      <span class="animal-card-top">
        <img src="../assets/animals/animal-${a.id}.png" alt="">
        <span class="animal-card-name"><b>${nameOf(a)}${badge}${unavailable}</b><small>${nameOf(building)} · ${product}</small></span>
        <span class="animal-card-net">${money(st.net)}<small>${t('animal.netDay')}</small></span>
      </span>
      <span class="animal-card-meta"><span>${t('animal.raw')} <b>${money(st.rawDay)}</b></span><span>${t('animal.processed')} <b>${money(st.procDay)}</b></span></span>
      <span class="animal-card-foot"><span>${t('animal.paybackAnimal')} ${paybackText(st.payback)}</span><span>${t('animal.feedDay')} ${money(st.feed)}</span></span>
    </button>`;
  }

  function render() {
    const bsel = $('#building');
    if (bsel) {
      [...bsel.options].forEach((opt, i) => {
        if (DATA.buildings[i]) opt.textContent = nameOf(DATA.buildings[i]);
      });
    }
    const stats = DATA.animals.map(statsFor).sort((a, b) => b.net - a.net);
    if (!state.animal || !DATA.animals.some((a) => a.id === state.animal)) state.animal = stats[0].a.id;
    const b = DATA.buildings.find((x) => x.id === state.building) || DATA.buildings[0];
    const bs = buildingStats(b);
    const here = stats.filter((st) => st.a.type === b.type && !st.a.special);
    const best = here[0] || stats[0];
    const selected = selectedStats();

    document.querySelectorAll('[data-season]').forEach((el) => {
      const active = el.dataset.season === state.season;
      el.classList.toggle('is-active', active);
      el.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    document.querySelectorAll('[data-weather]').forEach((el) => {
      const active = el.dataset.weather === state.weather;
      el.classList.toggle('is-active', active);
      el.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    $('#bestTitle').textContent = nameOf(best.a);
    $('#bestAnimal').innerHTML = `<div class="best-animal-row"><img src="../assets/animals/animal-${best.a.id}.png" alt=""><div><strong>${nameOf(b)}</strong><small>${productName(primaryProduct(best.a))} · ${t('animal.capacity', { n: b.cap })}</small></div></div>
      <p><b>${money(best.net)}</b> ${t('animal.netDay')} · ${t('animal.paybackAnimal')} ${paybackText(best.payback)}</p>`;

    $('#animalTop').innerHTML = here.slice(0, 4).map((st, i) => `<div class="animal-top-row">
      <span class="rank-n">${i + 1}</span>
      <button type="button" data-animal="${st.a.id}">${nameOf(st.a)}<br><small>${productName(st.a.product)}</small></button>
      <b>${money(st.net)}</b>
    </div>`).join('');

    $('#animalGrid').innerHTML = stats.map(card).join('');

    const slots = Array.from({ length: b.cap }, () => `<span class="barn-slot"><img src="../assets/animals/animal-${bs.best.a.id}.png" alt=""></span>`).join('');
    $('#barnSlots').innerHTML = slots;
    $('#barnMix').innerHTML = `<b>${b.cap} × ${nameOf(bs.best.a)}</b><small>${productName(primaryProduct(bs.best.a))} · ${money(bs.net)} ${t('animal.netDay')}</small>`;
    $('#barnMetrics').innerHTML = `
      <div class="animal-metric"><span>${t('animal.buildingCost')}</span><b>${money(b.cost)}</b></div>
      <div class="animal-metric"><span>${t('animal.animalsCost')}</span><b>${money(bs.animalCost)}</b></div>
      <div class="animal-metric"><span>${t('animal.netDay')}</span><b>${money(bs.net)}</b></div>
      <div class="animal-metric"><span>${t('animal.feedDay')}</span><b>${money(bs.feed)}</b></div>
      <div class="animal-metric"><span>${t('animal.payback')}</span><b>${paybackText(bs.payback)}</b></div>
      <div class="animal-metric"><span>${t('animal.machines')}</span><b>${bs.machines || '—'}</b><small>${bs.machines ? t('animal.machineTotal') : ''}</small></div>`;

    const warnings = [];
    if (state.season === 'winter' || state.weather === 'rain') warnings.push(t('animal.pigWarning'));
    if (state.hay === 0 && (state.season === 'winter' || state.weather === 'rain')) warnings.push(t('animal.hayWinter'));
    if (bs.special) warnings.push(t('animal.specialNote'));
    $('#animalWarning').innerHTML = warnings.join('<br>');
    $('#animalWarning').hidden = !warnings.length;

    renderDetail(selected, b);
    renderPlan(selected, b);
  }

  function primaryProduct(a) {
    if (a.large && largeChance(state.hearts * 200) >= 0.99) return a.large;
    return a.product;
  }

  function animalBuilding(a, b) {
    if (b.type === a.type) return b;
    return DATA.buildings.filter((x) => x.type === a.type).sort((x, y) => y.cap - x.cap)[0] || b;
  }

  function renderDetail(st, b) {
    const a = st.a;
    const p = DATA.products[a.product];
    const machine = p && p.machine ? DATA.machines[p.machine] : null;
    const detailBuilding = animalBuilding(a, b);
    const capacity = detailBuilding.cap;
    const machines = machineCount(a, capacity);
    const out = p && p.out ? DATA.products[p.out] : null;
    const recommend = p && p.machine && st.procDay > st.rawDay ? 'process' : 'raw';
    const quality = qualityMult(state.hearts * 200);
    $('#animalDetail').innerHTML = `
      <div class="animal-detail-head">
        <img src="../assets/animals/animal-${a.id}.png" alt="">
        <div><h2>${nameOf(a)}</h2><p>${nameOf(detailBuilding)} · ${t('animal.capacity', { n: capacity })} · ${t('animal.qualityAvg', { q: num(quality) })}</p></div>
      </div>
      <div class="animal-chain">
        <div class="animal-chain-box">
          <h3>${t('animal.rawProduct')}</h3>
          <p class="animal-chain-product"><img src="../assets/animals/item-${primaryProduct(a)}.png" alt=""><span>${productName(primaryProduct(a))}</span></p>
          <b>${money(st.rawDay)}</b>
          <small>${t('animal.rawDay')} · ${t('animal.feedDay')} ${money(st.feed)}</small>
        </div>
        <div class="animal-chain-arrow" aria-hidden="true">→</div>
        <div class="animal-chain-box">
          <h3>${t('animal.processedProduct')}</h3>
          ${machine ? `<p class="animal-chain-product"><img src="../assets/animals/item-${p.out}.png" alt=""><span>${productName(p.out)}</span></p><b>${money(st.procDay)}</b><small>${t('animal.procDay')} · ${machineName(p.machine)} ${t('animal.hours', { n: num(machine.min / 60, 1) })} · ${machinesText(machines)}</small>` : `<p>${t('animal.noProcess')}</p><b>—</b><small>${t('animal.noProcessHint')}</small>`}
        </div>
      </div>
      <p class="animal-chain-note">${recommend === 'process' ? t('animal.conviene') : t('animal.vender')} ${out ? '· ' + (t('animal.outProduct', { product: nameOf(out) })) : ''}</p>
      ${a.special ? `<p class="animal-chain-note">${t('animal.specialNote')}</p>` : ''}`;
  }

  function renderPlan(st, b) {
    const a = st.a;
    const capacity = animalBuilding(a, b).cap;
    const product = DATA.products[a.product];
    let daily;
    if (a.pig) {
      daily = pigAvailable() ? truffleCount(state.hearts * 200) * capacity : 0;
      if (state.botanist) daily *= 1.2;
    } else {
      daily = capacity / a.interval;
      if (a.deluxe) daily *= 1 - deluxeChance(a, state.hearts * 200);
    }
    const hay = effectiveHay() * capacity;
    const machines = machineCount(a, capacity);
    const items = [
      t('animal.planCollect', { n: num(daily, 1), product: productName(primaryProduct(a)) }),
      t('animal.planFeed', { n: capacity, gold: money(hay) }),
    ];
    if (product.machine && st.kind === 'processed') {
      items.push(t('animal.planProcess', { n: num(daily, 1), machine: machineName(product.machine), machines: machinesText(machines) }));
    } else {
      items.push(t('animal.planSell'));
    }
    if (a.pig && !pigAvailable()) items.push(t('animal.planNoPig'));
    $('#animalPlan').innerHTML = `<h2>${t('animal.plan')}</h2><ul>${items.map((x) => `<li>${x}</li>`).join('')}</ul>`;
  }

  function applyDocMeta() {
    document.title = t('animal.docTitle');
    const desc = t('animal.docDesc');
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

  const bsel = $('#building');
  DATA.buildings.forEach((b) => {
    const opt = document.createElement('option');
    opt.value = b.id;
    opt.textContent = nameOf(b);
    bsel.appendChild(opt);
  });
  bsel.value = state.building;

  I18N.apply(document);
  applyDocMeta();
  initLangMenu();

  document.querySelectorAll('[data-season]').forEach((el) => {
    el.addEventListener('click', () => { state.season = el.dataset.season; render(); });
  });
  document.querySelectorAll('[data-weather]').forEach((el) => {
    el.addEventListener('click', () => { state.weather = el.dataset.weather; render(); });
  });
  $('#profession').addEventListener('change', (e) => { state.profession = e.target.value; render(); });
  $('#botanist').addEventListener('change', (e) => { state.botanist = e.target.checked; render(); });
  $('#hay').addEventListener('change', (e) => { state.hay = Number(e.target.value); render(); });
  $('#hearts').addEventListener('change', (e) => { state.hearts = Number(e.target.value); render(); });
  $('#mode').addEventListener('change', (e) => { state.mode = e.target.value; render(); });
  $('#building').addEventListener('change', (e) => { state.building = e.target.value; render(); });
  $('#animalGrid').addEventListener('click', (e) => {
    const card = e.target.closest('[data-animal]');
    if (!card) return;
    state.animal = card.dataset.animal;
    render();
  });
  $('#animalTop').addEventListener('click', (e) => {
    const b = e.target.closest('[data-animal]');
    if (!b) return;
    state.animal = b.dataset.animal;
    render();
  });

  render();
})();
