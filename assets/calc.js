/* Cálculos de temporada, calendario y programación lineal. */
const Calc = (() => {
  const OFFSET = { spring: 0, summer: 28, fall: 56, winter: 84 };
  const ORDER = ['spring', 'summer', 'fall', 'winter'];
  const EPS = 1e-9;

  /* XP total acumulada para cada nivel de Farming (0 → 10).
     Fuente: wiki Skills / Farming; 15.000 XP para nivel 10. */
  const FARMING_XP = [100, 380, 770, 1300, 2150, 3300, 4800, 6900, 10000, 15000];
  function farmingLevel(xp) {
    const v = Math.max(0, Number(xp) || 0);
    let lvl = 0;
    for (let i = 0; i < FARMING_XP.length; i++) if (v >= FARMING_XP[i]) lvl = i + 1;
    return lvl;
  }

  /* Procesado: barril (keg) y encurtidora (preserves jar).
     Precios y tiempos: wiki de Stardew Valley 1.6 (Keg / Preserves Jar).
     Se usa el precio base del cultivo: la calidad no cambia el producto. */
  const PROCESS = {
    none: { es: 'Sin procesar', short: 'crudo' },
    keg: { es: 'Barril', short: 'barril' },
    jar: { es: 'Encurtidora', short: 'encurtidora' },
  };
  const PROCESS_TIME = {
    wine: 10000, juice: 6000, beer: 1750, paleAle: 2250, coffee: 120, tea: 180, jar: 4000,
  };
  const PROCESS_EXCLUDE = new Set(['sweet-gem-berry']);

  /* Fertilizante y calidad. La fórmula sale del código de Crop.cs (1.6):
     oro = 0,2·(nivel/10) + 0,2·nivelFert·((nivel+2)/12) + 0,01
     Delujo puede dar iridio (mitad de la probabilidad de oro) y garantiza plata.
     Precios: básico 100g, calidad 150g, delujo 250g (Pierre año 2). */
  const FERT = {
    none: { key: 'none', es: 'Sin fertilizante', short: 'ninguno', level: 0, cost: 0 },
    basic: { key: 'basic', es: 'Fertilizante básico', short: 'básico', level: 1, cost: 100 },
    quality: { key: 'quality', es: 'Fertilizante de calidad', short: 'calidad', level: 2, cost: 150 },
    deluxe: { key: 'deluxe', es: 'Fertilizante delujo', short: 'delujo', level: 3, cost: 250 },
  };
  const QUALITY_MULT = { regular: 1, silver: 1.25, gold: 1.5, iridium: 2 };

  function qualityChances(farmLevel = 10, fertKey = 'none') {
    const fert = FERT[fertKey] || FERT.none;
    const level = Math.max(0, Math.min(10, Number(farmLevel) || 0));
    if (!fert.level) {
      /* La wiki calcula oro/día con precio base. Sin fertilizante no modelo
         la calidad natural para que el número coincida con sus tablas. */
      return { regular: 1, silver: 0, gold: 0, iridium: 0, avg: 1, fert };
    }
    const g = 0.2 * (level / 10) + 0.2 * fert.level * ((level + 2) / 12) + 0.01;
    const s = Math.min(0.75, 2 * g);
    let iridium = 0, gold = 0, silver = 0, regular = 0;
    if (fert.level >= 3) {
      iridium = g / 2;
      gold = (1 - iridium) * g;
      silver = 1 - iridium - gold;
    } else {
      gold = g;
      silver = (1 - g) * s;
      regular = 1 - gold - silver;
    }
    return {
      regular, silver, gold, iridium,
      avg: regular * QUALITY_MULT.regular + silver * QUALITY_MULT.silver
        + gold * QUALITY_MULT.gold + iridium * QUALITY_MULT.iridium,
      fert,
    };
  }

  const PROCESS_SPECIAL = {
    'coffee-bean': {
      keg: { product: 'Café', price: 30, inputCount: 5, time: PROCESS_TIME.coffee, formula: '5 granos → 1 café de 150g' },
    },
    'tea-leaves': {
      keg: { product: 'Té verde', price: 100, inputCount: 1, time: PROCESS_TIME.tea, formula: '1 hoja → 100g' },
    },
    wheat: {
      keg: { product: 'Cerveza', price: 200, inputCount: 1, time: PROCESS_TIME.beer, formula: '1 trigo → 200g' },
    },
    hops: {
      keg: { product: 'Cerveza pálida', price: 300, inputCount: 1, time: PROCESS_TIME.paleAle, formula: '1 lúpulo → 300g' },
    },
  };

  function processInfo(crop, mode = 'none') {
    if (!mode || mode === 'none') return null;
    if (crop.kind === 'flower' || PROCESS_EXCLUDE.has(crop.id)) return null;
    const special = PROCESS_SPECIAL[crop.id]?.[mode];
    if (special) return { ...special, mode, timeDays: special.time / 1600 };
    if (mode === 'keg') {
      if (crop.kind === 'fruit') {
        return {
          mode, product: 'Vino', price: Math.floor(crop.sell * 3), inputCount: 1,
          time: PROCESS_TIME.wine, timeDays: PROCESS_TIME.wine / 1600, formula: '3 × venta base',
        };
      }
      if (crop.kind === 'vegetable') {
        return {
          mode, product: 'Zumo', price: Math.floor(crop.sell * 2.25), inputCount: 1,
          time: PROCESS_TIME.juice, timeDays: PROCESS_TIME.juice / 1600, formula: '2,25 × venta base',
        };
      }
    }
    if (mode === 'jar') {
      if (crop.kind === 'fruit') {
        return {
          mode, product: 'Gelatina', price: crop.sell * 2 + 50, inputCount: 1,
          time: PROCESS_TIME.jar, timeDays: PROCESS_TIME.jar / 1600, formula: '2 × venta base + 50',
        };
      }
      if (crop.kind === 'vegetable') {
        return {
          mode, product: 'Encurtidos', price: crop.sell * 2 + 50, inputCount: 1,
          time: PROCESS_TIME.jar, timeDays: PROCESS_TIME.jar / 1600, formula: '2 × venta base + 50',
        };
      }
    }
    return null;
  }

  const unitPrice = (crop, mode = 'none') => processInfo(crop, mode)?.price ?? crop.sell;

  const seasonOf = (g) => {
    if (g < 1 || g > 112) return null;
    return ORDER[Math.floor((g - 1) / 28)] || null;
  };
  const dayOf = (g) => ((g - 1) % 28) + 1;

  function horizon(crop, season, day, opts = {}) {
    if (!crop.seasons.includes(season)) return null;
    let endSeason = season;
    if (opts.continueNext) {
      const idx = ORDER.indexOf(season);
      for (let i = idx; i < ORDER.length; i++) {
        if (crop.seasons.includes(ORDER[i])) endSeason = ORDER[i];
        else break;
      }
    }
    return {
      start: OFFSET[season] + day,
      end: OFFSET[endSeason] + 28,
      endSeason,
      span: OFFSET[endSeason] + 28 - (OFFSET[season] + day) + 1,
    };
  }

  const allowed = (crop, g) => {
    const s = seasonOf(g);
    return !!s && crop.seasons.includes(s);
  };

  function emptyPlan() {
    return {
      harvests: 0, plantings: 0, seedCost: 0, fertCost: 0, cost: 0,
      revenue: 0, profit: 0, xpTotal: 0,
      harvestDays: [], plantDays: [], span: 0, endSeason: null, start: null, end: null,
      canHarvest: false, cycle: null, special: false, unitPrice: 0, process: null,
      rawRevenue: 0, rawProfit: 0, quality: null, qualityMultiplier: 1,
    };
  }

  function teaPlan(crop, season, day, opts) {
    const h = horizon(crop, season, day, { continueNext: false });
    if (!h) return emptyPlan();
    const seasonStart = OFFSET[season] + 1;
    const seasonEnd = OFFSET[season] + 28;
    if (!crop.seasons.includes(season)) return emptyPlan();
    const mature = h.start + crop.growth;
    const first = Math.max(seasonStart + 21, mature);
    const harvestDays = [];
    for (let d = first; d <= seasonEnd; d++) harvestDays.push(d);
    const harvests = harvestDays.length;
    const seedCost = harvests > 0 ? crop.seed.cost : 0;
    const proc = processInfo(crop, opts.process);
    const artisan = opts.artisan ? 1.4 : 1;
    const tiller = opts.tiller ? 1.1 : 1;
    if (proc) proc.price = proc.price * artisan;
    const unit = proc ? proc.price : crop.sell * tiller;
    const cost = seedCost;
    return {
      harvests, plantings: harvests > 0 ? 1 : 0, seedCost, fertCost: 0, cost,
      revenue: harvests * unit, profit: harvests * unit - cost,
      rawRevenue: harvests * crop.sell * tiller, rawProfit: harvests * crop.sell * tiller - cost,
      xpTotal: 0, harvestDays, plantDays: harvests > 0 ? [h.start] : [],
      span: h.span, endSeason: season, start: h.start, end: seasonEnd,
      canHarvest: harvests > 0, cycle: null, special: 'tea',
      unitPrice: unit, process: proc,
      quality: null, qualityMultiplier: 1,
    };
  }

  function simulate(crop, season, day, opts = {}) {
    if (crop.special === 'tea') return teaPlan(crop, season, day, opts);
    const h = horizon(crop, season, day, opts);
    if (!h) return emptyPlan();
    const start = h.start;
    const end = h.end;
    const harvestDays = [];
    const plantDays = [];
    let plantings = 0;
    let seedCost = 0;
    const quality = qualityChances(opts.farmLevel ?? 10, opts.fertilizer ?? 'none');
    const processed = !!(opts.process && opts.process !== 'none');
    const proc = processInfo(crop, opts.process);
    const artisan = opts.artisan ? 1.4 : 1;
    const tiller = opts.tiller ? 1.1 : 1;
    if (proc) proc.price = proc.price * artisan;
    const baseUnit = proc ? proc.price : crop.sell;
    const unit = processed ? baseUnit : crop.sell * quality.avg * tiller;

    if (crop.regrow > 0) {
      const first = start + crop.growth;
      if (first <= end && allowed(crop, first)) {
        plantings = 1;
        seedCost = crop.seed.cost;
        for (let d = first; d <= end; d += crop.regrow) {
          if (!allowed(crop, d)) break;
          harvestDays.push(d);
        }
        if (harvestDays.length === 0) { plantings = 0; seedCost = 0; }
      }
    } else {
      let p = start;
      let guard = 0;
      while (p + crop.growth <= end && guard++ < 120) {
        const hd = p + crop.growth;
        if (!allowed(crop, p) || !allowed(crop, hd)) break;
        plantings++;
        seedCost += crop.seed.cost;
        plantDays.push(p);
        harvestDays.push(hd);
        if (!opts.replant) break;
        p = hd;
      }
    }

    const harvests = harvestDays.length;
    const applications = crop.regrow > 0 ? (plantings > 0 ? 1 : 0) : plantings;
    const fertCost = quality.fert.cost * applications;
    const cost = seedCost + fertCost;
    const revenue = harvests * crop.yield * unit;
    const rawRevenue = harvests * crop.yield * crop.sell * quality.avg * tiller;
    const profit = revenue - cost;
    const xpTotal = harvests * crop.xp;
    const cycle = makeCycle(crop, harvests, cost, unit);
    return {
      harvests, plantings, seedCost, fertCost, cost, revenue, profit, xpTotal,
      rawRevenue, rawProfit: rawRevenue - cost,
      harvestDays, plantDays, span: h.span, endSeason: h.endSeason,
      start, end, canHarvest: harvests > 0, cycle, special: false,
      unitPrice: unit, process: proc, quality, qualityMultiplier: quality.avg,
    };
  }

  function makeCycle(crop, harvests, cost, sellPrice = crop.sell) {
    if (harvests <= 0) return null;
    if (crop.regrow > 0) {
      const days = crop.growth + (harvests - 1) * crop.regrow;
      const profit = harvests * crop.yield * sellPrice - cost;
      return {
        days, harvests,
        profit,
        xp: harvests * crop.xp,
        goldPerDay: profit / days,
        xpPerDay: (harvests * crop.xp) / days,
      };
    }
    const profit = crop.yield * sellPrice - cost;
    return {
      days: crop.growth,
      harvests: 1,
      profit,
      xp: crop.xp,
      goldPerDay: profit / crop.growth,
      xpPerDay: crop.xp / crop.growth,
    };
  }

  function isPlantable(crop, season, day, opts) {
    if (!crop.seasons.includes(season)) return false;
    if (crop.place === 'greenhouse') return false;
    if (crop.special) return false;
    if (crop.seed.year === 2 && opts.year === 1) return false;
    if (crop.seed.dayFrom && day < crop.seed.dayFrom) return false;
    return true;
  }

  function isEligible(crop, season, day, opts) {
    if (!isPlantable(crop, season, day, opts)) return false;
    if (opts.includeLimited) return true;
    return !!crop.seed.buyable && !crop.seed.limited;
  }

  /* Simplex primal: max c·x  s.a. A x <= b, x >= 0.  Bland para evitar ciclos. */
  function solveLP(items, land, budget, objective) {
    const n = items.length;
    const m = 2;
    if (n === 0) {
      return { x: [], objective: 0, duals: [0, 0], slacks: [land, budget], basis: [n, n + 1], tableau: [], items };
    }
    const c = items.map((it) => (objective === 'gold' ? it.profit : it.xp));
    const A = [
      items.map(() => 1),
      items.map((it) => it.cost),
    ];
    const b = [land, budget];
    const cols = n + m + 1;
    const T = Array.from({ length: m + 1 }, () => Array(cols).fill(0));
    for (let i = 0; i < m; i++) {
      for (let j = 0; j < n; j++) T[i][j] = A[i][j];
      T[i][n + i] = 1;
      T[i][cols - 1] = b[i];
    }
    for (let j = 0; j < n; j++) T[m][j] = -c[j];
    const basis = [n, n + 1];

    for (let iter = 0; iter < 400; iter++) {
      let enter = -1;
      for (let j = 0; j < n + m; j++) {
        if (T[m][j] < -1e-9) { enter = j; break; }
      }
      if (enter < 0) break;
      let leave = -1;
      let best = Infinity;
      for (let i = 0; i < m; i++) {
        const a = T[i][enter];
        if (a > 1e-9) {
          const ratio = T[i][cols - 1] / a;
          if (ratio < best - 1e-10 || (Math.abs(ratio - best) <= 1e-10 && (leave < 0 || basis[i] < basis[leave]))) {
            best = ratio;
            leave = i;
          }
        }
      }
      if (leave < 0) break; // no acotado; la restricción de tierra lo evita
      const piv = T[leave][enter];
      for (let j = 0; j < cols; j++) T[leave][j] /= piv;
      for (let i = 0; i <= m; i++) {
        if (i === leave) continue;
        const factor = T[i][enter];
        if (Math.abs(factor) < 1e-14) continue;
        for (let j = 0; j < cols; j++) T[i][j] -= factor * T[leave][j];
      }
      basis[leave] = enter;
    }

    const x = Array(n).fill(0);
    for (let i = 0; i < m; i++) {
      if (basis[i] < n) x[basis[i]] = Math.max(0, T[i][cols - 1]);
    }
    const slacks = [0, 0];
    for (let i = 0; i < m; i++) {
      if (basis[i] >= n && basis[i] < n + m) slacks[basis[i] - n] = Math.max(0, T[i][cols - 1]);
    }
    return {
      x,
      objective: T[m][cols - 1],
      duals: [Math.max(0, T[m][n]), Math.max(0, T[m][n + 1])],
      slacks,
      basis: basis.slice(),
      tableau: T,
      items,
      n,
      m,
    };
  }

  function integerPlan(items, lp, land, budget, objective) {
    const x = lp.x.map((v) => Math.max(0, Math.floor(v + 1e-7)));
    let usedLand = x.reduce((a, v) => a + v, 0);
    let usedBudget = x.reduce((a, v, i) => a + v * items[i].cost, 0);
    const coef = (it) => (objective === 'gold' ? it.profit : it.xp);
    const order = items.map((_, i) => i)
      .filter((i) => coef(items[i]) > 0)
      .sort((a, b) => {
        const va = coef(items[a]);
        const vb = coef(items[b]);
        if (Math.abs(va - vb) > 1e-9) return vb - va;
        return items[a].cost - items[b].cost;
      });
    for (const i of order) {
      const cost = items[i].cost;
      let can = land - usedLand;
      if (cost > 0) can = Math.min(can, Math.floor((budget - usedBudget) / cost + 1e-9));
      if (can > 0) {
        x[i] += can;
        usedLand += can;
        usedBudget += can * cost;
      }
    }
    const value = x.reduce((a, v, i) => a + v * coef(items[i]), 0);
    return {
      x,
      value,
      usedLand,
      usedBudget,
      alloc: items.map((it, i) => ({ it, tiles: x[i] })).filter((a) => a.tiles > 1e-9)
        .sort((a, b) => b.tiles - a.tiles),
      lpValue: lp.objective,
    };
  }

  /* LP con una sola restricción: solo oro, sin tope de parcelas.
     max Σ πᵢxᵢ  s.a. Σ cᵢxᵢ ≤ B.  La solución fraccionaria pone todo en el
     cultivo con mejor πᵢ/cᵢ; el plan entero mezcla para no dejar oro muerto. */
  function solveBudgetLP(items, budget, objective = 'gold') {
    const B = Math.max(0, Number(budget) || 0);
    const coef = (it) => (objective === 'gold' ? it.profit : it.xp);
    const x = items.map(() => 0);
    const ranked = items.map((it, i) => ({ it, i, cost: it.cost, c: coef(it) }))
      .filter((o) => o.cost > 1e-9 && o.c > 0)
      .sort((a, b) => (b.c / b.cost) - (a.c / a.cost) || b.c - a.c);
    let usedBudget = 0;
    if (ranked.length && B > 0) {
      const top = ranked[0];
      const q = B / top.cost;
      x[top.i] = q;
      usedBudget = q * top.cost;
    }
    return {
      x,
      objective: x.reduce((a, v, i) => a + v * coef(items[i]), 0),
      usedBudget,
      items,
      ranked: ranked.map((o) => ({ ...o, ratio: o.c / o.cost })),
    };
  }

  /* Mochila entera exacta (presupuesto máximo 200.000g): maximiza la ganancia
     con costes enteros. Devuelve cuántas parcelas de cada cultivo comprar. */
  function integerBudgetPlan(items, budget) {
    const B = Math.max(0, Math.floor(Number(budget) || 0));
    const usable = items.map((it, i) => ({ it, i, cost: it.cost, profit: it.profit }))
      .filter((o) => o.cost > 0 && o.profit > 0 && o.cost <= B);
    const x = items.map(() => 0);
    if (!usable.length || B <= 0) {
      return { x, value: 0, usedBudget: 0, usedLand: 0, alloc: [], lpValue: 0 };
    }
    const dp = new Float64Array(B + 1);
    const pick = new Int16Array(B + 1);
    pick.fill(-1);
    for (let b = 1; b <= B; b++) {
      let best = dp[b - 1];
      let bestItem = -1;
      for (const o of usable) {
        if (o.cost <= b) {
          const v = dp[b - o.cost] + o.profit;
          if (v > best + 1e-9) {
            best = v;
            bestItem = o.i;
          }
        }
      }
      dp[b] = best;
      pick[b] = bestItem;
    }
    let b = B;
    while (b > 0) {
      const i = pick[b];
      if (i >= 0) {
        x[i]++;
        b -= items[i].cost;
      } else {
        b--;
      }
    }
    const usedBudget = x.reduce((a, v, i) => a + v * items[i].cost, 0);
    const usedLand = x.reduce((a, v) => a + v, 0);
    return {
      x,
      value: x.reduce((a, v, i) => a + v * items[i].profit, 0),
      usedBudget,
      usedLand,
      alloc: items.map((it, i) => ({ it, tiles: x[i] }))
        .filter((a) => a.tiles > 0)
        .sort((a, b) => b.tiles * b.it.profit - a.tiles * a.it.profit),
    };
  }

  return {
    ORDER, OFFSET, PROCESS, PROCESS_TIME, FERT, QUALITY_MULT, FARMING_XP,
    farmingLevel, qualityChances, seasonOf, dayOf, horizon, simulate, makeCycle,
    processInfo, unitPrice, isPlantable, isEligible,
    solveLP, integerPlan, solveBudgetLP, integerBudgetPlan,
  };
})();

if (typeof module !== 'undefined') module.exports = Calc;
