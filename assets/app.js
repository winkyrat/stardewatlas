/* Interfaz: estado, dibujos y textos. */
(() => {
  const $ = (sel) => document.querySelector(sel);
  const T = (key, vars) => I18N.t(key, vars);
  const track = (name, params) => {
    try { if (typeof window.sdvTrack === 'function') window.sdvTrack(name, params || {}); } catch (e) { /* sin analítica */ }
  };
  const nf = (d) => I18N.numberFormat(d);
  const fmt = (n, d = 0) => {
    if (n === null || n === undefined || Number.isNaN(n)) return '—';
    const v = Math.abs(n) < 1e-9 ? 0 : n;
    return nf(d).format(v);
  };
  const fmtG = (n, d = 0) => `${fmt(n, d)}g`;
  const fmtXp = (n, d = 0) => `${fmt(n, d)} XP`;
  const short = (s, n = 17) => (s.length > n ? s.slice(0, n - 1) + '…' : s);
  const cropName = (c) => I18N.cropName(c);
  const dateLabel = (g) => {
    const s = Calc.seasonOf(g);
    return s ? `${I18N.seasonName(s)} ${Calc.dayOf(g)}` : '—';
  };
  const seasonLabel = (s) => I18N.seasonName(s);
  const processName = (mode = state.process) => I18N.processName(mode);
  const processShort = (mode = state.process) => I18N.processShort(mode);
  const productName = (es) => I18N.productName(es);
  const formulaText = (es) => I18N.formula(es);
  const fertNow = () => Calc.FERT[state.fertilizer] || Calc.FERT.none;
  const fertLabel = (key = state.fertilizer) => I18N.fertName(key);
  const fertShortLabel = (key = state.fertilizer) => I18N.fertShort(key);
  const pct = (v) => `${Math.round((Number(v) || 0) * 100)}%`;
  const TABS = ['verdict', 'charts', 'optimizer', 'planting', 'xp', 'ledger', 'notes'];
  const CUSTOM_SELECTS = new Map();

  const state = {
    season: 'spring',
    day: 1,
    tab: 'verdict',
    year: 2,
    continueNext: true,
    replant: true,
    includeLimited: false,
    process: 'none',
    fertilizer: 'none',
    tiller: false,
    artisan: false,
    farmLevel: 0,
    targetLevel: 10,
    planting: [],
    plantDay: 1,
    plantSeq: 0,
    plantMode: 'best',
    metric: 'seasonGold',
    selected: null,
    land: 60,
    budget: 5000,
    currentXp: 0,
    sort: 'goldTile',
    sortDir: 'desc',
    search: '',
  };

  /* Enlaces de prueba/compartir:
     ?season=fall&day=1&process=keg&fert=deluxe&farmLevel=10&target=4&crop=pumpkin&xp=2150&land=60&tab=xp */
  const q = new URLSearchParams(location.search);
  const savedLang = (() => { try { return localStorage.getItem('sdv-lang'); } catch (e) { return null; } })();
  const browserLang = (() => {
    const list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || 'en'];
    for (const code of list) {
      const base = String(code).toLowerCase().split('-')[0];
      if (I18N.LANGS.includes(base)) return base;
    }
    return 'en';
  })();
  I18N.setLang(q.get('lang') || savedLang || browserLang);
  if (q.get('process') && Calc.PROCESS[q.get('process')]) state.process = q.get('process');
  if (q.get('fert') && Calc.FERT[q.get('fert')]) state.fertilizer = q.get('fert');
  if (q.get('season') && SEASONS[q.get('season')]) state.season = q.get('season');
  if (q.has('day') && Number.isFinite(Number(q.get('day')))) state.day = Math.max(1, Math.min(28, Number(q.get('day'))));
  if (q.get('crop')) state.selected = q.get('crop');
  if (q.has('xp') && Number.isFinite(Number(q.get('xp')))) state.currentXp = Math.max(0, Math.min(15000, Number(q.get('xp'))));
  if (q.has('land') && Number.isFinite(Number(q.get('land')))) state.land = Math.max(1, Math.min(500, Number(q.get('land'))));
  if (q.has('farmLevel') && Number.isFinite(Number(q.get('farmLevel')))) state.farmLevel = Math.max(0, Math.min(10, Number(q.get('farmLevel'))));
  if (q.has('xp') && Number.isFinite(Number(q.get('xp')))) state.farmLevel = Calc.farmingLevel(state.currentXp);
  else if (q.has('farmLevel')) state.currentXp = state.farmLevel > 0 ? Calc.FARMING_XP[state.farmLevel - 1] : 0;
  if (q.get('tiller') === '1') state.tiller = true;
  if (q.get('artisan') === '1') { state.artisan = true; state.tiller = true; }
  if (q.has('target') && Number.isFinite(Number(q.get('target')))) state.targetLevel = Math.max(1, Math.min(10, Number(q.get('target'))));  if (q.get('plant')) {
    q.get('plant').split(',').forEach((part) => {
      const [id, n, pd] = part.split(':');
      const crop = CROPS.find((c) => c.id === id);
      const qty = Math.floor(Number(n) || 0);
      const day = Math.max(1, Math.min(28, Math.floor(Number(pd) || state.day)));
      if (crop && qty > 0) {
        const existing = state.planting.find((p) => p.id === id && p.day === day);
        if (existing) existing.qty = Math.min(99999, existing.qty + qty);
        else state.planting.push({ uid: `p${++state.plantSeq}`, id, qty: Math.min(99999, qty), day });
      }
    });
  }
  if (['best', 'none', 'keg', 'jar'].includes(q.get('plantMode'))) state.plantMode = q.get('plantMode');

  const hashTab = (location.hash || '').replace(/^#/, '');
  const askedTab = q.get('tab');
  if (TABS.includes(askedTab)) state.tab = askedTab;
  else if (TABS.includes(hashTab)) state.tab = hashTab;
  else if (state.planting.length) state.tab = 'planting';
  state.tabExplicit = TABS.includes(askedTab) || TABS.includes(hashTab) || state.planting.length > 0;

  const METRICS = {
    seasonGold: { label: () => T('metric.seasonGold'), unit: 'g' },
    cycleGold: { label: () => T('metric.cycleGold'), unit: 'g' },
    seasonXp: { label: () => T('metric.seasonXp'), unit: 'XP' },
    cycleXp: { label: () => T('metric.cycleXp'), unit: 'XP' },
  };

  function simOpts() {
    return {
      year: state.year,
      includeLimited: state.includeLimited,
      continueNext: state.continueNext,
      replant: state.replant,
      process: state.process,
      fertilizer: state.fertilizer,
      farmLevel: state.farmLevel,
      tiller: state.tiller,
      artisan: state.artisan,
    };
  }

  function buildRows() {
    const opts = simOpts();
    return CROPS.filter((c) => c.seasons.includes(state.season)).map((crop) => {
      const plan = Calc.simulate(crop, state.season, state.day, opts);
      return {
        crop,
        plan,
        cycle: plan.cycle,
        plantable: Calc.isPlantable(crop, state.season, state.day, opts),
        eligible: Calc.isEligible(crop, state.season, state.day, opts),
        dayLocked: !!(crop.seed.dayFrom && state.day < crop.seed.dayFrom),
        yearLocked: crop.seed.year === 2 && state.year === 1,
        greenhouse: crop.place === 'greenhouse',
        limited: !crop.seed.buyable || crop.seed.limited,
        special: !!crop.special,
      };
    });
  }

  function metricValue(r, metric = state.metric) {
    if (metric === 'seasonGold') return r.plan.harvests ? r.plan.profit : null;
    if (metric === 'cycleGold') return r.cycle ? r.cycle.goldPerDay : null;
    if (metric === 'seasonXp') return r.plan.harvests ? r.plan.xpTotal : null;
    if (metric === 'cycleXp') return r.cycle ? r.cycle.xpPerDay : null;
    return null;
  }

  function renderAll() {
    const rows = buildRows();
    const eligible = rows.filter((r) => r.eligible && r.plan.harvests > 0);
    const plantable = rows.filter((r) => r.plantable && r.plan.harvests > 0);
    const fallback = eligible.length === 0 && plantable.length > 0;
    const pool = eligible.length ? eligible : plantable;

    const selectedRow = rows.find((r) => r.crop.id === state.selected);
    if (!selectedRow) {
      const top = [...pool].sort((a, b) => b.plan.profit - a.plan.profit)[0];
      state.selected = top?.crop.id || rows[0]?.crop.id || null;
    }

    renderVerdict(pool, fallback);
    renderBars(pool, fallback);
    renderScatter(pool, fallback);
    renderCalendar(rows);
    renderPlanting(rows);
    renderXP(rows);
    renderLP(eligible, fallback);
    renderTable(rows);
    renderNotes();
    updateHeader();
  }

  /* ---------- veredicto ---------- */
  function renderVerdict(pool, fallback) {
    const el = $('#verdictGrid');
    if (!pool.length) {
      el.innerHTML = `
        <div class="empty-note span-2">
          <span class="empty-doodle">✿</span>
          <p><b>${T('verdict.emptyTitle')}</b> ${T('verdict.emptyBody', { day: state.day, season: seasonLabel(state.season).toLowerCase() })}</p>
          <p class="small">${T('verdict.emptySmall')}</p>
        </div>`;
      return;
    }
    const gold = [...pool].sort((a, b) => b.plan.profit - a.plan.profit || b.plan.xpTotal - a.plan.xpTotal);
    const xp = [...pool].sort((a, b) => b.plan.xpTotal - a.plan.xpTotal || b.plan.profit - a.plan.profit);
    el.innerHTML = podium(gold, 'gold', fallback) + podium(xp, 'xp', fallback);
  }

  function podium(list, kind, fallback) {
    if (!list.length) return '';
    const top = list[0];
    const c = top.crop;
    const name = cropName(c);
    const main = kind === 'gold' ? top.plan.profit : top.plan.xpTotal;
    const unit = kind === 'gold' ? 'g' : 'XP';
    const mainLabel = kind === 'gold'
      ? `${T('podium.goldLabel')}${top.plan.process ? ` · ${productName(top.plan.process.product).toLowerCase()}` : ''}`
      : T('podium.xpLabel');
    const subs = kind === 'gold'
      ? [
        [T('podium.goldPerDay'), top.cycle ? fmt(top.cycle.goldPerDay, 2) : '—'],
        [T('table.xpTile'), fmt(top.plan.xpTotal)],
        [T('podium.harvests'), fmt(top.plan.harvests)],
        [T('podium.plantings'), fmt(top.plan.plantings)],
      ]
      : [
        [T('podium.xpPerDay'), top.cycle ? fmt(top.cycle.xpPerDay, 2) : '—'],
        [T('podium.goldTile'), fmtG(top.plan.profit)],
        [T('podium.harvests'), fmt(top.plan.harvests)],
        [T('podium.plantings'), fmt(top.plan.plantings)],
      ];
    const notes = [];
    if (top.plan.harvestDays.length) notes.push(T('note.firstHarvest', { date: dateLabel(top.plan.harvestDays[0]) }));
    if (top.plan.endSeason && top.plan.endSeason !== state.season) notes.push(T('note.continues', { season: seasonLabel(top.plan.endSeason) }));
    if (top.plan.plantings > 1) notes.push(T(top.plan.plantings - 1 === 1 ? 'note.replantOne' : 'note.replantMany', { n: top.plan.plantings - 1 }));
    if (top.plan.process) notes.push(T('note.process', { product: productName(top.plan.process.product), price: fmtG(top.plan.process.price), formula: formulaText(top.plan.process.formula) }));
    if (kind === 'gold' && state.fertilizer !== 'none') {
      const f = fertNow();
      if (state.process === 'none') {
        const qy = top.plan.quality;
        notes.push(T('note.fertAvg', {
          fert: fertLabel(), lvl: state.farmLevel, avg: fmt(qy.avg, 2),
          silver: pct(qy.silver), gold: pct(qy.gold),
          iridium: qy.iridium > 0 ? T('note.fertIridium', { pct: pct(qy.iridium) }) : '',
        }));
      } else {
        notes.push(T('note.fertProcess', { fert: fertLabel(), process: processName().toLowerCase() }));
      }
    }
    if (fallback) notes.push(T('note.limited'));
    if (top.plan.profit < 0 && kind === 'gold') notes.push(T('note.negative'));
    if (c.trellis) notes.push(T('note.trellis'));
    if (c.giant) notes.push(T('note.giant'));

    const alts = list.slice(1, 3).map((r, i) => `
      <li data-crop="${r.crop.id}">
        <span class="alt-rank">${i + 2}</span>
        <img loading="lazy" decoding="async" src="${r.crop.sprite}" alt="">
        <span class="alt-name">${cropName(r.crop)}</span>
        <b>${kind === 'gold' ? fmtG(r.plan.profit) : fmtXp(r.plan.xpTotal)}</b>
      </li>`).join('');

    return `
      <article class="podium ${kind}" data-crop="${c.id}">
        <div class="podium-head">
          <div>
            <span class="podium-kicker">${kind === 'gold' ? T('podium.goldKicker') : T('podium.xpKicker')}${kind === 'gold' && state.process !== 'none' ? ` <span class="process-tag">${processName()}</span>` : ''}</span>
            <h3>${name}</h3>
            <p class="podium-en">${c.en}</p>
          </div>
          <img loading="lazy" decoding="async" class="podium-sprite" src="${c.sprite}" alt="${name}">
        </div>
        <div class="podium-main"><b>${fmt(main)}</b><span>${unit}</span><small>${mainLabel}</small></div>
        <div class="podium-stats">
          ${subs.map(([l, v]) => `<div><span>${l}</span><b>${v}</b></div>`).join('')}
        </div>
        <p class="podium-note">${notes.join(' ') || T('podium.noSurprise')}</p>
        ${alts ? `<ol class="podium-alt">${alts}</ol>` : ''}
        <span class="podium-stamp">${kind === 'gold' ? T('podium.stampToday') : 'XP'}</span>
      </article>`;
  }

  /* ---------- barras ---------- */
  function renderBars(pool, fallback) {
    const el = $('#bars');
    const list = pool
      .map((r) => ({ r, v: metricValue(r) }))
      .filter((o) => o.v !== null && Number.isFinite(o.v))
      .sort((a, b) => b.v - a.v)
      .slice(0, 16);
    if (!list.length) {
      el.innerHTML = `<p class="empty-note">${T('charts.empty')}</p>`;
      return;
    }
    const W = 740, left = 205, right = 78, top = 18, rowH = 30;
    const H = top + list.length * rowH + 36;
    const innerW = W - left - right;
    let min = Math.min(0, ...list.map((o) => o.v));
    let max = Math.max(0, ...list.map((o) => o.v));
    if (Math.abs(max - min) < 1e-9) max = min + 1;
    if (max === 0) max = 1;
    const x = (v) => left + ((v - min) / (max - min)) * innerW;
    const zero = x(0);
    const unit = METRICS[state.metric].unit;
    const seenKinds = [...new Set(list.map((o) => o.r.crop.kind))];

    let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${T('aria.rank')}">`;
    for (let i = 0; i <= 4; i++) {
      const v = min + ((max - min) * i) / 4;
      const px = x(v);
      s += `<line x1="${px}" y1="${top - 4}" x2="${px}" y2="${top + list.length * rowH + 4}" stroke="#E2D7C6" stroke-dasharray="2 5" />`;
      s += `<text x="${px}" y="${H - 12}" text-anchor="middle" class="axis-num">${fmt(v, Math.abs(v) < 10 ? 1 : 0)}</text>`;
    }
    s += `<text x="${left}" y="11" class="axis-title">${unit === 'g' ? T('charts.gold') : T('charts.xp')} ${state.metric.includes('cycle') ? T('charts.perDay') : T('charts.perSeason')}</text>`;

    list.forEach((o, i) => {
      const r = o.r, c = r.crop, y = top + i * rowH;
      const x0 = Math.min(zero, x(o.v));
      const w = Math.max(1.5, Math.abs(x(o.v) - zero));
      const color = KINDS[c.kind].color;
      const selected = state.selected === c.id;
      s += `<g class="bar-row" data-crop="${c.id}" tabindex="0">`;
      s += `<rect x="2" y="${y + 2}" width="${W - 6}" height="${rowH - 4}" fill="${selected ? '#F6EBDD' : 'transparent'}" />`;
      s += `<image href="${c.sprite}" x="6" y="${y + 5}" width="20" height="20" style="image-rendering:pixelated" />`;
      s += `<text x="32" y="${y + 19}" class="bar-name">${short(cropName(c), 18)}</text>`;
      s += `<rect x="${x0}" y="${y + 7}" width="${w}" height="${rowH - 14}" fill="${color}" stroke="${selected ? '#33302B' : 'none'}" stroke-width="${selected ? 1.4 : 0}" />`;
      const anchor = o.v < 0 ? 'end' : 'start';
      const tx = o.v < 0 ? x(o.v) - 6 : x(o.v) + 6;
      s += `<text x="${tx}" y="${y + 19}" text-anchor="${anchor}" class="bar-val">${fmt(o.v, Math.abs(o.v) < 10 ? 2 : 0)}${unit === 'g' ? 'g' : ''}</text>`;
      s += `<title>${T('charts.barTitle', { crop: cropName(c), value: fmt(o.v, 2), unit, harvests: r.plan.harvests, plantings: r.plan.plantings })}</title>`;
      s += `</g>`;
    });
    s += `</svg>`;
    const legend = seenKinds.map((k) => `<span class="legend-item"><i style="background:${KINDS[k].color}"></i>${I18N.kindName(k)}</span>`).join('');
    const note = fallback
      ? `<p class="chart-note">${T('charts.fallbackNote')}</p>`
      : `<p class="chart-note">${state.process !== 'none' ? T('charts.procNote', { process: processName().toLowerCase() }) : ''}${state.replant ? T('charts.replantOn') : T('charts.replantOff')} ${state.continueNext ? T('charts.crossOn') : T('charts.crossOff')}</p>`;
    el.innerHTML = `<div class="legend">${legend}</div>${s}${note}`;
  }

  /* ---------- dispersión ---------- */
  function renderScatter(pool, fallback) {
    const el = $('#scatter');
    const list = pool.filter((r) => r.plan.harvests > 0);
    if (!list.length) {
      el.innerHTML = `<p class="empty-note">${T('charts.scatterEmpty')}</p>`;
      return;
    }
    const W = 560, H = 360, m = { l: 52, r: 18, t: 26, b: 48 };
    const iw = W - m.l - m.r, ih = H - m.t - m.b;
    const xs = list.map((r) => r.plan.xpTotal);
    const ys = list.map((r) => r.plan.profit);
    let xmin = Math.min(0, ...xs), xmax = Math.max(0, ...xs);
    let ymin = Math.min(0, ...ys), ymax = Math.max(0, ...ys);
    if (xmax - xmin < 1e-9) xmax = xmin + 1;
    if (ymax - ymin < 1e-9) ymax = ymin + 1;
    const padX = (xmax - xmin) * 0.08, padY = (ymax - ymin) * 0.1;
    xmin -= padX; xmax += padX; ymin -= padY; ymax += padY;
    const sx = (v) => m.l + ((v - xmin) / (xmax - xmin)) * iw;
    const sy = (v) => m.t + ih - ((v - ymin) / (ymax - ymin)) * ih;

    let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${T('aria.scatter')}">`;
    for (let i = 0; i <= 4; i++) {
      const xv = xmin + ((xmax - xmin) * i) / 4;
      const yv = ymin + ((ymax - ymin) * i) / 4;
      s += `<line x1="${sx(xv)}" y1="${m.t}" x2="${sx(xv)}" y2="${m.t + ih}" stroke="#E2D7C6" stroke-dasharray="2 5" />`;
      s += `<line x1="${m.l}" y1="${sy(yv)}" x2="${m.l + iw}" y2="${sy(yv)}" stroke="#E2D7C6" stroke-dasharray="2 5" />`;
      s += `<text x="${sx(xv)}" y="${H - 22}" text-anchor="middle" class="axis-num">${fmt(xv, 0)}</text>`;
      s += `<text x="${m.l - 8}" y="${sy(yv) + 4}" text-anchor="end" class="axis-num">${fmt(yv, 0)}</text>`;
    }
    if (ymin < 0 && ymax > 0) s += `<line x1="${m.l}" y1="${sy(0)}" x2="${m.l + iw}" y2="${sy(0)}" stroke="#33302B" stroke-width="1" opacity=".4" />`;
    if (xmin < 0 && xmax > 0) s += `<line x1="${sx(0)}" y1="${m.t}" x2="${sx(0)}" y2="${m.t + ih}" stroke="#33302B" stroke-width="1" opacity=".4" />`;

    s += `<text x="${m.l + iw}" y="${H - 8}" text-anchor="end" class="axis-title">${T('charts.xpAxis')}</text>`;
    s += `<text x="${m.l - 42}" y="${m.t - 10}" class="axis-title">${T('charts.goldAxis')}</text>`;

    const labelIds = new Set();
    if (state.selected) labelIds.add(state.selected);
    [...list].sort((a, b) => b.plan.profit - a.plan.profit).slice(0, 3).forEach((r) => labelIds.add(r.crop.id));
    [...list].sort((a, b) => b.plan.xpTotal - a.plan.xpTotal).slice(0, 3).forEach((r) => labelIds.add(r.crop.id));

    list.forEach((r) => {
      const c = r.crop;
      const px = sx(r.plan.xpTotal), py = sy(r.plan.profit);
      const selected = state.selected === c.id;
      s += `<g data-crop="${c.id}" class="dot-row" tabindex="0">`;
      s += `<circle cx="${px}" cy="${py}" r="${selected ? 8 : 5.5}" fill="${KINDS[c.kind].color}" stroke="${selected ? '#33302B' : '#FFFDF8'}" stroke-width="${selected ? 2 : 1.4}" />`;
      s += `<title>${T('charts.dotTitle', { crop: cropName(c), gold: fmtG(r.plan.profit), xp: fmtXp(r.plan.xpTotal) })}</title>`;
      s += `</g>`;
    });

    /* Etiquetas sin amontonarse: se prueban posiciones y se descartan las ocupadas. */
    const textW = (t) => t.length * 5.5 + 4;
    const placed = [];
    const overlaps = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
    const points = list.map((r) => ({ x: sx(r.plan.xpTotal), y: sy(r.plan.profit), id: r.crop.id }));
    const labelRows = [...list].sort((a, b) => {
      if (a.crop.id === state.selected) return -1;
      if (b.crop.id === state.selected) return 1;
      return b.plan.profit - a.plan.profit;
    }).filter((r) => labelIds.has(r.crop.id));

    labelRows.forEach((r) => {
      const px = sx(r.plan.xpTotal), py = sy(r.plan.profit);
      const text = short(cropName(r.crop), 14);
      const tw = textW(text);
      const tries = [
        ['start', px + 9, py + 4], ['end', px - 9, py + 4],
        ['start', px + 9, py - 7], ['end', px - 9, py - 7],
        ['middle', px, py - 11], ['middle', px, py + 16],
        ['start', px + 9, py + 16], ['end', px - 9, py + 16],
      ];
      let chosen = null;
      for (const [anchor, x, y] of tries) {
        const box = anchor === 'start' ? [x, y - 9, x + tw, y + 3]
          : anchor === 'end' ? [x - tw, y - 9, x, y + 3]
            : [x - tw / 2, y - 9, x + tw / 2, y + 3];
        const inBounds = box[0] >= m.l + 1 && box[2] <= m.l + iw - 1 && box[1] >= m.t + 1 && box[3] <= m.t + ih - 1;
        if (!inBounds) continue;
        if (placed.some((b) => overlaps(box, b))) continue;
        const hitsDot = points.some((p) => p.id !== r.crop.id && p.x > box[0] - 3 && p.x < box[2] + 3 && p.y > box[1] - 3 && p.y < box[3] + 3);
        if (hitsDot) continue;
        chosen = { anchor, x, y, box };
        break;
      }
      if (!chosen) return;
      placed.push(chosen.box);
      s += `<text x="${chosen.x}" y="${chosen.y}" text-anchor="${chosen.anchor}" class="dot-label">${text}</text>`;
    });

    s += `</svg>`;
    const procNote = state.process !== 'none'
      ? T('charts.procNoteShort', { process: processName().toLowerCase() })
      : '';
    el.innerHTML = `${s}<p class="chart-note">${fallback ? T('charts.limitedIncluded') : ''}${procNote}${T('charts.scatterNote')}</p>`;
  }

  /* ---------- calendario ---------- */
  function renderCalendar(rows) {
    const el = $('#calendarBlock');
    const row = rows.find((r) => r.crop.id === state.selected) || rows.find((r) => r.plan.harvests > 0);
    if (!row) {
      el.innerHTML = `<p class="empty-note">${T('cal.pick')}</p>`;
      return;
    }
    const c = row.crop, plan = row.plan;
    const name = cropName(c);
    const seasons = plan.endSeason
      ? Calc.ORDER.slice(Calc.ORDER.indexOf(state.season), Calc.ORDER.indexOf(plan.endSeason) + 1)
      : [state.season];
    const harvestSet = new Set(plan.harvestDays);
    const plantSet = new Set(plan.plantDays);

    const rowsHtml = seasons.map((s) => {
      const start = SEASONS[s].offset + 1;
      const end = SEASONS[s].offset + 28;
      let cells = '';
      for (let d = 1; d <= 28; d++) {
        const g = SEASONS[s].offset + d;
        const inRange = plan.start !== null && g >= plan.start && g <= plan.end;
        const isHarvest = harvestSet.has(g);
        const isPlant = plantSet.has(g);
        const isToday = plan.start === g;
        const cls = ['cal-cell'];
        if (!inRange) cls.push('out');
        if (isHarvest) cls.push('harvest');
        if (isToday) cls.push('today');
        cells += `<div class="${cls.join(' ')}" title="${seasonLabel(s)} ${d}${isHarvest ? ` · ${T('cal.harvest')}` : ''}${isPlant ? ` · ${T('cal.plant')}` : ''}">
          <span class="cal-num">${d === 1 || d % 7 === 0 ? d : ''}</span>
          ${isPlant ? `<span class="cal-plant" title="${T('cal.plant')}"></span>` : ''}
          ${isHarvest ? `<img loading="lazy" decoding="async" class="cal-crop" src="${c.sprite}" alt="">` : ''}
        </div>`;
      }
      return `<div class="cal-season">
        <div class="cal-season-label" style="background:${SEASONS[s].color};color:${SEASONS[s].ink}">${seasonLabel(s)}</div>
        <div class="cal-scroll"><div class="cal-grid">${cells}</div></div>
      </div>`;
    }).join('');

    const first = plan.harvestDays[0];
    const last = plan.harvestDays[plan.harvestDays.length - 1];
    const summary = plan.harvests
      ? T('cal.summary', {
        first: dateLabel(first),
        last: dateLabel(last),
        plantings: T(plan.plantings === 1 ? 'cal.sumPlant' : 'cal.sumPlantPlural', { n: plan.plantings }),
        harvests: T(plan.harvests === 1 ? 'cal.sumHarvest' : 'cal.sumHarvestPlural', { n: plan.harvests }),
      })
      : T('cal.noMature');

    const notes = [];
    if (c.special === 'tea') notes.push(T('cal.tea'));
    if (c.place === 'greenhouse') notes.push(T('cal.greenhouse'));
    if (plan.process) notes.push(T('cal.process', {
      process: processName().toLowerCase(),
      product: productName(plan.process.product).toLowerCase(),
      price: fmtG(plan.process.price),
      formula: formulaText(plan.process.formula),
    }));
    if (c.regrow > 0) notes.push(T(c.regrow === 1 ? 'cal.regrowOne' : 'cal.regrowMany', { n: c.regrow }));
    else if (state.replant) notes.push(T('cal.replant'));
    if (c.trellis) notes.push(T('cal.trellis'));
    if (c.giant) notes.push(T('cal.giant'));

    el.innerHTML = `
      <div class="cal-head">
        <div class="cal-title"><img loading="lazy" decoding="async" src="${c.sprite}" alt=""><div><span class="podium-kicker">${T('cal.kicker', { crop: name })}</span><h3>${name} <small>${c.en}</small></h3></div></div>
        <div class="cal-summary">${summary}</div>
      </div>
      <div class="cal-legend"><span><i class="lg-plant"></i> ${T('cal.legendPlant')}</span><span><img loading="lazy" decoding="async" src="${c.sprite}" alt=""> ${T('cal.legendHarvest')}</span><span><i class="lg-out"></i> ${T('cal.legendOut')}</span></div>
      ${rowsHtml}
      <p class="cal-note">${notes.join(' ') || T('cal.noNotes')}</p>`;
  }

  /* ---------- mi plantación ---------- */
  function syncPlantOptions(rows) {
    const sel = $('#plantCrop');
    if (!sel) return;
    const crops = rows.map((r) => r.crop).sort((a, b) => cropName(a).localeCompare(cropName(b), I18N.lang));
    const key = `${I18N.lang}|${crops.map((c) => c.id).join(',')}`;
    if (sel.dataset.key === key) return;
    const prev = sel.value;
    sel.innerHTML = crops.map((c) => `<option value="${c.id}">${cropName(c)} · ${c.en}</option>`).join('');
    sel.dataset.key = key;
    if (crops.some((c) => c.id === prev)) sel.value = prev;
    else {
      const preferred = state.planting[state.planting.length - 1]?.id || state.selected;
      if (preferred && crops.some((c) => c.id === preferred)) sel.value = preferred;
    }
  }

  function addPlanting(id, qty, day) {
    const crop = CROPS.find((c) => c.id === id);
    const n = Math.max(1, Math.min(99999, Math.floor(Number(qty) || 0)));
    const d = Math.max(1, Math.min(28, Math.floor(Number(day) || state.day)));
    if (!crop || !n) return;
    const item = state.planting.find((p) => p.id === id && p.day === d);
    if (item) item.qty = Math.min(99999, item.qty + n);
    else state.planting.push({ uid: `p${++state.plantSeq}`, id, qty: n, day: d });
    track('planting_add', { crop_id: id, plants: n, day: d });
    const sel = $('#plantCrop');
    if (sel) sel.value = id;
    renderPlanting(buildRows());
  }

  const PLANT_MODES = [
    { key: 'none' },
    { key: 'keg' },
    { key: 'jar' },
  ];
  const plantModeLabel = (key) => T(key === 'none' ? 'proc.raw' : key === 'keg' ? 'proc.keg' : 'proc.jar');

  function renderPlantingCalendar(items) {
    const live = items.filter((it) => it.raw.plan && it.raw.plan.start !== null);
    if (!live.length) {
      return `<div class="plant-calendar"><p class="cal-note">${T('pcal.noCal', { season: seasonLabel(state.season).toLowerCase(), day: state.day })}</p></div>`;
    }

    let lastIdx = Calc.ORDER.indexOf(state.season);
    live.forEach((it) => {
      const es = it.raw.plan.endSeason;
      if (es) lastIdx = Math.max(lastIdx, Calc.ORDER.indexOf(es));
    });
    const seasons = Calc.ORDER.slice(Calc.ORDER.indexOf(state.season), lastIdx + 1);

    const harvestMap = new Map();
    const plantMap = new Map();
    const add = (map, g, it) => {
      if (g === null || g === undefined) return;
      if (!map.has(g)) map.set(g, []);
      const arr = map.get(g);
      if (!arr.some((x) => x.crop.id === it.crop.id)) arr.push(it);
    };
    live.forEach((it) => {
      it.raw.plan.harvestDays.forEach((g) => add(harvestMap, g, it));
      it.raw.plan.plantDays.forEach((g) => add(plantMap, g, it));
      add(plantMap, it.raw.plan.start, it);
    });

    const isActive = (g) => live.some((it) => g >= it.raw.plan.start && g <= it.raw.plan.end);
    const todayG = SEASONS[state.season].offset + state.day;

    const rowsHtml = seasons.map((s) => {
      let cells = '';
      for (let d = 1; d <= 28; d++) {
        const g = SEASONS[s].offset + d;
        const hs = harvestMap.get(g) || [];
        const ps = plantMap.get(g) || [];
        const cls = ['cal-cell'];
        if (!isActive(g)) cls.push('out');
        if (hs.length) cls.push('harvest');
        if (g === todayG) cls.push('today');
        const titleBits = [];
        if (hs.length) titleBits.push(`${T('cal.harvest')}: ${hs.map((it) => cropName(it.crop)).join(', ')}`);
        if (ps.length) titleBits.push(`${T('cal.plant')}: ${ps.map((it) => cropName(it.crop)).join(', ')}`);
        const shown = hs.slice(0, 2);
        cells += `<div class="${cls.join(' ')}" title="${seasonLabel(s)} ${d}${titleBits.length ? ` · ${titleBits.join(' · ')}` : ''}">
          <span class="cal-num">${d === 1 || d % 7 === 0 ? d : ''}</span>
          ${shown.length ? `<span class="cal-crops">${shown.map((it) => `<img loading="lazy" decoding="async" class="cal-mini" src="${it.crop.sprite}" alt="">`).join('')}</span>` : ''}
          ${hs.length > 2 ? `<span class="cal-more">+${hs.length - 2}</span>` : ''}
          ${ps.length ? `<span class="cal-plant" title="${T('cal.plant')}"></span>` : ''}
        </div>`;
      }
      return `<div class="cal-season">
        <div class="cal-season-label" style="background:${SEASONS[s].color};color:${SEASONS[s].ink}">${seasonLabel(s)}</div>
        <div class="cal-scroll"><div class="cal-grid">${cells}</div></div>
      </div>`;
    }).join('');

    const crops = [...new Map(live.map((it) => [it.crop.id, it.crop])).values()];
    const allDays = [...new Set(live.flatMap((it) => it.raw.plan.harvestDays))].sort((a, b) => a - b);
    const first = allDays[0];
    const last = allDays[allDays.length - 1];
    const summary = allDays.length
      ? T(allDays.length === 1 ? 'pcal.summary' : 'pcal.summaryPlural', {
        first: dateLabel(first),
        last: dateLabel(last),
        n: allDays.length,
      })
      : T('pcal.none');

    const notes = [];
    if (seasons.length > 1) {
      const cross = crops.filter((c) => c.seasons.length > 1).map((c) => cropName(c));
      notes.push(T(cross.length === 1 ? 'pcal.crossOne' : 'pcal.crossMany', {
        seasons: seasons.map(seasonLabel).join(T('pcal.and')),
        crops: cross.join(', '),
      }));
    }
    if (crops.some((c) => c.special === 'tea')) notes.push(T('pcal.tea'));
    if (crops.some((c) => c.place === 'greenhouse')) notes.push(T('pcal.greenhouse'));
    if (crops.some((c) => c.trellis)) notes.push(T('pcal.trellis'));
    if (crops.some((c) => c.giant)) notes.push(T('pcal.giant'));

    const legend = `<div class="cal-legend">
      ${crops.map((c) => `<span><img loading="lazy" decoding="async" src="${c.sprite}" alt="">${cropName(c)}</span>`).join('')}
      <span><i class="lg-plant"></i> ${T('cal.legendPlant')}</span>
      <span><i class="lg-today"></i> ${T('xp.todayShort')}</span>
      <span><i class="lg-out"></i> ${T('cal.legendOut')}</span>
    </div>`;

    const title = crops.length === 1
      ? `<div class="cal-title"><img loading="lazy" decoding="async" src="${crops[0].sprite}" alt=""><div><span class="podium-kicker">${T('pcal.kicker')}</span><h3>${cropName(crops[0])} <small>${crops[0].en}</small></h3></div></div>`
      : `<div class="cal-title"><div class="cal-title-stack">${crops.map((c) => `<img loading="lazy" decoding="async" src="${c.sprite}" alt="">`).join('')}</div><div><span class="podium-kicker">${T('pcal.kicker')}</span><h3>${T('pcal.manyTitle', { n: crops.length })} <small>${T('pcal.manySub')}</small></h3></div></div>`;

    return `<div class="plant-calendar">
      <div class="cal-head">${title}<div class="cal-summary">${summary}</div></div>
      ${legend}
      ${rowsHtml}
      <p class="cal-note">${notes.join(' ') || T('pcal.foot')}</p>
    </div>`;
  }

  function buildPlantingData() {
    const opts = simOpts();
    const items = state.planting.map((p) => {
      const crop = CROPS.find((c) => c.id === p.id);
      if (!crop) return null;
      const day = Math.max(1, Math.min(28, Math.floor(Number(p.day) || state.day)));
      const cands = PLANT_MODES.map((m) => {
        const plan = Calc.simulate(crop, state.season, day, { ...opts, process: m.key });
        const available = m.key === 'none' || !!Calc.processInfo(crop, m.key);
        return { ...m, plan, available };
      });
      const raw = cands[0];
      const best = cands.reduce((a, b) => (
        b.available && b.plan.profit > a.plan.profit + 1e-9 ? b : a
      ), raw);
      const chosen = state.plantMode === 'best'
        ? best
        : (cands.find((c) => c.key === state.plantMode && c.available) || raw);
      const revenueOf = (c) => (c.available ? c.plan.revenue * p.qty : 0);
      const revenue = revenueOf(chosen);
      const cost = raw.plan.cost * p.qty;
      const basePlan = Calc.simulate(crop, state.season, day, { ...opts, tiller: false, artisan: false, process: chosen.key });
      return {
        uid: p.uid || `${p.id}:${day}`, id: p.id, qty: p.qty, day, crop, cands, raw, best, chosen,
        fallback: state.plantMode !== 'best' && chosen.key !== state.plantMode,
        revenue, bestRevenue: revenueOf(best), cost,
        profit: revenue - cost, xp: raw.plan.xpTotal * p.qty,
        baseProfit: basePlan.revenue * p.qty - cost,
        harvests: raw.plan.harvests * p.qty,
        revenueBy: Object.fromEntries(cands.map((c) => [c.key, revenueOf(c)])),
      };
    }).filter(Boolean);
    const total = items.reduce((a, it) => {
      a.plants += it.qty;
      a.revenue += it.revenue;
      a.bestRevenue += it.bestRevenue;
      a.cost += it.cost;
      a.profit += it.profit;
      a.baseProfit += it.baseProfit;
      a.xp += it.xp;
      a.harvests += it.harvests;
      PLANT_MODES.forEach((m) => { a[m.key] += it.revenueBy[m.key]; });
      return a;
    }, { plants: 0, revenue: 0, bestRevenue: 0, cost: 0, profit: 0, baseProfit: 0, xp: 0, harvests: 0, none: 0, keg: 0, jar: 0 });
    return { items, total };
  }

  function renderPlanting(rows) {
    const el = $('#plantingResults');
    if (!el) return;
    syncPlantOptions(rows);
    document.querySelectorAll('[data-plant-mode]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.plantMode === state.plantMode);
    });

    if (!state.planting.length) {
      el.innerHTML = `<div class="empty-note"><span class="empty-doodle">+</span>
        <p><b>${T('plant.emptyTitle')}</b> ${T('plant.emptyBody')}</p>
        <p class="small">${T('plant.emptySmall')}</p></div>`;
      return;
    }

    const { items, total } = buildPlantingData();
    if (!items.length) return;

    const targetLevel = Math.max(1, Math.min(10, Math.floor(Number(state.targetLevel) || 10)));
    const target = Calc.FARMING_XP[targetLevel - 1];
    const current = Math.max(0, Math.min(15000, Number(state.currentXp) || 0));
    const levelBefore = Calc.farmingLevel(current);
    const levelAfter = Calc.farmingLevel(current + total.xp);
    const reachedBefore = current >= target;
    const remaining = Math.max(0, target - current);
    const remainingAfter = Math.max(0, remaining - total.xp);
    const gap = Math.max(0, total.bestRevenue - total.revenue);
    const quality = Calc.qualityChances(state.farmLevel, state.fertilizer);
    const fert = Calc.FERT[state.fertilizer] || Calc.FERT.none;

    const days = items.flatMap((it) => it.raw.plan.harvestDays);
    const first = days.length ? Math.min(...days) : null;
    const last = days.length ? Math.max(...days) : null;
    const rangeFor = (it) => {
      const ds = it.raw.plan.harvestDays;
      if (!ds.length) return '—';
      const f = ds[0], l = ds[ds.length - 1];
      const sf = Calc.seasonOf(f), sl = Calc.seasonOf(l);
      return sf === sl
        ? `${seasonLabel(sf)} ${Calc.dayOf(f)}–${Calc.dayOf(l)}`
        : `${dateLabel(f)} – ${dateLabel(l)}`;
    };

    const stale = items.filter((it) => it.raw.plan.harvests === 0);
    const staleText = stale.length
      ? `<p class="plant-warn">${T('plant.stale', { list: stale.map((it) => `<b>${cropName(it.crop)}</b> (${T('plant.dayCol').toLowerCase()} ${it.day})`).join(', ') })}${stale.some((it) => !it.crop.seasons.includes(state.season)) ? T('plant.staleSeason') : T('plant.staleLate')}${T('plant.staleFix')}</p>`
      : '';

    const nowPct = Math.min(100, (current / target) * 100);
    const planPct = Math.min(100 - nowPct, (total.xp / target) * 100);
    const ticks = Calc.FARMING_XP.filter((v) => v <= target)
      .map((v) => `<i style="left:${(v / target) * 100}%"></i>`).join('');

    let verdict;
    if (total.xp <= 0) {
      verdict = T('plant.vNoXp', { reason: items.every((it) => it.crop.special === 'tea') ? T('plant.vNoXpTea') : T('plant.vNoXpCheck') });
    } else if (reachedBefore) {
      verdict = T('plant.vReached', { level: levelBefore, target: targetLevel, xp: fmt(total.xp), after: levelAfter });
    } else if (remainingAfter <= 0) {
      const spare = Math.max(0, total.xp - remaining);
      verdict = T('plant.vMet', {
        target: targetLevel,
        spare: spare > 0 ? T('plant.vMetSpare', { xp: fmt(spare) }) : '',
        level: levelBefore,
        after: levelAfter,
      });
    } else {
      verdict = T('plant.vRemain', {
        left: fmt(remainingAfter),
        target: targetLevel,
        change: levelAfter > levelBefore
          ? T('plant.vLevelUp', { from: levelBefore, to: levelAfter })
          : T('plant.vSame', { level: levelBefore }),
      });
    }

    const bestList = items.filter((it) => it.raw.plan.harvests > 0)
      .map((it) => T('plant.bestFor', { dest: plantModeLabel(it.best.key), crop: cropName(it.crop) }));
    const liveItems = items.filter((it) => it.raw.plan.harvests > 0);
    let bestLine;
    if (state.plantMode === 'best') {
      if (!liveItems.length) {
        bestLine = T('plant.bestNone');
      } else if (liveItems.length === 1) {
        const it = liveItems[0];
        const extra = it.best.key === 'none'
          ? T('plant.bestRaw')
          : T('plant.bestGain', { gap: fmtG(it.bestRevenue - it.revenueBy.none) });
        bestLine = T('plant.bestOne', { dest: plantModeLabel(it.best.key), crop: cropName(it.crop), extra });
      } else {
        bestLine = T('plant.bestList', { list: bestList.join(' · ') });
      }
    } else {
      const forced = items.filter((it) => it.fallback).map((it) => cropName(it.crop));
      if (forced.length) {
        bestLine = T('plant.bestForced', {
          mode: plantModeLabel(state.plantMode),
          crops: forced.join(', '),
          gap: gap > 0.5 ? T('plant.bestForcedGap', { gap: fmtG(gap) }) : '',
        });
      } else {
        bestLine = T('plant.bestAll', {
          mode: plantModeLabel(state.plantMode),
          gap: gap > 0.5
            ? T('plant.bestAllGap', { gap: fmtG(gap), best: fmtG(total.bestRevenue) })
            : T('plant.bestAllSame'),
        });
      }
    }

    const qSegments = [
      ['regular', quality.regular, T('quality.normal')],
      ['silver', quality.silver, T('quality.silver')],
      ['gold', quality.gold, T('quality.gold')],
      ['iridium', quality.iridium, T('quality.iridium')],
    ].filter(([, v]) => v > 1e-9);
    const qualityHtml = `
      <div class="plant-quality">
        <div class="plant-q-head"><span>${T('plant.qualityKicker')}</span><b>${T('plant.qualityHead', { lvl: state.farmLevel, fert: fertShortLabel() })}</b></div>
        <div class="plant-q-bar" aria-hidden="true">${qSegments.map(([k, v]) => `<span class="q-${k}" style="width:${v * 100}%"></span>`).join('')}</div>
        <div class="plant-q-legend">${qSegments.map(([k, v, label]) => `<span><i class="q-${k}"></i>${pct(v)} ${label}</span>`).join('')}</div>
        <p>${state.fertilizer === 'none'
          ? T('plant.qualityNone')
          : T('plant.qualityWith', { avg: fmt(quality.avg, 2) })}</p>
      </div>`;

    const cell = (it, c) => {
      if (it.raw.plan.harvests === 0) return `<td class="num plant-na">—</td>`;
      if (!c.available) return `<td class="num plant-na" title="${T('plant.naTitle', { crop: cropName(it.crop) })}">—</td>`;
      return `<td class="num ${c.key === it.best.key ? 'is-best' : ''}">${fmtG(it.revenueBy[c.key])}</td>`;
    };

    const body = items.map((it) => {
      const raw = it.raw.plan;
      const dest = it.chosen;
      const name = cropName(it.crop);
      const bestAlt = raw.harvests === 0
        ? `<small>${T('plant.noHarvest')}</small>`
        : state.plantMode !== 'best' && it.best.key !== dest.key
          ? `<small>${T('plant.bestPrefix', { dest: plantModeLabel(it.best.key) })}</small>`
          : (it.fallback ? `<small>${T('plant.notProcessed')}</small>` : `<small>${fmtG(it.bestRevenue)}</small>`);
      return `<tr class="${raw.harvests ? '' : 'is-muted'}">
        <td class="plant-crop"><img loading="lazy" decoding="async" src="${it.crop.sprite}" alt=""><span><b>${name}</b><small>${it.crop.en}</small></span></td>
        <td class="num"><input class="plant-qty-input" type="number" min="1" max="99999" step="1" value="${it.qty}" data-plant-qty="${it.uid}" aria-label="${T('plant.plantsOf', { crop: name })}"></td>
        <td class="num"><input class="plant-day-input" type="number" min="1" max="28" step="1" value="${it.day}" data-plant-day="${it.uid}" aria-label="${T('plant.dayOf', { crop: name })}" title="${T('plant.dayTitle')}"></td>
        <td class="num">${fmt(it.harvests)}<small class="plant-when">${rangeFor(it)}</small></td>
        ${cell(it, it.cands[0])}
        ${cell(it, it.cands[1])}
        ${cell(it, it.cands[2])}
        <td class="plant-dest"><b>${raw.harvests ? plantModeLabel(dest.key) : '—'}</b>${bestAlt}</td>
        <td class="num">${fmt(it.xp)}</td>
        <td><button class="plant-remove" type="button" data-plant-remove="${it.uid}" title="${T('plant.remove', { crop: name })}" aria-label="${T('plant.remove', { crop: name })}">×</button></td>
      </tr>`;
    }).join('');

    const calendarHtml = renderPlantingCalendar(items);
    const hasPerks = state.tiller || state.artisan;
    const perkDelta = total.profit - total.baseProfit;
    const perkLine = hasPerks
      ? `<p class="plant-perks">${T('plant.perkCompare', { base: fmtG(total.baseProfit), now: fmtG(total.profit), delta: fmtG(perkDelta) })}</p>`
      : '';

    el.innerHTML = `
      <article class="plant-summary">
        <div class="plant-headline">
          <div>
            <span class="podium-kicker">${T('plant.summaryKicker', { n: fmt(total.plants), mode: state.plantMode === 'best' ? T('plant.bestDest') : plantModeLabel(state.plantMode).toLowerCase() })}</span>
            <div class="plant-big ${total.profit < 0 ? 'is-negative' : ''}">${fmtG(total.profit)} <small>${T('plant.profit')}</small></div>
          </div>
          <div class="plant-level">${T('xp.levelN', { n: levelBefore })} <span>→</span> ${levelAfter}</div>
        </div>

        <div class="plant-stats">
          <div><span>${T('plant.revenue')}</span><b>${fmtG(total.revenue)}</b></div>
          <div><span>${T('plant.cost')}</span><b>${fmtG(total.cost)}</b></div>
          <div><span>${T('plant.xpTotal')}</span><b>${fmt(total.xp)}</b></div>
          <div><span>${T('plant.harvests')}</span><b>${fmt(total.harvests)}</b></div>
        </div>

        ${perkLine}

        ${qualityHtml}

        <div class="xp-progress" aria-hidden="true">
          <span class="xp-progress-now" style="width:${nowPct}%"></span>
          <span class="xp-progress-plan" style="left:${nowPct}%;width:${planPct}%"></span>
          ${ticks}
        </div>
        <div class="xp-progress-labels"><span>0</span><span>${T('xp.today', { xp: fmt(current) })}</span><span>${T('xp.targetLabel', { xp: fmt(target), n: targetLevel })}</span></div>

        <p class="xp-lead">${verdict}</p>
        <p class="plant-best">${bestLine}</p>
        ${last !== null ? `<p class="xp-lead">${T('plant.range', {
          first: dateLabel(first),
          last: dateLabel(last),
          cost: state.fertilizer !== 'none'
            ? T('plant.costFert', { fert: fertLabel().toLowerCase() })
            : T('plant.costSeeds'),
        })}</p>` : ''}
        ${staleText}

        <div class="table-wrap plant-table-wrap">
          <table class="plant-table">
            <thead><tr><th>${T('plant.crop')}</th><th>${T('plant.plantsCol')}</th><th title="${T('plant.dayTitle')}">${T('plant.dayCol')}</th><th>${T('plant.harvestsCol')}</th><th title="${T('plant.rawTitle')}">${T('proc.raw')}</th><th title="${T('plant.kegTitle')}">${T('proc.keg')}</th><th title="${T('plant.jarTitle')}">${T('plant.jarShort')}</th><th>${state.plantMode === 'best' ? T('plant.bestCol') : T('plant.destCol')}</th><th>${T('plant.xpCol')}</th><th></th></tr></thead>
            <tbody>${body}</tbody>
            <tfoot><tr><td colspan="4">${T('plant.totalRevenue')}</td><td>${fmtG(total.none)}</td><td>${fmtG(total.keg)}</td><td>${fmtG(total.jar)}</td><td>${fmtG(state.plantMode === 'best' ? total.bestRevenue : total.revenue)}</td><td>${fmt(total.xp)}</td><td></td></tr></tfoot>
          </table>
        </div>
        ${calendarHtml}
        <p class="plant-note">${T('plant.foot')}</p>
      </article>`;
  }
  /* ---------- XP hacia el nivel objetivo ---------- */
  function renderXP(rows) {
    const chart = $('#xpChart');
    const side = $('#xpSummary');
    if (!chart || !side) return;
    const targetLevel = Math.max(1, Math.min(10, Math.floor(Number(state.targetLevel) || 10)));
    const target = Calc.FARMING_XP[targetLevel - 1];
    const current = Math.max(0, Math.min(15000, Number(state.currentXp) || 0));
    const level = Calc.farmingLevel(current);
    const next = Calc.FARMING_XP.find((v) => v > current);
    const reached = current >= target;
    const caption = $('#xpCaption');
    if (caption) caption.textContent = T('xp.captionFallback');

    const planting = buildPlantingData();
    if (planting.items.length) {
      renderXPPlanting({ planting, chart, side, targetLevel, target, current, level, next, reached });
      return;
    }

    const row = rows.find((r) => r.crop.id === state.selected) || rows.find((r) => r.plan.harvests > 0);

    if (!row) {
      chart.innerHTML = `<p class="empty-note">${T('xp.pickCrop')}</p>`;
      side.innerHTML = `<div class="xp-side-head"><span class="podium-kicker">${T('xp.currentLevel')}</span><div class="xp-big">${level}</div></div><p>${T('xp.noCrop')}</p>`;
      return;
    }

    const c = row.crop, plan = row.plan;
    const land = Math.max(1, Math.floor(Number(state.land) || 1));
    const harvests = plan.harvests;
    const perTile = plan.xpTotal;
    const perHarvest = c.xp;
    const totalLand = perTile * land;
    const remaining = Math.max(0, target - current);
    const afterPlan = Math.max(0, target - current - totalLand);
    const tilesNeeded = perTile > 0 ? Math.ceil(remaining / perTile) : null;
    const seasonsNeeded = perTile > 0 ? Math.ceil(remaining / (perTile * land)) : null;

    /* Plan óptimo de XP de la LP 2, para comparar con el cultivo elegido. */
    const xpItems = rows
      .filter((r) => r.eligible && r.plan.harvests > 0 && r.plan.xpTotal > 0)
      .map((r) => ({ id: r.crop.id, name: cropName(r.crop), crop: r.crop, plan: r.plan, xp: r.plan.xpTotal, profit: r.plan.profit, cost: r.plan.cost }));
    let optimalXp = 0;
    let optimalEvents = [];
    if (xpItems.length) {
      const lp = Calc.solveLP(xpItems, land, state.budget, 'xp');
      const ip = Calc.integerPlan(xpItems, lp, land, state.budget, 'xp');
      optimalXp = ip.value;
      const byDay = new Map();
      ip.alloc.forEach((a) => {
        a.it.plan.harvestDays.forEach((d) => byDay.set(d, (byDay.get(d) || 0) + a.tiles * a.it.crop.xp));
      });
      optimalEvents = [...byDay.entries()].sort((a, b) => a[0] - b[0]);
    }

    side.innerHTML = `
      <div class="xp-side-head">
        <span class="podium-kicker">${reached ? T('xp.levelReached') : T('xp.missingTo', { n: targetLevel })}</span>
        <div class="xp-big">${reached ? level : fmt(remaining)} <span>${reached ? T('xp.currentLevel') : 'XP'}</span></div>
      </div>
      ${(() => {
        const nowPct = Math.min(100, (current / target) * 100);
        const planPct = Math.min(100 - nowPct, (totalLand / target) * 100);
        const ticks = Calc.FARMING_XP.filter((v) => v <= target)
          .map((v) => `<i style="left:${(v / target) * 100}%"></i>`).join('');
        return `<div class="xp-progress" aria-hidden="true">
          <span class="xp-progress-now" style="width:${nowPct}%"></span>
          <span class="xp-progress-plan" style="left:${nowPct}%;width:${planPct}%"></span>
          ${ticks}
        </div>
        <div class="xp-progress-labels"><span>0</span><span>${T('xp.hoy', { xp: fmt(current) })}</span><span>${T('xp.targetLabel', { xp: fmt(target), n: targetLevel })}</span></div>`;
      })()}
      <p class="xp-lead">${reached
        ? T('xp.reachedLead', { level, target: targetLevel })
        : T('xp.todayLead', { level, next: next ? T('xp.nextThreshold', { xp: fmt(next) }) : '' })}</p>
      <div class="xp-stats">
        <div><span>${T('xp.currentLevel')}</span><b>${level}</b></div>
        <div><span>${T('xp.perTile')}</span><b>${fmt(perTile)}</b></div>
        <div><span>${T('xp.tilesFor', { n: targetLevel })}</span><b>${tilesNeeded === null ? '—' : fmt(tilesNeeded)}</b></div>
        <div><span>${T('xp.seasonsWith', { n: land })}</span><b>${seasonsNeeded === null ? '—' : fmt(seasonsNeeded)}</b></div>
      </div>
      <p class="xp-lead">${perTile > 0
        ? T('xp.withLand', {
          land,
          crop: cropName(c),
          xp: fmt(totalLand),
          after: afterPlan === 0 ? T('xp.enough', { n: targetLevel }) : T('xp.leftAfter', { xp: fmt(afterPlan), n: targetLevel }),
        })
        : T('xp.noXpCrop', { tea: c.special === 'tea' ? T('xp.teaZero') : '' })}</p>
      ${optimalXp > 0 ? `<p class="xp-lead">${T('xp.optimal', {
        xp: fmt(optimalXp),
        reach: optimalXp >= remaining
          ? T('xp.optimalReach', { n: targetLevel })
          : T('xp.optimalMiss', { xp: fmt(Math.max(0, remaining - optimalXp)) }),
      })}${!row.eligible ? T('xp.optimalLocked', { crop: cropName(c) }) : ''}</p>` : ''}
      <p class="xp-note">${perHarvest > 0 ? `${T('xp.eachHarvest', { n: fmt(perHarvest), harvests: harvests ? T(harvests === 1 ? 'xp.harvestsPerTile' : 'xp.harvestsPerTilePlural', { n: harvests }) : '' })} ` : ''}${T('xp.procNoXp')}</p>`;

    if (!harvests || perHarvest <= 0) {
      chart.innerHTML = `<p class="empty-note">${T('xp.noXpCycle', { crop: cropName(c) })}</p>`;
      return;
    }

    const W = 760, H = 380, m = { l: 58, r: 24, t: 28, b: 54 };
    const iw = W - m.l - m.r, ih = H - m.t - m.b;
    const yMax = Math.max(target, current + Math.max(totalLand, optimalXp, 0), 500);
    const start = plan.start ?? 1;
    const lastEvent = optimalEvents.length ? optimalEvents[optimalEvents.length - 1][0] : 0;
    const end = Math.max(start + 1, plan.end ?? start + 28, lastEvent);
    const sx = (d) => m.l + ((d - start) / (end - start)) * iw;
    const sy = (xp) => m.t + ih - (Math.max(0, Math.min(yMax, xp)) / yMax) * ih;

    let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${T('xp.chartAria', { n: targetLevel })}">`;

    /* líneas de nivel */
    const marks = [[1, 100], [3, 770], [5, 2150], [7, 4800], [9, 10000], [10, 15000]];
    if (!marks.some(([lv]) => lv === targetLevel)) marks.push([targetLevel, target]);
    marks.sort((a, b) => a[1] - b[1]).forEach(([lv, xp]) => {
      if (xp > yMax) return;
      const y = sy(xp);
      s += `<line x1="${m.l}" y1="${y}" x2="${m.l + iw}" y2="${y}" stroke="#D9CCB8" stroke-dasharray="2 6" />`;
      s += `<text x="${m.l + 4}" y="${y - 3}" class="axis-num">${T('xp.chartLevel', { n: lv })}</text>`;
    });
    s += `<line x1="${m.l}" y1="${sy(target)}" x2="${m.l + iw}" y2="${sy(target)}" stroke="#8E4A44" stroke-width="1.2" stroke-dasharray="5 4" opacity=".75" />`;
    s += `<text x="${m.l + iw - 2}" y="${sy(target) - 4}" text-anchor="end" class="axis-num">${T('xp.levelCross', { n: targetLevel, date: fmt(target) + ' XP' })}</text>`;

    /* ejes */
    for (let i = 0; i <= 4; i++) {
      const xp = Math.round((yMax * i) / 4);
      s += `<text x="${m.l - 8}" y="${sy(xp) + 4}" text-anchor="end" class="axis-num">${fmt(xp)}</text>`;
    }
    for (let i = 0; i <= 4; i++) {
      const d = Math.round(start + ((end - start) * i) / 4);
      s += `<text x="${sx(d)}" y="${H - 28}" text-anchor="middle" class="axis-num">${dateLabel(d)}</text>`;
    }
    s += `<text x="${m.l - 44}" y="${m.t - 10}" class="axis-title">${T('xp.axisXp')}</text>`;
    s += `<text x="${m.l + iw}" y="${H - 8}" text-anchor="end" class="axis-title">${T('xp.axisDay')}</text>`;

    /* línea de hoy */
    if (current > 0) {
      s += `<line x1="${m.l}" y1="${sy(current)}" x2="${m.l + iw}" y2="${sy(current)}" stroke="#33302B" stroke-width="1" opacity=".55" />`;
      s += `<text x="${m.l + iw - 2}" y="${sy(current) - 4}" text-anchor="end" class="axis-num">${T('xp.hoy', { xp: fmt(current) })}</text>`;
    }

    const stepPath = (inc) => {
      let xp = current;
      let path = `M ${sx(start)} ${sy(xp)}`;
      plan.harvestDays.forEach((d) => {
        path += ` H ${sx(d)}`;
        xp = Math.min(yMax, xp + inc);
        path += ` V ${sy(xp)}`;
      });
      path += ` H ${sx(end)}`;
      return path;
    };
    const eventPath = (events) => {
      let xp = current;
      let path = `M ${sx(start)} ${sy(xp)}`;
      events.forEach(([d, inc]) => {
        path += ` H ${sx(d)}`;
        xp = Math.min(yMax, xp + inc);
        path += ` V ${sy(xp)}`;
      });
      path += ` H ${sx(end)}`;
      return path;
    };

    if (optimalEvents.length) {
      s += `<path d="${eventPath(optimalEvents)}" fill="none" stroke="#9B7FB6" stroke-width="2" stroke-dasharray="5 3" opacity=".9" />`;
    }
    const manyPath = stepPath(perHarvest * land);
    s += `<path d="${manyPath}" fill="none" stroke="#E7A3A0" stroke-width="2.2" />`;

    /* puntos de cosecha del cultivo seleccionado en todas las parcelas */
    if (plan.harvestDays.length <= 24) {
      let xp = current;
      plan.harvestDays.forEach((d) => {
        xp = Math.min(yMax, xp + perHarvest * land);
        s += `<circle cx="${sx(d)}" cy="${sy(xp)}" r="2.7" fill="#C07E7A" />`;
      });
    }

    /* día exacto en que se cruza el nivel objetivo con todas las parcelas */
    if (current < target && perHarvest * land > 0) {
      let xp = current;
      let cross = null;
      for (const d of plan.harvestDays) {
        if (xp < target && xp + perHarvest * land >= target) cross = d;
        xp += perHarvest * land;
      }
      if (cross !== null) {
        s += `<circle cx="${sx(cross)}" cy="${sy(target)}" r="4" fill="#E7A3A0" stroke="#33302B" stroke-width="1.2" />`;
        s += `<text x="${sx(cross) + 7}" y="${sy(target) - 6}" class="dot-label">${T('xp.levelCross', { n: targetLevel, date: dateLabel(cross) })}</text>`;
      }
    }

    s += `</svg>`;

    const legend = `<div class="legend">
      <span class="legend-item"><i style="background:#E7A3A0"></i>${T(land === 1 ? 'xp.legendLand' : 'xp.legendLandPlural', { n: land, crop: cropName(c) })}</span>
      ${optimalEvents.length ? `<span class="legend-item"><i class="lg-dashed-purple"></i>${T('xp.legendOptimal')}</span>` : ''}
      <span class="legend-item"><i class="lg-dashed"></i>${T('xp.levelCross', { n: targetLevel, date: fmt(target) + ' XP' })}</span>
    </div>`;
    chart.innerHTML = `${legend}${s}<p class="chart-note">${T('xp.fallbackNote')}</p>`;
  }

  /* Gráfica de XP basada en lo que cargaste en Mi plantación. */
  function renderXPPlanting({ planting, chart, side, targetLevel, target, current, level, reached }) {
    const { items, total } = planting;
    const caption = $('#xpCaption');
    if (caption) caption.textContent = T('xp.captionPlanting');

    const byDay = new Map();
    items.forEach((it) => {
      const xp = (Number(it.crop.xp) || 0) * it.qty;
      if (xp <= 0) return;
      it.raw.plan.harvestDays.forEach((d) => byDay.set(d, (byDay.get(d) || 0) + xp));
    });
    const events = [...byDay.entries()].sort((a, b) => a[0] - b[0]);
    const totalXp = total.xp;
    const levelAfter = Calc.farmingLevel(Math.min(15000, current + totalXp));
    const remaining = Math.max(0, target - current);
    const remainingAfter = Math.max(0, remaining - totalXp);
    const live = items.filter((it) => it.raw.plan.harvests > 0);
    const plants = total.plants;
    const harvests = total.harvests;
    const seasons = new Set(items.flatMap((it) => it.raw.plan.harvestDays.map((d) => Calc.seasonOf(d)))).size;

    let verdict;
    if (totalXp <= 0) {
      verdict = T('xp.pvNoXp', { tea: items.every((it) => it.crop.special === 'tea') ? T('xp.teaZero') : '' });
    } else if (reached) {
      verdict = T('xp.pvReached', { level, target: targetLevel, xp: fmt(totalXp), after: levelAfter });
    } else if (remainingAfter <= 0) {
      const spare = Math.max(0, totalXp - remaining);
      verdict = T('xp.pvMet', {
        target: targetLevel,
        spare: spare > 0 ? T('xp.pvSpare', { xp: fmt(spare) }) : '',
        level,
        after: levelAfter,
      });
    } else {
      verdict = T('xp.pvRemain', { xp: fmt(totalXp), level, after: levelAfter, left: fmt(remainingAfter), target: targetLevel });
    }

    const nowPct = Math.min(100, (current / target) * 100);
    const planPct = Math.min(100 - nowPct, (totalXp / target) * 100);
    const ticks = Calc.FARMING_XP.filter((v) => v <= target)
      .map((v) => `<i style="left:${(v / target) * 100}%"></i>`).join('');

    const objectiveMet = current + totalXp >= target;
    let headKicker, headValue, headUnit;
    if (reached) {
      headKicker = T('xp.levelReached');
      headValue = level;
      headUnit = T('xp.currentLevel');
    } else if (objectiveMet) {
      headKicker = T('xp.reachWith', { n: targetLevel });
      headValue = levelAfter;
      headUnit = T('xp.levelAfter');
    } else {
      headKicker = T('xp.afterMissing');
      headValue = fmt(remainingAfter);
      headUnit = 'XP';
    }

    side.innerHTML = `
      <div class="xp-side-head">
        <span class="podium-kicker">${headKicker}</span>
        <div class="xp-big">${headValue} <span>${headUnit}</span></div>
      </div>
      <div class="xp-progress" aria-hidden="true">
        <span class="xp-progress-now" style="width:${nowPct}%"></span>
        <span class="xp-progress-plan" style="left:${nowPct}%;width:${planPct}%"></span>
        ${ticks}
      </div>
      <div class="xp-progress-labels"><span>0</span><span>${T('xp.hoy', { xp: fmt(current) })}</span><span>${T('xp.targetLabel', { xp: fmt(target), n: targetLevel })}</span></div>
      <p class="xp-lead"><span class="xp-source">${T('xp.sourcePlanting')}</span> ${verdict}</p>
      <div class="xp-stats">
        <div><span>${T('xp.plants')}</span><b>${fmt(plants)}</b></div>
        <div><span>${T('xp.plantingXp')}</span><b>${fmt(totalXp)}</b></div>
        <div><span>${T('xp.harvests')}</span><b>${fmt(harvests)}</b></div>
        <div><span>${remainingAfter > 0 ? T('xp.missingAfter', { n: targetLevel }) : T('xp.levelN', { n: targetLevel })}</span><b>${remainingAfter > 0 ? fmt(remainingAfter) : T('xp.done')}</b></div>
      </div>
      <p class="xp-lead">${live.length
        ? T(live.length === 1 ? 'xp.countsCrops' : 'xp.countsCropsPlural', {
          n: live.length,
          cross: seasons > 1 ? T('xp.crossSeason') : '',
        })
        : T('xp.noHarvests')}</p>
      <p class="xp-note">${T('xp.plantingNote')}</p>`;

    if (!events.length) {
      chart.innerHTML = `<p class="empty-note">${T('xp.plantingEmpty')}</p>`;
      return;
    }

    const W = 760, H = 380, m = { l: 58, r: 24, t: 28, b: 54 };
    const iw = W - m.l - m.r, ih = H - m.t - m.b;
    const todayG = SEASONS[state.season].offset + state.day;
    const starts = items.map((it) => it.raw.plan.start).filter((v) => Number.isFinite(v));
    const ends = items.map((it) => it.raw.plan.end).filter((v) => Number.isFinite(v));
    const eventDays = events.map(([d]) => d);
    let start = Math.min(todayG, ...starts, ...eventDays);
    let end = Math.max(todayG, ...ends, ...eventDays);
    if (end <= start) end = start + 1;
    const rawMax = Math.max(target, current + totalXp, 500);
    const unit = rawMax > 4000 ? 500 : rawMax > 1500 ? 250 : 100;
    const yMax = Math.ceil((rawMax * 1.05) / (4 * unit)) * 4 * unit;
    const sx = (d) => m.l + ((d - start) / (end - start)) * iw;
    const sy = (xp) => m.t + ih - (Math.max(0, Math.min(yMax, xp)) / yMax) * ih;

    let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${T('xp.chartPlantingAria', { n: targetLevel })}">`;

    /* líneas de nivel */
    const marks = [[1, 100], [3, 770], [5, 2150], [7, 4800], [9, 10000], [10, 15000]];
    if (!marks.some(([lv]) => lv === targetLevel)) marks.push([targetLevel, target]);
    marks.sort((a, b) => a[1] - b[1]).forEach(([lv, xp]) => {
      if (xp > yMax) return;
      const y = sy(xp);
      s += `<line x1="${m.l}" y1="${y}" x2="${m.l + iw}" y2="${y}" stroke="#D9CCB8" stroke-dasharray="2 6" />`;
      s += `<text x="${m.l + 4}" y="${y - 3}" class="axis-num">${T('xp.chartLevel', { n: lv })}</text>`;
    });
    s += `<line x1="${m.l}" y1="${sy(target)}" x2="${m.l + iw}" y2="${sy(target)}" stroke="#8E4A44" stroke-width="1.2" stroke-dasharray="5 4" opacity=".75" />`;
    s += `<text x="${m.l + iw - 2}" y="${sy(target) - 4}" text-anchor="end" class="axis-num">${T('xp.levelCross', { n: targetLevel, date: fmt(target) + ' XP' })}</text>`;

    /* ejes */
    for (let i = 0; i <= 4; i++) {
      const xp = Math.round((yMax * i) / 4);
      s += `<text x="${m.l - 8}" y="${sy(xp) + 4}" text-anchor="end" class="axis-num">${fmt(xp)}</text>`;
    }
    for (let i = 0; i <= 4; i++) {
      const d = Math.round(start + ((end - start) * i) / 4);
      s += `<text x="${sx(d)}" y="${H - 28}" text-anchor="middle" class="axis-num">${dateLabel(d)}</text>`;
    }
    s += `<text x="${m.l - 44}" y="${m.t - 10}" class="axis-title">${T('xp.axisXp')}</text>`;
    s += `<text x="${m.l + iw}" y="${H - 8}" text-anchor="end" class="axis-title">${T('xp.axisDay')}</text>`;

    /* escalera de XP de toda la plantación */
    let xp = current;
    let path = `M ${sx(start)} ${sy(xp)}`;
    events.forEach(([d, inc]) => {
      path += ` H ${sx(d)}`;
      xp = Math.min(yMax, xp + inc);
      path += ` V ${sy(xp)}`;
    });
    path += ` H ${sx(end)}`;
    s += `<path d="${path}" fill="none" stroke="#E7A3A0" stroke-width="2.2" />`;

    if (events.length <= 24) {
      xp = current;
      events.forEach(([d, inc]) => {
        xp = Math.min(yMax, xp + inc);
        s += `<circle cx="${sx(d)}" cy="${sy(xp)}" r="2.7" fill="#C07E7A" />`;
      });
    }

    /* día exacto en que la plantación cruza el nivel objetivo */
    if (current < target) {
      xp = current;
      let cross = null;
      events.forEach(([d, inc]) => {
        if (xp < target && xp + inc >= target) cross = d;
        xp += inc;
      });
      if (cross !== null) {
        s += `<circle cx="${sx(cross)}" cy="${sy(target)}" r="4" fill="#E7A3A0" stroke="#33302B" stroke-width="1.2" />`;
        s += `<text x="${sx(cross) + 7}" y="${sy(target) - 6}" class="dot-label">${T('xp.levelCross', { n: targetLevel, date: dateLabel(cross) })}</text>`;
      }
    }

    s += `</svg>`;

    const legend = `<div class="legend">
      <span class="legend-item"><i style="background:#E7A3A0"></i>${T(plants === 1 ? 'xp.legendPlanting' : 'xp.legendPlantingPlural', { n: fmt(plants) })}</span>
      <span class="legend-item"><i class="lg-dashed"></i>${T('xp.levelCross', { n: targetLevel, date: fmt(target) + ' XP' })}</span>
    </div>`;
    chart.innerHTML = `${legend}${s}<p class="chart-note">${T('xp.chartNotePlanting')}</p>`;
  }

  /* ---------- programación lineal ---------- */
  function renderLP(eligible, fallback) {
    const el = $('#lpResults');
    const base = eligible.filter((r) => r.plan.harvests > 0);
    if (!base.length) {
      el.innerHTML = `<div class="empty-note span-2">
        <p><b>${T('lp.noSeeds')}</b> ${fallback ? T('lp.onlyLimited') : T('lp.noneMature')}</p>
        <p class="small">${T('lp.optimizerOnly')}</p>
      </div>`;
      return;
    }
    const toItem = (r) => ({
      id: r.crop.id, name: cropName(r.crop), sprite: r.crop.sprite, crop: r.crop,
      profit: r.plan.profit, xp: r.plan.xpTotal, cost: r.plan.cost, plan: r.plan,
    });
    const goldItems = base.filter((r) => r.plan.profit > 0).map(toItem);
    const xpItems = base.filter((r) => r.plan.xpTotal > 0).map(toItem);
    const warning = state.includeLimited
      ? `<p class="lp-warning">${T('lp.limitedWarn')}</p>`
      : '';

    el.innerHTML = `
      <div class="lp-intro">${warning}<p class="small">${T('lp.intro')}${state.process !== 'none' ? T('lp.procInProfit', { process: processName().toLowerCase() }) : ''}${state.fertilizer !== 'none' ? (state.process === 'none' ? T('lp.fertQuality', { fert: fertLabel().toLowerCase(), lvl: state.farmLevel }) : T('lp.fertProcess')) : ''}</p></div>
      ${lpColumn('gold', goldItems)}
      ${lpColumn('xp', xpItems)}`;
  }

  function lpColumn(objective, items) {
    const title = objective === 'gold' ? T('lp.maxGold') : T('lp.maxXp');
    const unit = objective === 'gold' ? 'g' : 'XP';
    if (!items.length) {
      return `<article class="lp-col"><div class="lp-col-head"><span class="podium-kicker">${objective === 'gold' ? 'LP 1' : 'LP 2'}</span><h3>${title}</h3></div>
        <p class="empty-note">${T(objective === 'gold' ? 'lp.noneGold' : 'lp.noneXp')}</p></article>`;
    }
    const land = Math.max(1, Math.floor(Number(state.land) || 0));
    const budget = Math.max(0, Number(state.budget) || 0);
    const lp = Calc.solveLP(items, land, budget, objective);
    const ip = Calc.integerPlan(items, lp, land, budget, objective);
    const coef = (it) => (objective === 'gold' ? it.profit : it.xp);
    const alloc = ip.alloc;
    if (!alloc.length) {
      return `<article class="lp-col"><div class="lp-col-head"><span class="podium-kicker">${objective === 'gold' ? 'LP 1' : 'LP 2'}</span><h3>${title}</h3></div>
        <p class="empty-note">${T('lp.noPick')}</p></article>`;
    }
    const other = alloc.reduce((a, o) => a + o.tiles * (objective === 'gold' ? o.it.xp : o.it.profit), 0);
    const otherLabel = objective === 'gold' ? T('lp.xpTotal') : T('lp.goldTotal');
    const otherValue = objective === 'gold' ? fmtXp(other) : fmtG(other);
    const mainValue = objective === 'gold' ? fmtG(ip.value) : fmtXp(ip.value);
    const lpValue = objective === 'gold' ? fmtG(lp.objective) : fmtXp(lp.objective);
    const gap = lp.objective - ip.value;
    const topRatio = items
      .filter((it) => it.cost > 0 && it.profit > 0)
      .map((it) => ({ it, ratio: it.profit / it.cost }))
      .sort((a, b) => b.ratio - a.ratio)[0];
    const leftGold = Math.max(0, budget - ip.usedBudget);
    const cappedLand = objective === 'gold' && ip.usedLand >= land - 1e-9 && leftGold > 0.5;
    const leftoverNote = objective === 'gold' && leftGold > 0.5
      ? `<p class="lp-cota">${cappedLand && topRatio
        ? T('money.leftCap', { plots: fmt(land), gold: fmtG(leftGold), crop: topRatio.it.name, n: fmt(Math.ceil(budget / topRatio.it.cost)) })
        : T('money.leftSeed', { gold: fmtG(leftGold) })}</p>`
      : '';
    const bar = alloc.map((o) => {
      const pct = (o.tiles / land) * 100;
      const color = KINDS[o.it.crop.kind].color;
      const label = pct > 11 ? short(o.it.name, 12) : '';
      return `<span class="alloc-seg" style="width:${pct}%;background:${color}" title="${o.it.name}: ${T('lp.tiles', { n: fmt(o.tiles, 1) })}"><b>${label}</b></span>`;
    }).join('');
    const list = alloc.map((o) => `
      <li data-crop="${o.it.id}">
        <img loading="lazy" decoding="async" src="${o.it.sprite}" alt="">
        <span class="alloc-name">${o.it.name}</span>
        <span class="alloc-tiles">${T('lp.tiles', { n: fmt(o.tiles, o.tiles % 1 ? 1 : 0) })}</span>
        <b>${objective === 'gold' ? fmtG(o.tiles * o.it.profit) : fmtXp(o.tiles * o.it.xp)}</b>
      </li>`).join('');

    const nz = lp.items.map((it, i) => ({ it, x: lp.x[i] })).filter((o) => o.x > 1e-7).sort((a, b) => b.x - a.x);
    const sumX = nz.reduce((a, o) => a + o.x, 0);
    const sumCost = nz.reduce((a, o) => a + o.x * o.it.cost, 0);
    const costLabel = state.fertilizer === 'none' ? T('lp.seedCost') : T('lp.seedFertCost');
    const math = nz.length ? `
      <div class="lp-math">
        <div>${nz.map((o) => `x<sub>${short(o.it.name, 7)}</sub> = <b>${fmt(o.x, 2)}</b>`).join(' · ')}</div>
        <div>${T('lp.land')}: ${nz.map((o) => fmt(o.x, 2)).join(' + ')} = <b>${fmt(sumX, 2)}</b> ≤ ${fmt(land, 0)}</div>
        <div>${costLabel}: ${nz.map((o) => `${fmt(o.it.cost, 0)}×${fmt(o.x, 2)}`).join(' + ')} = <b>${fmt(sumCost, 0)}g</b> ≤ ${fmt(budget, 0)}g</div>
        <div>Z = ${nz.map((o) => `${fmt(coef(o.it), 0)}×${fmt(o.x, 2)}`).join(' + ')} = <b>${fmt(lp.objective, 0)} ${unit}</b></div>
      </div>` : '';

    const dualLand = lp.duals[0], dualBudget = lp.duals[1];
    const duals = `
      <p class="lp-dual">${T('lp.shadow', {
        land: dualLand > 0.005 ? T('lp.shadowLandOn', { v: fmt(dualLand, 2), unit }) : T('lp.shadowLandOff'),
        budget: dualBudget > 0.0005 ? T('lp.shadowBudgetOn', { v: fmt(dualBudget, 3), unit }) : T('lp.shadowBudgetOff'),
      })}</p>`;

    const roundingNote = Math.abs(gap) > 0.01
      ? T('lp.roundGap', { lp: lpValue, ip: mainValue, gap: fmt(gap, 1), unit })
      : T('lp.roundSame', { ip: mainValue });

    return `
      <article class="lp-col">
        <div class="lp-col-head"><span class="podium-kicker">${objective === 'gold' ? 'LP 1' : 'LP 2'}</span><h3>${title}${objective === 'gold' && state.process !== 'none' ? ` <span class="process-tag">${processName()}</span>` : ''}</h3><div class="lp-big">${mainValue}</div></div>
        <div class="alloc-bar">${bar}</div>
        <ul class="alloc-list">${list}</ul>
        <div class="lp-metrics">
          <span>${T('lp.land')} <b>${fmt(ip.usedLand, 0)} / ${fmt(land, 0)}</b></span>
          <span>${costLabel} <b>${fmtG(ip.usedBudget)} / ${fmtG(budget)}</b></span>
          <span>${otherLabel} <b>${otherValue}</b></span>
        </div>
        ${leftoverNote}
        ${math}
        ${duals}
        <p class="lp-cota">${roundingNote}</p>
        <details class="simplex-details"><summary>${T('lp.simplexSummary')}</summary>${simplexTable(lp, objective)}</details>
      </article>`;
  }

  /* ---------- LP solo con oro, sin tope de parcelas ---------- */
  function simplexTable(lp, objective) {
    if (!lp.tableau || !lp.tableau.length) return '';
    const items = lp.items, n = lp.n, m = lp.m;
    const basic = new Set(lp.basis);
    const head = items.map((it) => `<th class="${basic.has(items.indexOf(it)) ? 'basic' : ''}" title="${it.name}">${short(it.name, 6)}</th>`).join('')
      + `<th class="${basic.has(n) ? 'basic' : ''}">h<sub>${T('lp.land').toLowerCase()}</sub></th><th class="${basic.has(n + 1) ? 'basic' : ''}">h<sub>${T('charts.gold').toLowerCase()}</sub></th><th>b</th>`;
    let body = '';
    for (let i = 0; i < m; i++) {
      body += `<tr><th>${i === 0 ? T('lp.land') : T('charts.gold').toLowerCase()}</th>`;
      for (let j = 0; j < n + m; j++) body += `<td class="${basic.has(j) ? 'basic' : ''}">${fmt(lp.tableau[i][j], 2)}</td>`;
      body += `<td>${fmt(lp.tableau[i][n + m], 2)}</td></tr>`;
    }
    body += `<tr class="zrow"><th>z</th>`;
    for (let j = 0; j < n + m; j++) body += `<td class="${basic.has(j) ? 'basic' : ''}">${fmt(lp.tableau[m][j], 2)}</td>`;
    body += `<td>${fmt(lp.tableau[m][n + m], 2)}</td></tr>`;
    return `<div class="simplex-wrap"><table class="simplex"><thead><tr><th></th>${head}</tr></thead><tbody>${body}</tbody></table></div>
      <p class="simplex-note">${T('lp.simplexNote')}</p>`;
  }

  /* ---------- tabla ---------- */
  function qualityTitle(r) {
    const q = r.plan.quality;
    if (!q || state.fertilizer === 'none') return T('table.qualityTitleNone');
    const base = T('table.qualityTitle', {
      lvl: state.farmLevel,
      regular: pct(q.regular),
      silver: pct(q.silver),
      gold: pct(q.gold),
      iridium: q.iridium > 0 ? T('table.qualityIridium', { pct: pct(q.iridium) }) : '',
      avg: fmt(q.avg, 2),
    });
    return state.process !== 'none' ? `${base} ${T('table.noteQualityProcess', { fert: fertLabel().toLowerCase() })}` : base;
  }

  function renderTable(rows) {
    const q = state.search.trim().toLowerCase();
    let list = rows.filter((r) => !q || cropName(r.crop).toLowerCase().includes(q) || r.crop.en.toLowerCase().includes(q));
    const key = {
      goldTile: (r) => r.plan.profit,
      goldDay: (r) => r.cycle ? r.cycle.goldPerDay : -Infinity,
      xpTile: (r) => r.plan.xpTotal,
      xpDay: (r) => r.cycle ? r.cycle.xpPerDay : -Infinity,
      sell: (r) => r.crop.sell,
      growth: (r) => r.crop.growth,
      seed: (r) => r.crop.seed.cost,
      harvests: (r) => r.plan.harvests,
    }[state.sort] || ((r) => r.plan.profit);
    list = [...list].sort((a, b) => {
      const va = key(a), vb = key(b);
      if (typeof va === 'string') return state.sortDir === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va);
      return state.sortDir === 'asc' ? va - vb : vb - va;
    });

    const headers = [
      ['crop', T('table.crop'), ''],
      ['seed', T('table.seed'), 'number'],
      ['growth', T('table.growth'), 'number'],
      ['sell', T('table.sell'), 'number'],
      ['quality', T('table.quality'), 'number'],
      ['process', T('table.process'), 'number'],
      ['harvests', T('table.harvests'), 'number'],
      ['goldTile', T('table.goldTile'), 'number'],
      ['goldDay', T('table.goldDay'), 'number'],
      ['xpTile', T('table.xpTile'), 'number'],
      ['xpDay', T('table.xpDay'), 'number'],
      ['flags', T('table.flags'), ''],
    ];
    const head = headers.map(([k, label, cls]) => {
      if (!k || k === 'crop' || k === 'quality' || k === 'process' || k === 'flags') {
        const title = k === 'process' ? ` title="${T('table.processTitle')}"` : '';
        return `<th class="${cls}"${title}>${label}</th>`;
      }
      const arrow = state.sort === k ? (state.sortDir === 'desc' ? ' ↓' : ' ↑') : '';
      return `<th class="${cls} sortable" data-sort="${k}">${label}${arrow}</th>`;
    }).join('');

    const body = list.map((r) => {
      const c = r.crop;
      const specialTea = c.special === 'tea';
      const muted = r.dayLocked || r.yearLocked || r.greenhouse || r.special;
      const badges = [];
      if (r.limited) badges.push([T('table.badgeLimited'), T('table.badgeLimitedTitle')]);
      if (c.seed.year === 2) badges.push([T('table.badgeYear2'), T('table.badgeYear2Title')]);
      if (c.seed.dayFrom) badges.push([T('table.badgeDay', { n: c.seed.dayFrom }), I18N.seedSource(c.seed.source)]);
      if (c.place === 'greenhouse') badges.push([T('table.badgeGreenhouse'), T('table.badgeGreenhouseTitle')]);
      if (c.trellis) badges.push([T('table.badgeTrellis'), T('table.badgeTrellisTitle')]);
      if (c.giant) badges.push([T('table.badgeGiant'), T('table.badgeGiantTitle')]);
      if (c.scythe) badges.push([T('table.badgeScythe'), T('table.badgeScytheTitle')]);
      if (c.seasons.length > 1) badges.push([T('table.badgeMulti'), c.seasons.map(seasonLabel).join(' + ')]);
      if (specialTea) badges.push([T('table.badgeTea'), T('table.badgeTeaTitle')]);
      const badgeHtml = badges.map(([t, title]) => `<span class="badge" title="${title}">${t}</span>`).join('');
      const seed = c.seed.buyable ? (c.seed.cost ? `${fmt(c.seed.cost)}g` : '0g') : '—';
      const grow = `${c.growth}d${c.regrow ? ` +${c.regrow}d` : ''}`;
      const q = r.plan.quality || { regular: 1, silver: 0, gold: 0, iridium: 0, avg: 1 };
      const artisanFactor = state.artisan ? 1.4 : 1;
      const proc = ['keg', 'jar'].map((mode) => {
        const info = Calc.processInfo(c, mode);
        return info ? { mode, info: { ...info, price: info.price * artisanFactor } } : null;
      }).filter(Boolean);
      const procHtml = proc.length
        ? proc.map(({ mode, info }) => {
          const price = info.inputCount > 1 ? `${fmtG(info.price)}${T('table.perGrain')}` : fmtG(info.price);
          const name = T(mode === 'keg' ? 'proc.keg' : 'plant.jarShort');
          const product = processName(mode);
          const artisanTitle = state.artisan ? ` · ${T('table.artisan')}` : '';
          return `<span class="proc-line ${state.process === mode ? 'is-on' : ''}" title="${product}: ${productName(info.product)}, ${price} · ${formulaText(info.formula)} · ${T('table.machineDays', { n: fmt(info.timeDays, 2) })}${artisanTitle}"><span>${name}</span> <b>${price}</b></span>`;
        }).join('')
        : '<span class="muted">—</span>';
      const goldDay = r.cycle ? fmt(r.cycle.goldPerDay, 2) : '—';
      const xpDay = r.cycle ? fmt(r.cycle.xpPerDay, 2) : '—';
      return `<tr data-crop="${c.id}" class="${muted ? 'is-muted' : ''} ${state.selected === c.id ? 'is-selected' : ''}">
        <td class="crop-cell"><img loading="lazy" decoding="async" src="${c.sprite}" alt=""><span><b>${cropName(c)}</b><small>${c.en}</small></span></td>
        <td class="num">${seed}</td>
        <td class="num">${grow}</td>
        <td class="num">${fmtG(c.sell)}</td>
        <td class="num quality-cell ${state.process !== 'none' || state.fertilizer === 'none' ? 'is-muted' : ''}" title="${qualityTitle(r)}">×${fmt(q.avg, 2)}</td>
        <td class="num proc-cell">${procHtml}</td>
        <td class="num">${r.plan.harvests || '—'}</td>
        <td class="num ${r.plan.profit < 0 ? 'neg' : ''}">${r.plan.harvests ? fmtG(r.plan.profit) : '—'}</td>
        <td class="num ${r.cycle && r.cycle.goldPerDay < 0 ? 'neg' : ''}">${goldDay}</td>
        <td class="num">${r.plan.harvests ? fmt(r.plan.xpTotal) : '—'}</td>
        <td class="num">${xpDay}</td>
        <td class="badges">${badgeHtml || '<span class="muted">—</span>'}</td>
      </tr>`;
    }).join('');
    $('#cropTable').innerHTML = `<thead><tr>${head}</tr></thead><tbody>${body || `<tr><td colspan="12" class="empty-note">${T('table.empty', { q: state.search })}</td></tr>`}</tbody>`;
    $('#tableCount').textContent = T(list.length === 1 ? 'table.count' : 'table.countPlural', { n: list.length, season: seasonLabel(state.season) });
    const note = $('#tableNote');
    if (note) {
      const f = fertNow();
      const qualityNote = state.fertilizer === 'none'
        ? T('table.noteQualityNone')
        : state.process === 'none'
          ? T('table.noteQuality', { fert: fertLabel().toLowerCase(), lvl: state.farmLevel })
          : T('table.noteQualityProcess', { fert: fertLabel().toLowerCase() });
      note.innerHTML = `${state.process !== 'none'
        ? T('table.noteProcess', { process: processName().toLowerCase() })
        : T('table.noteRaw')} ${qualityNote}`;
    }
  }

  /* ---------- notas ---------- */
  function renderNotes() {
    const assumptions = [
      state.year === 2 ? T('assume.year2', { year: state.year }) : T('assume.year1', { year: state.year }),
      state.continueNext ? T('assume.cross') : T('assume.cut'),
      state.replant ? T('assume.replant') : T('assume.single'),
      state.includeLimited ? T('assume.limited') : T('assume.buyable'),
      state.fertilizer === 'none'
        ? T('assume.noFert')
        : T('assume.fert', { fert: fertLabel().toLowerCase(), lvl: state.farmLevel, cost: fmtG(fertNow().cost) }),
      state.process !== 'none' ? T('assume.process', { process: processName().toLowerCase() }) : T('assume.raw'),
      T('assume.day', { day: state.day, season: seasonLabel(state.season) }),
    ];
    if (state.tiller) assumptions.push(T('assume.tiller'));
    if (state.artisan) assumptions.push(T('assume.artisan'));
    $('#assumptions').innerHTML = assumptions.map((t) => `<li>${t}</li>`).join('');

    const qEl = $('#qualityTable');
    if (qEl) {
      const rows = ['basic', 'quality', 'deluxe'].map((key) => {
        const q = Calc.qualityChances(state.farmLevel, key);
        const f = Calc.FERT[key];
        return `<tr><td><b>${fertShortLabel(key)}</b><small>${T('notes.qCost', { cost: fmtG(f.cost) })}</small></td>
          <td>${pct(q.regular)}</td><td>${pct(q.silver)}</td><td>${pct(q.gold)}</td><td>${pct(q.iridium)}</td>
          <td><b>×${fmt(q.avg, 2)}</b></td></tr>`;
      }).join('');
      qEl.innerHTML = `<div class="mini-table-wrap"><table class="mini-table">
        <thead><tr><th>${T('notes.qFert', { lvl: state.farmLevel })}</th><th>${T('quality.normal')}</th><th>${T('quality.silver')}</th><th>${T('quality.gold')}</th><th>${T('quality.iridium')}</th><th>${T('notes.qAvg')}</th></tr></thead>
        <tbody>${rows}</tbody></table></div>
        <p class="mini-note">${T('notes.qNote')}</p>`;
    }
  }

  function syncPerkControls() {
    if (!state.tiller) state.artisan = false;
    const tiller = $('#perkTiller');
    const artisan = $('#perkArtisan');
    if (tiller) {
      tiller.checked = state.tiller;
      tiller.disabled = false;
    }
    if (artisan) {
      artisan.checked = state.artisan;
      artisan.disabled = false;
    }
  }

  function updateHeader() {
    document.querySelectorAll('[data-season]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.season === state.season);
    });
    document.querySelectorAll('[data-metric]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.metric === state.metric);
    });
    document.querySelectorAll('[data-process]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.process === state.process);
    });
    document.querySelectorAll('[data-fert]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.fert === state.fertilizer);
    });
    const fertLevel = $('#farmLevel');
    if (fertLevel) fertLevel.value = state.farmLevel;
    const targetLevel = $('#targetLevel');
    if (targetLevel) targetLevel.value = state.targetLevel;
    const qNote = $('#qualityNote');
    if (qNote) {
      const q = Calc.qualityChances(state.farmLevel, state.fertilizer);
      qNote.textContent = state.fertilizer === 'none'
        ? T('qualityNote.none')
        : state.process === 'none'
          ? T('qualityNote.avg', {
            avg: fmt(q.avg, 2),
            gold: pct(q.gold),
            iridium: q.iridium > 0 ? T('qualityNote.iridium', { pct: pct(q.iridium) }) : '',
          })
          : T('qualityNote.process');
    }
    const out = $('#dayOut');
    if (out) out.textContent = state.day;
    const day = $('#day');
    if (day && document.activeElement !== day) day.value = state.day;
    const plantDay = $('#plantDay');
    if (plantDay && document.activeElement !== plantDay) plantDay.value = state.plantDay;
    const cb = (id, val) => { const el = $(id); if (el) el.checked = val; };
    cb('#year2', state.year === 2);
    cb('#continueNext', state.continueNext);
    cb('#replant', state.replant);
    cb('#limited', state.includeLimited);
    const land = $('#land');
    if (land && document.activeElement !== land) land.value = state.land;
    const budget = $('#budget');
    if (budget && document.activeElement !== budget) budget.value = state.budget;
    const xpLevel = $('#currentLevel');
    if (xpLevel) xpLevel.value = String(state.farmLevel);
    const seasonNow = $('#seasonNow');
    if (seasonNow) seasonNow.textContent = seasonLabel(state.season);
    syncPerkControls();
    refreshCustomSelects();
  }

  function buildRuler() {
    const r = $('#ruler');
    if (!r) return;
    r.innerHTML = Array.from({ length: 28 }, (_, i) => {
      const d = i + 1;
      return `<span class="${d % 7 === 0 ? 'tick major' : 'tick'}">${d === 1 || d === 7 || d === 14 || d === 21 || d === 28 ? d : ''}</span>`;
    }).join('');
  }

  function revealActiveTab() {
    const nav = $('#sectionNav');
    const activeBtn = nav ? nav.querySelector('.section-tab.is-active') : null;
    if (!nav || !activeBtn) return;
    const navRect = nav.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    if (btnRect.left < navRect.left) nav.scrollLeft -= (navRect.left - btnRect.left) + 10;
    else if (btnRect.right > navRect.right) nav.scrollLeft += (btnRect.right - navRect.right) + 10;
  }

  function setTab(id, opts = {}) {
    const tab = TABS.includes(id) ? id : 'verdict';
    const prevTab = state.tab;
    state.tab = tab;
    TABS.forEach((key) => {
      const sec = document.getElementById(key);
      if (sec) sec.hidden = key !== tab;
    });
    const nav = $('#sectionNav');
    if (nav) {
      nav.querySelectorAll('[data-tab]').forEach((b) => {
        const active = b.dataset.tab === tab;
        b.classList.toggle('is-active', active);
        if (active) b.setAttribute('aria-current', 'page');
        else b.removeAttribute('aria-current');
      });
      revealActiveTab();
    }
    syncSectionPicker();
    const sec = document.getElementById(tab);
    if (sec) {
      sec.classList.remove('is-entering');
      void sec.offsetWidth;
      sec.classList.add('is-entering');
    }
    /* Las pestañas se dibujan al entrar para reflejar cambios de Mi plantación. */
    if (tab === 'xp') renderXP(buildRows());
    else if (tab === 'planting') renderPlanting(buildRows());
    if (prevTab !== tab) track('tab_view', { tab_name: tab });
    if (opts.hash !== false) {
      try {
        const url = new URL(location.href);
        url.hash = tab === 'verdict' ? '' : tab;
        history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
      } catch (e) {
        /* file:// u orígenes que no permiten cambiar la URL: la pestaña igual funciona */
      }
    }
    if (opts.scroll && sec) {
      const picker = $('#sectionPicker');
      const navH = nav && nav.offsetHeight ? nav.offsetHeight : (picker ? picker.offsetHeight : 0);
      const rect = sec.getBoundingClientRect();
      if (rect.top < navH + 4) {
        const y = window.scrollY + rect.top - navH - 8;
        window.scrollTo({ top: Math.max(0, y), behavior: opts.smooth === false ? 'auto' : 'smooth' });
      }
    }
  }

  function onCrop(id) {
    state.selected = id;
    const crop = CROPS.find((c) => c.id === id);
    track('crop_select', { crop_id: id, crop_name: crop ? crop.en : id });
    setTab('charts', { scroll: false });
    renderAll();
    requestAnimationFrame(() => {
      const cal = $('#calendarBlock');
      if (!cal) return;
      const nav = $('#sectionNav');
      const navH = nav ? nav.offsetHeight : 0;
      const y = window.scrollY + cal.getBoundingClientRect().top - navH - 12;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    });
  }

  function setFarmLevel(level, opts = {}) {
    const lv = Math.max(0, Math.min(10, Number(level) || 0));
    state.farmLevel = lv;
    state.currentXp = lv > 0 ? Calc.FARMING_XP[lv - 1] : 0;
    const top = $('#farmLevel');
    if (top) top.value = String(lv);
    const xp = $('#currentLevel');
    if (xp) xp.value = String(lv);
    syncPerkControls();
    if (opts.render !== false) renderAll();
  }

  function updateTargetOptions() {
    const sel = $('#targetLevel');
    if (!sel) return;
    const prev = sel.value || String(state.targetLevel);
    const num = I18N.numberFormat(0);
    sel.innerHTML = Calc.FARMING_XP.map((xp, i) => `<option value="${i + 1}">${i + 1} · ${num.format(xp)} XP</option>`).join('');
    sel.value = prev;
  }

  function applyDocMeta() {
    document.title = T('doc.title');
    const desc = T('doc.description');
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

  function changeLang(next) {
    const prevLang = I18N.lang;
    I18N.setLang(next);
    try { localStorage.setItem('sdv-lang', I18N.lang); } catch (e) { /* sin almacenamiento */ }
    try {
      const url = new URL(location.href);
      url.searchParams.set('lang', I18N.lang);
      history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
    } catch (e) { /* file:// u orígenes restringidos */ }
    if (prevLang !== I18N.lang) track('language_change', { language: I18N.lang, previous_language: prevLang });
    I18N.apply(document);
    applyDocMeta();
    updateTargetOptions();
    syncLangPicker();
    const plantSel = $('#plantCrop');
    if (plantSel) plantSel.dataset.key = '';
    renderAll();
    setTab(state.tab, { hash: false });
  }

  function enhanceSelect(select) {
    if (!select || CUSTOM_SELECTS.has(select)) return;
    const wrap = document.createElement('div');
    wrap.className = 'cselect';
    select.parentNode.insertBefore(wrap, select);
    wrap.appendChild(select);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cselect-btn';
    btn.setAttribute('aria-haspopup', 'listbox');
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<span class="cselect-label"></span><span class="cselect-caret" aria-hidden="true"></span>';

    const list = document.createElement('ul');
    list.className = 'cselect-list';
    list.setAttribute('role', 'listbox');
    list.hidden = true;
    wrap.appendChild(btn);
    wrap.appendChild(list);

    const sync = () => {
      const sig = [...select.options].map((o) => o.value + ':' + o.textContent).join('|');
      if (list.dataset.sig !== sig) {
        list.innerHTML = '';
        [...select.options].forEach((opt) => {
          const li = document.createElement('li');
          li.setAttribute('role', 'option');
          li.tabIndex = -1;
          li.dataset.value = opt.value;
          li.textContent = opt.textContent;
          list.appendChild(li);
        });
        list.dataset.sig = sig;
      }
      const current = select.options[select.selectedIndex];
      btn.querySelector('.cselect-label').textContent = current ? current.textContent : '';
      btn.setAttribute('aria-label', current ? current.textContent : '');
      [...list.children].forEach((li) => {
        li.setAttribute('aria-selected', li.dataset.value === select.value ? 'true' : 'false');
      });
    };

    const close = (focus) => {
      if (list.hidden) return;
      list.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
      wrap.closest('.lp-inputs')?.classList.remove('cselect-open');
      if (focus) btn.focus({ preventScroll: true });
    };

    const open = (direction) => {
      list.hidden = false;
      btn.setAttribute('aria-expanded', 'true');
      wrap.closest('.lp-inputs')?.classList.add('cselect-open');
      const rect = btn.getBoundingClientRect();
      list.classList.toggle('is-up', rect.bottom + 320 > window.innerHeight && rect.top > 320);
      const options = [...list.children];
      if (!options.length) return;
      const index = Math.max(0, options.findIndex((li) => li.dataset.value === select.value));
      const target = direction < 0 ? options[options.length - 1] : options[index];
      target.focus({ preventScroll: true });
    };

    const choose = (li) => {
      if (!li) return;
      select.value = li.dataset.value;
      select.dispatchEvent(new Event('input', { bubbles: true }));
      select.dispatchEvent(new Event('change', { bubbles: true }));
      sync();
      close(true);
    };

    btn.addEventListener('click', () => {
      if (list.hidden) open(0);
      else close();
    });
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        open(e.key === 'ArrowDown' ? 1 : -1);
      }
    });
    list.addEventListener('click', (e) => choose(e.target.closest('li')));
    list.addEventListener('keydown', (e) => {
      const options = [...list.children];
      const index = options.indexOf(document.activeElement);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const step = e.key === 'ArrowDown' ? 1 : -1;
        options[(index + step + options.length) % options.length].focus({ preventScroll: true });
      } else if (e.key === 'Home' || e.key === 'End') {
        e.preventDefault();
        options[e.key === 'Home' ? 0 : options.length - 1].focus({ preventScroll: true });
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        choose(options[index]);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        close(true);
      } else if (e.key === 'Tab') {
        close();
      }
    });
    document.addEventListener('click', (e) => {
      if (!wrap.contains(e.target)) close();
    });
    select.addEventListener('change', sync);
    new MutationObserver(sync).observe(select, { childList: true, subtree: true, characterData: true });
    CUSTOM_SELECTS.set(select, { sync });
    sync();
  }

  function initCustomSelects() {
    document.querySelectorAll('select').forEach(enhanceSelect);
  }

  function refreshCustomSelects() {
    CUSTOM_SELECTS.forEach(({ sync }) => sync());
  }

  function syncSectionPicker() {
    const btn = $('#sectionPickerBtn');
    const list = $('#sectionPickerList');
    if (!btn || !list) return;
    const active = document.querySelector('#sectionNav [data-tab].is-active');
    const num = active?.querySelector('.tab-num')?.textContent.trim() || '';
    const name = active?.querySelector('[data-i18n]')?.textContent.trim() || '';
    const numEl = $('#sectionPickerNum');
    const nameEl = $('#sectionPickerName');
    if (numEl) numEl.textContent = num;
    if (nameEl) nameEl.textContent = name;
    btn.setAttribute('aria-label', `${T('aria.sections')}: ${num} ${name}`.trim());
    list.querySelectorAll('[data-section]').forEach((li) => {
      li.setAttribute('aria-selected', li.dataset.section === state.tab ? 'true' : 'false');
    });
  }

  function closeSectionMenu(focus) {
    const btn = $('#sectionPickerBtn');
    const list = $('#sectionPickerList');
    if (!btn || !list || list.hidden) return;
    list.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    if (focus) btn.focus({ preventScroll: true });
  }

  function openSectionMenu(direction) {
    const btn = $('#sectionPickerBtn');
    const list = $('#sectionPickerList');
    if (!btn || !list) return;
    list.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    const options = [...list.querySelectorAll('[data-section]')];
    if (!options.length) return;
    if (direction === 0) {
      const current = options.find((o) => o.dataset.section === state.tab) || options[0];
      current.focus({ preventScroll: true });
    } else if (direction > 0) {
      const i = options.findIndex((o) => o.dataset.section === state.tab);
      (options[i + 1] || options[0]).focus({ preventScroll: true });
    } else {
      options[options.length - 1].focus({ preventScroll: true });
    }
  }

  function initSectionPicker() {
    const btn = $('#sectionPickerBtn');
    const list = $('#sectionPickerList');
    if (!btn || !list) return;
    btn.addEventListener('click', () => {
      if (list.hidden) openSectionMenu(0);
      else closeSectionMenu();
    });
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        openSectionMenu(e.key === 'ArrowDown' ? 1 : -1);
      }
    });
    list.addEventListener('click', (e) => {
      const item = e.target.closest('[data-section]');
      if (!item) return;
      setTab(item.dataset.section, { scroll: true });
      closeSectionMenu(true);
    });
    list.addEventListener('keydown', (e) => {
      const options = [...list.querySelectorAll('[data-section]')];
      const index = options.indexOf(document.activeElement);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const step = e.key === 'ArrowDown' ? 1 : -1;
        options[(index + step + options.length) % options.length].focus({ preventScroll: true });
      } else if (e.key === 'Home' || e.key === 'End') {
        e.preventDefault();
        options[e.key === 'Home' ? 0 : options.length - 1].focus({ preventScroll: true });
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const item = options[index];
        if (!item) return;
        setTab(item.dataset.section, { scroll: true });
        closeSectionMenu(true);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closeSectionMenu(true);
      } else if (e.key === 'Tab') {
        closeSectionMenu();
      }
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('#sectionPicker')) closeSectionMenu();
    });
    syncSectionPicker();
  }

  function syncLangPicker() {
    const btn = $('#langButton');
    const list = $('#langList');
    if (!btn) return;
    const flag = $('#langCurrentFlag');
    if (flag) flag.src = `../assets/flags/${I18N.lang}.png`;
    btn.setAttribute('aria-label', `${T('label.lang')}: ${I18N.langName(I18N.lang)}`);
    if (list) {
      list.querySelectorAll('.lang-option').forEach((li) => {
        li.setAttribute('aria-selected', li.dataset.lang === I18N.lang ? 'true' : 'false');
      });
    }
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
    const options = [...list.querySelectorAll('.lang-option')];
    if (!options.length) return;
    if (direction === 0) {
      const current = options.find((o) => o.dataset.lang === I18N.lang) || options[0];
      current.focus({ preventScroll: true });
    } else if (direction > 0) {
      const i = options.findIndex((o) => o.dataset.lang === I18N.lang);
      (options[i + 1] || options[0]).focus({ preventScroll: true });
    } else {
      options[options.length - 1].focus({ preventScroll: true });
    }
  }

  function initLangMenu() {
    const btn = $('#langButton');
    const list = $('#langList');
    if (!btn || !list) return;
    btn.addEventListener('click', () => {
      if (list.hidden) openLangMenu(0);
      else closeLangMenu();
    });
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        openLangMenu(e.key === 'ArrowDown' ? 1 : -1);
      }
    });
    list.addEventListener('click', (e) => {
      const option = e.target.closest('.lang-option');
      if (!option) return;
      changeLang(option.dataset.lang);
      closeLangMenu(true);
    });
    list.addEventListener('keydown', (e) => {
      const options = [...list.querySelectorAll('.lang-option')];
      const index = options.indexOf(document.activeElement);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const step = e.key === 'ArrowDown' ? 1 : -1;
        options[(index + step + options.length) % options.length].focus({ preventScroll: true });
      } else if (e.key === 'Home' || e.key === 'End') {
        e.preventDefault();
        options[e.key === 'Home' ? 0 : options.length - 1].focus({ preventScroll: true });
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const option = options[index];
        if (!option) return;
        changeLang(option.dataset.lang);
        closeLangMenu(true);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closeLangMenu(true);
      } else if (e.key === 'Tab') {
        closeLangMenu();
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

  function init() {
    buildRuler();
    I18N.apply(document);
    applyDocMeta();
    updateTargetOptions();
    initLangMenu();
    initSectionPicker();
    initCustomSelects();
    document.querySelectorAll('#sectionNav [data-tab]').forEach((b) => {
      b.addEventListener('click', () => setTab(b.dataset.tab, { scroll: true }));
    });
    window.addEventListener('hashchange', () => {
      const h = (location.hash || '').replace(/^#/, '');
      setTab(TABS.includes(h) ? h : 'verdict', { scroll: true, hash: false });
    });
    window.addEventListener('load', revealActiveTab);
    window.addEventListener('resize', revealActiveTab);
    document.querySelectorAll('[data-season]').forEach((b) => {
      b.addEventListener('click', () => {
        state.season = b.dataset.season;
        state.selected = null;
        renderAll();
      });
    });
    document.querySelectorAll('[data-metric]').forEach((b) => {
      b.addEventListener('click', () => {
        state.metric = b.dataset.metric;
        renderAll();
      });
    });
    document.querySelectorAll('[data-process]').forEach((b) => {
      b.addEventListener('click', () => {
        state.process = b.dataset.process;
        track('process_change', { mode: state.process });
        renderAll();
      });
    });
    document.querySelectorAll('[data-fert]').forEach((b) => {
      b.addEventListener('click', () => {
        state.fertilizer = b.dataset.fert;
        track('fertilizer_change', { fertilizer: state.fertilizer, farm_level: state.farmLevel });
        renderAll();
      });
    });
    $('#farmLevel').addEventListener('input', (e) => setFarmLevel(e.target.value));
    $('#targetLevel').addEventListener('input', (e) => {
      state.targetLevel = Math.max(1, Math.min(10, Number(e.target.value) || 10));
      renderXP(buildRows());
      renderPlanting(buildRows());
    });
    $('#plantForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const sel = $('#plantCrop');
      const qty = $('#plantQty');
      addPlanting(sel.value, qty.value, state.plantDay);
    });
    $('#plantDay').addEventListener('input', (e) => {
      state.plantDay = Math.max(1, Math.min(28, Number(e.target.value) || 1));
    });
    $('#plantDemo').addEventListener('click', () => {
      const rows = buildRows();
      const id = rows.some((r) => r.crop.id === state.selected) ? state.selected : rows[0]?.crop.id;
      addPlanting(id, 100, state.plantDay);
    });
    $('#plantClear').addEventListener('click', () => {
      state.planting = [];
      renderPlanting(buildRows());
    });
    document.querySelectorAll('[data-plant-mode]').forEach((b) => {
      b.addEventListener('click', () => {
        state.plantMode = b.dataset.plantMode;
        renderPlanting(buildRows());
      });
    });
    $('#plantingResults').addEventListener('change', (e) => {
      const qtyInput = e.target.closest('[data-plant-qty]');
      if (qtyInput) {
        const item = state.planting.find((p) => p.uid === qtyInput.dataset.plantQty);
        if (!item) return;
        item.qty = Math.max(1, Math.min(99999, Math.floor(Number(qtyInput.value) || 1)));
        renderPlanting(buildRows());
        return;
      }
      const dayInput = e.target.closest('[data-plant-day]');
      if (!dayInput) return;
      const item = state.planting.find((p) => p.uid === dayInput.dataset.plantDay);
      if (!item) return;
      item.day = Math.max(1, Math.min(28, Math.floor(Number(dayInput.value) || 1)));
      renderPlanting(buildRows());
    });
    $('#plantingResults').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-plant-remove]');
      if (!btn) return;
      state.planting = state.planting.filter((p) => p.uid !== btn.dataset.plantRemove);
      renderPlanting(buildRows());
    });
    $('#day').addEventListener('input', (e) => {
      const oldDay = state.day;
      state.day = Math.max(1, Math.min(28, Number(e.target.value) || 1));
      if (state.plantDay === oldDay) state.plantDay = state.day;
      state.selected = null;
      renderAll();
    });
    $('#year2').addEventListener('change', (e) => { state.year = e.target.checked ? 2 : 1; state.selected = null; renderAll(); });
    $('#continueNext').addEventListener('change', (e) => { state.continueNext = e.target.checked; state.selected = null; renderAll(); });
    $('#replant').addEventListener('change', (e) => { state.replant = e.target.checked; renderAll(); });
    $('#limited').addEventListener('change', (e) => { state.includeLimited = e.target.checked; state.selected = null; renderAll(); });
    $('#land').addEventListener('input', (e) => {
      state.land = Math.max(1, Math.min(500, Number(e.target.value) || 1));
      renderLP(buildRows().filter((r) => r.eligible && r.plan.harvests > 0), false);
      renderXP(buildRows());
    });
    $('#budget').addEventListener('input', (e) => { state.budget = Math.max(0, Math.min(200000, Number(e.target.value) || 0)); renderLP(buildRows().filter((r) => r.eligible && r.plan.harvests > 0), false); });
    const currentLevel = $('#currentLevel');
    if (currentLevel) currentLevel.addEventListener('change', (e) => setFarmLevel(e.target.value));
    $('#perkTiller').addEventListener('change', (e) => {
      state.tiller = e.target.checked;
      if (!state.tiller) state.artisan = false;
      renderAll();
    });
    $('#perkArtisan').addEventListener('change', (e) => {
      state.artisan = e.target.checked;
      if (state.artisan) state.tiller = true;
      renderAll();
    });
    document.querySelectorAll('[data-preset]').forEach((b) => {
      b.addEventListener('click', () => {
        const [l, g] = b.dataset.preset.split(',').map(Number);
        state.land = l; state.budget = g;
        updateHeader();
        renderLP(buildRows().filter((r) => r.eligible && r.plan.harvests > 0), false);
        renderXP(buildRows());
      });
    });
    $('#search').addEventListener('input', (e) => { state.search = e.target.value; renderTable(buildRows()); });
    document.addEventListener('click', (e) => {
      const row = e.target.closest('[data-crop]');
      if (row) { onCrop(row.dataset.crop); return; }
      const th = e.target.closest('th[data-sort]');
      if (th) {
        const k = th.dataset.sort;
        if (state.sort === k) state.sortDir = state.sortDir === 'desc' ? 'asc' : 'desc';
        else { state.sort = k; state.sortDir = 'desc'; }
        renderTable(buildRows());
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const row = e.target.closest('[data-crop]');
      if (row) { e.preventDefault(); onCrop(row.dataset.crop); }
    });
    renderAll();
    setTab(state.tab, { scroll: false });
    if (state.tabExplicit) {
      requestAnimationFrame(() => {
        const sec = document.getElementById(state.tab);
        if (!sec) return;
        const nav = $('#sectionNav');
        const navH = nav ? nav.offsetHeight : 0;
        const y = window.scrollY + sec.getBoundingClientRect().top - navH - 8;
        window.scrollTo({ top: Math.max(0, y), behavior: 'auto' });
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
