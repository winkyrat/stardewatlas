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
    sort: 'net',
    building: 'deluxe-barn',
    animal: null,
    barn: {},
    budget: 50000,
  };

  const budgetCache = { key: null, sol: null };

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

  function investmentPerSlot(a) {
    const costs = DATA.buildings.filter((b) => b.type === a.type).map((b) => b.cost / b.cap);
    return costs.length ? Math.min(...costs) : 0;
  }

  function roiOf(st) {
    const invested = st.a.price + investmentPerSlot(st.a);
    return invested > 0 ? (st.net / invested) * 10000 : 0;
  }

  function card(st) {
    const a = st.a;
    const building = DATA.buildings.find((b) => b.id === a.type) || { n: {} };
    const product = productName(a.product);
    const badge = a.special ? `<span class="animal-badge">${t('animal.special')}</span>` : '';
    const unavailable = a.pig && !pigAvailable() ? `<span class="animal-badge">${t('animal.noTruffles')}</span>` : '';
    const footRight = state.sort === 'roi'
      ? `${t('animal.roi')} ${t('animal.roiShort', { n: money(roiOf(st)) })}`
      : `${t('animal.feedDay')} ${money(st.feed)}`;
    return `<button type="button" class="animal-card${state.animal === a.id ? ' is-selected' : ''}" data-animal="${a.id}">
      <span class="animal-card-top">
        <img src="../assets/animals/animal-${a.id}.png" alt="">
        <span class="animal-card-name"><b>${nameOf(a)}${badge}${unavailable}</b><small>${nameOf(building)} · ${product}</small></span>
        <span class="animal-card-net">${money(st.net)}<small>${t('animal.netDay')}</small></span>
      </span>
      <span class="animal-card-meta"><span>${t('animal.raw')} <b>${money(st.rawDay)}</b></span><span>${t('animal.processed')} <b>${money(st.procDay)}</b></span></span>
      <span class="animal-card-foot"><span>${t('animal.paybackAnimal')} ${paybackText(st.payback)}</span><span>${footRight}</span></span>
    </button>`;
  }

  function syncProfIcon() {
    const el = $('#profIcon');
    if (!el) return;
    const v = state.profession;
    el.hidden = v === 'none';
    if (v !== 'none') el.src = `../assets/professions/${v}.png`;
  }

  function render() {
    syncProfIcon();
    const bsel = $('#building');
    if (bsel) {
      [...bsel.options].forEach((opt, i) => {
        if (DATA.buildings[i]) opt.textContent = nameOf(DATA.buildings[i]);
      });
    }
    updateBarnPicker();
    const stats = DATA.animals.map(statsFor).sort((a, b) => b.net - a.net);
    const ranked = state.sort === 'roi' ? [...stats].sort((a, b) => roiOf(b) - roiOf(a)) : stats;
    const hint = $('#rankingHint');
    if (hint) hint.textContent = state.sort === 'roi' ? t('animal.roiHint') : t('animal.rankingHint');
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

    $('#animalGrid').innerHTML = ranked.map(card).join('');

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

    const planBtn = $('#barnPlan');
    if (planBtn) planBtn.textContent = t('barn.fillWith', { n: b.cap, animal: nameOf(bs.best.a) });

    renderDetail(selected, b);
    renderPlan(selected, b);
    renderBarn();
    renderBudget();
    syncParams();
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

  function barnEntries() {
    return DATA.animals
      .filter((a) => (state.barn[a.id] || 0) > 0)
      .map((a) => ({ a, qty: state.barn[a.id], st: statsFor(a) }));
  }

  function renderBarn() {
    const box = $('#barnResults');
    if (!box) return;
    const entries = barnEntries();
    if (!entries.length) {
      box.innerHTML = `<div class="empty-note"><span class="empty-doodle">+</span><p>${t('barn.empty')}</p></div>`;
      return;
    }
    const count = entries.reduce((s, e) => s + e.qty, 0);
    const grossRaw = entries.reduce((s, e) => s + e.st.rawDay * e.qty, 0);
    const grossProc = entries.reduce((s, e) => s + e.st.procDay * e.qty, 0);
    const feed = entries.reduce((s, e) => s + e.st.feed * e.qty, 0);
    const net = entries.reduce((s, e) => s + e.st.net * e.qty, 0);
    const invested = entries.reduce((s, e) => s + e.a.price * e.qty, 0);
    const mature = entries.reduce((s, e) => s + e.a.mature * e.qty, 0) / count;
    const payback = net > 0 ? invested / net + mature : Infinity;
    const machines = new Map();
    entries.forEach((e) => {
      if (e.st.kind !== 'processed') return;
      const product = DATA.products[e.a.product];
      if (!product || !product.machine) return;
      const n = machineCount(e.a, e.qty);
      if (n > 0) machines.set(product.machine, (machines.get(product.machine) || 0) + n);
    });
    const machineHtml = machines.size
      ? [...machines].map(([m, n]) => `${machineName(m)} ×${n}`).join(' · ')
      : '—';
    const warning = entries.some((e) => e.a.pig) && !pigAvailable() ? t('animal.pigWarning') : '';
    const rows = entries.map(({ a, qty, st }) => `
      <div class="barn-row">
        <img src="../assets/animals/animal-${a.id}.png" alt="">
        <div class="barn-row-name">
          <b>${nameOf(a)}</b>
          <small>${productName(primaryProduct(a))} · ${money(st.net)} ${t('animal.netDay')}</small>
        </div>
        <input class="barn-qty" type="number" min="0" max="999" step="1" value="${qty}" inputmode="numeric" data-barn-qty="${a.id}" aria-label="${t('barn.qty')}: ${nameOf(a)}">
        <b class="barn-row-total">${money(st.net * qty)}</b>
        <button type="button" class="barn-remove" data-barn-remove="${a.id}" aria-label="${t('barn.remove', { animal: nameOf(a) })}" title="${t('barn.remove', { animal: nameOf(a) })}">×</button>
      </div>`).join('');
    box.innerHTML = `
      <div class="barn-metrics">
        <div class="animal-metric"><span>${t('barn.animals')}</span><b>${count}</b></div>
        <div class="animal-metric"><span>${t('animal.netDay')}</span><b>${money(net)}</b></div>
        <div class="animal-metric"><span>${t('animal.feedDay')}</span><b>${money(feed)}</b></div>
        <div class="animal-metric"><span>${t('barn.invested')}</span><b>${money(invested)}</b></div>
        <div class="animal-metric"><span>${t('animal.paybackAnimal')}</span><b>${paybackText(payback)}</b></div>
        <div class="animal-metric"><span>${t('animal.machines')}</span><b class="barn-machines">${machineHtml}</b></div>
      </div>
      <p class="barn-split">${t('barn.split', { raw: money(grossRaw), proc: money(grossProc) })}</p>
      ${warning ? `<p class="animal-warning">${warning}</p>` : ''}
      <div class="barn-list">${rows}</div>`;
  }

  function budgetMinPackage() {
    let best = null;
    DATA.buildings.forEach((b) => {
      DATA.animals.forEach((a) => {
        if (a.type !== b.type || a.special) return;
        const cost = b.cost + a.price;
        if (!best || cost < best.cost) best = { b, a, cost };
      });
    });
    return best;
  }

  function solveBudget(budget) {
    const unit = 50;
    const B = Math.max(0, Math.floor(budget / unit));
    const items = [];
    const values = new Map();
    DATA.animals.forEach((a) => values.set(a.id, statsFor(a)));
    DATA.buildings.forEach((b) => {
      DATA.animals.forEach((a) => {
        if (a.type !== b.type || a.special) return;
        const st = values.get(a.id);
        if (!(st.net > 0)) return;
        for (let n = 1; n <= b.cap; n++) {
          const cost = b.cost + n * a.price;
          const units = Math.ceil(cost / unit);
          if (units > B) continue;
          items.push({ b: b.id, a: a.id, n, cost, units, value: n * st.net });
        }
      });
    });
    if (!B || !items.length) return { empty: true, picks: [] };
    const dp = new Float64Array(B + 1);
    const pick = new Int32Array(B + 1).fill(-1);
    for (let cap = 1; cap <= B; cap++) {
      let best = dp[cap - 1];
      let bestI = -1;
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        if (it.units > cap) continue;
        const v = dp[cap - it.units] + it.value;
        if (v > best + 1e-9) {
          best = v;
          bestI = i;
        }
      }
      dp[cap] = best;
      pick[cap] = bestI;
    }
    const picks = [];
    let cap = B;
    while (cap > 0) {
      const i = pick[cap];
      if (i < 0) {
        cap -= 1;
        continue;
      }
      picks.push(items[i]);
      cap -= items[i].units;
    }
    return { empty: !picks.length, picks };
  }

  function renderBudget() {
    const box = $('#budgetResults');
    if (!box) return;
    const budget = Math.max(0, Math.min(2000000, Math.floor(Number(state.budget) || 0)));
    const key = [state.season, state.weather, state.profession, state.botanist ? 1 : 0, state.hay, state.hearts, state.mode, budget].join('|');
    if (budgetCache.key !== key) {
      budgetCache.key = key;
      budgetCache.sol = solveBudget(budget);
    }
    const sol = budgetCache.sol;
    if (!sol || sol.empty) {
      const min = budgetMinPackage();
      const minText = min ? `${money(min.cost)} (${nameOf(min.b)} + ${nameOf(min.a)})` : '—';
      box.innerHTML = `<div class="empty-note"><span class="empty-doodle">+</span><p>${t('budget.min', { gold: money(budget), min: minText })}</p></div>`;
      return;
    }
    const buildings = new Map();
    const animals = new Map();
    let spent = 0;
    let net = 0;
    let count = 0;
    sol.picks.forEach((p) => {
      buildings.set(p.b, (buildings.get(p.b) || 0) + 1);
      animals.set(p.a, (animals.get(p.a) || 0) + p.n);
      spent += p.cost;
      net += p.value;
      count += p.n;
    });
    const bCount = [...buildings.values()].reduce((s, n) => s + n, 0);
    const machines = new Map();
    let matureSum = 0;
    animals.forEach((n, id) => {
      const a = DATA.animals.find((x) => x.id === id);
      const st = statsFor(a);
      matureSum += a.mature * n;
      if (st.kind !== 'processed') return;
      const product = DATA.products[a.product];
      if (!product || !product.machine) return;
      const m = machineCount(a, n);
      if (m > 0) machines.set(product.machine, (machines.get(product.machine) || 0) + m);
    });
    const left = Math.max(0, budget - spent);
    const payback = net > 0 ? spent / net + matureSum / count : Infinity;
    const bHtml = [...buildings.entries()].map(([id, n]) => {
      const b = DATA.buildings.find((x) => x.id === id);
      return `${n} × ${nameOf(b)}`;
    }).join(' · ');
    const aHtml = [...animals.entries()].map(([id, n]) => {
      const a = DATA.animals.find((x) => x.id === id);
      return `${n} × ${nameOf(a)}`;
    }).join(' · ');
    const mHtml = machines.size
      ? [...machines].map(([m, n]) => `${machineName(m)} ×${n}`).join(' · ')
      : '—';
    box.innerHTML = `
      <div class="budget-hero">
        <span class="podium-kicker">${t('budget.best')}</span>
        <h3>${money(net)} <small>${t('animal.netDay')}</small></h3>
        <p>${t('budget.line', { animals: count, buildings: bCount })}</p>
      </div>
      <div class="barn-metrics">
        <div class="animal-metric"><span>${t('barn.animals')}</span><b>${count}</b></div>
        <div class="animal-metric"><span>${t('animal.netDay')}</span><b>${money(net)}</b></div>
        <div class="animal-metric"><span>${t('budget.spent')}</span><b>${money(spent)}</b></div>
        <div class="animal-metric"><span>${t('budget.left')}</span><b>${money(left)}</b></div>
        <div class="animal-metric"><span>${t('animal.payback')}</span><b>${paybackText(payback)}</b></div>
        <div class="animal-metric"><span>${t('animal.machines')}</span><b class="barn-machines">${mHtml}</b></div>
      </div>
      <div class="budget-plan">
        <div class="budget-group"><h3>${t('budget.buildings')}</h3><p>${bHtml}</p></div>
        <div class="budget-group"><h3>${t('barn.animals')}</h3><p>${aHtml}</p></div>
      </div>`;
  }

  function setBudget(v) {
    const n = Number(v);
    state.budget = Math.max(1000, Math.min(2000000, Number.isFinite(n) ? Math.floor(n) : 50000));
    const el = $('#budgetGold');
    if (el) el.value = String(state.budget);
  }

  function barnPickId() {
    const input = $('#barnAnimal');
    return input && DATA.animals.some((a) => a.id === input.value) ? input.value : DATA.animals[0].id;
  }

  function updateBarnPicker() {
    const id = barnPickId();
    const a = DATA.animals.find((x) => x.id === id) || DATA.animals[0];
    const icon = $('#barnAnimalIcon');
    if (icon) icon.src = `../assets/animals/animal-${a.id}.png`;
    const name = $('#barnAnimalName');
    if (name) name.textContent = nameOf(a);
    const list = $('#barnAnimalList');
    if (!list) return;
    list.innerHTML = DATA.animals.map((x) => `<li role="option" data-animal-id="${x.id}" aria-selected="${x.id === a.id}" tabindex="-1"><img src="../assets/animals/animal-${x.id}.png" alt=""><span>${nameOf(x)}</span></li>`).join('');
  }

  function closeBarnPicker(focus) {
    const btn = $('#barnAnimalBtn');
    const list = $('#barnAnimalList');
    if (!btn || !list || list.hidden) return;
    list.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    if (focus) btn.focus({ preventScroll: true });
  }

  function openBarnPicker() {
    const btn = $('#barnAnimalBtn');
    const list = $('#barnAnimalList');
    if (!btn || !list) return;
    list.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    const opts = [...list.querySelectorAll('[data-animal-id]')];
    if (!opts.length) return;
    const sel = opts.find((o) => o.getAttribute('aria-selected') === 'true') || opts[0];
    sel.focus({ preventScroll: true });
  }

  function pickBarnAnimal(id) {
    if (!DATA.animals.some((a) => a.id === id)) return;
    const input = $('#barnAnimal');
    if (input) input.value = id;
    updateBarnPicker();
    closeBarnPicker(true);
  }

  function initBarnPicker() {
    const btn = $('#barnAnimalBtn');
    const list = $('#barnAnimalList');
    if (!btn || !list) return;
    btn.addEventListener('click', () => (list.hidden ? openBarnPicker() : closeBarnPicker()));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        openBarnPicker();
      }
    });
    list.addEventListener('click', (e) => {
      const opt = e.target.closest('[data-animal-id]');
      if (opt) pickBarnAnimal(opt.dataset.animalId);
    });
    list.addEventListener('keydown', (e) => {
      const opts = [...list.querySelectorAll('[data-animal-id]')];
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
        if (opts[i]) pickBarnAnimal(opts[i].dataset.animalId);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closeBarnPicker(true);
      }
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('#barnPicker')) closeBarnPicker();
    });
  }

  function syncParams() {
    try {
      const url = new URL(location.href);
      const p = url.searchParams;
      const put = (k, v, def) => {
        if (v === undefined || v === null || String(v) === String(def)) p.delete(k);
        else p.set(k, v);
      };
      put('season', state.season, 'spring');
      put('weather', state.weather, 'sun');
      put('prof', state.profession, 'none');
      put('bot', state.botanist ? '1' : '0', '0');
      put('hay', state.hay, 50);
      put('hearts', state.hearts, 5);
      put('mode', state.mode, 'best');
      put('sort', state.sort, 'net');
      put('building', state.building, 'deluxe-barn');
      put('budget', Math.max(1000, state.budget), 50000);
      put('animal', state.animal || '', '');
      const barn = Object.keys(state.barn)
        .filter((k) => state.barn[k] > 0)
        .map((k) => `${k}:${state.barn[k]}`)
        .join(',');
      put('barn', barn, '');
      document.querySelectorAll('.footer-langs a').forEach((link) => {
        const lang = link.getAttribute('hreflang');
        if (!lang) return;
        const params = new URLSearchParams(p.toString());
        params.set('lang', lang);
        link.href = `${url.pathname}?${params.toString()}`;
      });
      history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
    } catch (e) { /* file:// */ }
  }

  function applyParams() {
    const pick = (key, allowed, def) => {
      const v = q.get(key);
      return allowed.includes(v) ? v : def;
    };
    state.season = pick('season', ['spring', 'summer', 'fall', 'winter'], 'spring');
    state.weather = pick('weather', ['sun', 'rain'], 'sun');
    state.profession = pick('prof', ['none', 'rancher', 'artisan'], 'none');
    state.mode = pick('mode', ['best', 'raw', 'processed'], 'best');
    state.sort = pick('sort', ['net', 'roi'], 'net');
    const budget = parseInt(q.get('budget'), 10);
    if (Number.isFinite(budget)) state.budget = Math.max(1000, Math.min(2000000, budget));
    state.hay = Number(pick('hay', ['0', '25', '50'], '50'));
    state.hearts = Number(pick('hearts', ['0', '1', '2', '3', '4', '5'], '5'));
    state.botanist = q.get('bot') === '1';
    const b = q.get('building');
    if (b && DATA.buildings.some((x) => x.id === b)) state.building = b;
    const a = q.get('animal');
    if (a && DATA.animals.some((x) => x.id === a)) state.animal = a;
    const barn = q.get('barn');
    if (barn) {
      barn.split(',').forEach((part) => {
        const [id, n] = part.split(':');
        if (!DATA.animals.some((x) => x.id === id)) return;
        const qty = Math.max(0, Math.min(999, parseInt(n, 10) || 0));
        if (qty > 0) state.barn[id] = qty;
      });
    }
  }

  function applyControls() {
    const set = (id, v) => { const el = $(`#${id}`); if (el) el.value = v; };
    set('profession', state.profession);
    set('hay', String(state.hay));
    set('hearts', String(state.hearts));
    set('mode', state.mode);
    set('sort', state.sort);
    set('building', state.building);
    set('budgetGold', String(state.budget));
    const bot = $('#botanist');
    if (bot) bot.checked = state.botanist;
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
  applyParams();

  const bsel = $('#building');
  DATA.buildings.forEach((b) => {
    const opt = document.createElement('option');
    opt.value = b.id;
    opt.textContent = nameOf(b);
    bsel.appendChild(opt);
  });
  applyControls();

  I18N.apply(document);
  applyDocMeta();
  initLangMenu();
  initBarnPicker();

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
  $('#sort').addEventListener('change', (e) => { state.sort = e.target.value; render(); });
  $('#building').addEventListener('change', (e) => { state.building = e.target.value; render(); });
  $('#resetAll').addEventListener('click', () => {
    state.season = 'spring';
    state.weather = 'sun';
    state.profession = 'none';
    state.botanist = false;
    state.hay = 50;
    state.hearts = 5;
    state.mode = 'best';
    state.sort = 'net';
    state.building = 'deluxe-barn';
    state.animal = null;
    state.barn = {};
    state.budget = 50000;
    applyControls();
    render();
  });
  $('#barnForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = $('#barnAnimal').value;
    const qty = Math.max(1, Math.min(999, Math.floor(Number($('#barnQty').value) || 1)));
    if (!id) return;
    state.barn[id] = Math.min(999, (state.barn[id] || 0) + qty);
    render();
  });
  $('#barnPlan').addEventListener('click', () => {
    const b = DATA.buildings.find((x) => x.id === state.building) || DATA.buildings[0];
    const bs = buildingStats(b);
    if (!bs) return;
    state.barn = { [bs.best.a.id]: b.cap };
    render();
  });
  $('#barnClear').addEventListener('click', () => {
    state.barn = {};
    render();
  });
  let budgetTimer = 0;
  $('#budgetGold').addEventListener('input', (e) => {
    state.budget = Math.max(0, Math.min(2000000, Math.floor(Number(e.target.value) || 0)));
    clearTimeout(budgetTimer);
    budgetTimer = setTimeout(() => {
      renderBudget();
      syncParams();
    }, 160);
  });
  $('#budgetGold').addEventListener('change', (e) => {
    setBudget(e.target.value);
    renderBudget();
    syncParams();
  });
  document.querySelectorAll('[data-budget]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setBudget(btn.dataset.budget);
      renderBudget();
      syncParams();
    });
  });
  $('#barnResults').addEventListener('change', (e) => {
    const input = e.target.closest('[data-barn-qty]');
    if (!input) return;
    const id = input.dataset.barnQty;
    const qty = Math.max(0, Math.min(999, Math.floor(Number(input.value) || 0)));
    if (qty > 0) state.barn[id] = qty;
    else delete state.barn[id];
    render();
  });
  $('#barnResults').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-barn-remove]');
    if (!btn) return;
    delete state.barn[btn.dataset.barnRemove];
    render();
  });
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
