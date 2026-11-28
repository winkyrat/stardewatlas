const { CROPS } = require('../assets/data.js');
const Calc = require('../assets/calc.js');

let fail = 0;
const check = (label, got, want) => {
  const ok = got === want;
  if (!ok) { fail++; console.log('MISMATCH', label, 'got', got, 'want', want); }
};
const near = (label, got, want, tol = 1e-6) => {
  const ok = Math.abs(got - want) <= tol;
  if (!ok) { fail++; console.log('MISMATCH', label, 'got', got, 'want', want); }
};

/* ---------- Calidad: probabilidades de la wiki ---------- */
const chanceTable = {
  none: { 0: [100, 0, 0, 0], 5: [100, 0, 0, 0], 10: [100, 0, 0, 0] },
  basic: { 0: [87.4, 8.3, 4.3, 0], 5: [42.3, 35.1, 22.7, 0], 10: [14.7, 44.3, 41, 0] },
  quality: { 0: [78.2, 14.2, 7.7, 0], 5: [20.6, 45.1, 34.3, 0], 10: [9.7, 29.2, 61, 0] },
  deluxe: { 0: [0, 84.1, 10.4, 5.5], 5: [0, 41.6, 35.4, 23], 10: [0, 11.3, 48.2, 40.5] },
};
for (const [fert, levels] of Object.entries(chanceTable)) {
  for (const [level, want] of Object.entries(levels)) {
    const q = Calc.qualityChances(Number(level), fert);
    near(`${fert} Nv${level} suma`, q.regular + q.silver + q.gold + q.iridium, 1);
    near(`${fert} Nv${level} normal`, q.regular * 100, want[0], 0.05);
    near(`${fert} Nv${level} plata`, q.silver * 100, want[1], 0.05);
    near(`${fert} Nv${level} oro`, q.gold * 100, want[2], 0.05);
    near(`${fert} Nv${level} iridio`, q.iridium * 100, want[3], 0.05);
    near(
      `${fert} Nv${level} venta media`,
      q.avg,
      q.regular + q.silver * 1.25 + q.gold * 1.5 + q.iridium * 2,
    );
  }
}
near('sin fertilizante no cambia la venta', Calc.qualityChances(10, 'none').avg, 1);

/* ---------- Coste del fertilizante en la simulación ---------- */
const base = { year: 2, continueNext: true, replant: true, includeLimited: true, farmLevel: 10 };
const strawberry = CROPS.find((c) => c.id === 'strawberry');
const potato = CROPS.find((c) => c.id === 'potato');
const gem = CROPS.find((c) => c.id === 'sweet-gem-berry');

const sRaw = Calc.simulate(strawberry, 'spring', 1, { ...base, process: 'none', fertilizer: 'deluxe' });
check('fresa pagó fertilizante una vez', sRaw.fertCost, 250);
check('fresa coste = semilla + fert', sRaw.cost, sRaw.seedCost + sRaw.fertCost);
near('fresa venta usa calidad', sRaw.revenue, sRaw.harvests * strawberry.yield * strawberry.sell * sRaw.quality.avg);
near('fresa profit = venta − coste', sRaw.profit, sRaw.revenue - sRaw.cost);

const potatoFert = Calc.simulate(potato, 'spring', 1, { ...base, process: 'none', fertilizer: 'quality' });
check('patata paga fert por siembra', potatoFert.fertCost, 150 * potatoFert.plantings);
check('patata tiene varias siembras', potatoFert.plantings > 1, true);

/* Procesar ignora la calidad, pero el fertilizante se paga. */
const sKegNone = Calc.simulate(strawberry, 'spring', 1, { ...base, process: 'keg', fertilizer: 'none' });
const sKegDeluxe = Calc.simulate(strawberry, 'spring', 1, { ...base, process: 'keg', fertilizer: 'deluxe' });
near('barril: misma venta con y sin fert', sKegDeluxe.revenue, sKegNone.revenue);
near('barril: sólo cambia el coste', sKegNone.profit - sKegDeluxe.profit, 250);

const gemRaw = Calc.simulate(gem, 'fall', 1, { ...base, process: 'none', fertilizer: 'deluxe' });
near('baya de gema usa calidad', gemRaw.revenue, gem.sell * gemRaw.quality.avg);
check('baya de gema no se procesa', Calc.processInfo(gem, 'keg'), null);

/* Consistencia en todos los cultivos. */
const seasons = ['spring', 'summer', 'fall'];
for (const c of CROPS) {
  for (const season of c.seasons) {
    if (!seasons.includes(season)) continue;
    const p = Calc.simulate(c, season, 1, { ...base, process: 'none', fertilizer: 'deluxe' });
    if (p.special === 'tea') {
      check(`${c.id} té sin fert`, p.fertCost, 0);
      continue;
    }
    near(`${c.id}/${season} coste`, p.cost, p.seedCost + p.fertCost);
    near(`${c.id}/${season} profit`, p.profit, p.revenue - p.cost);
    near(`${c.id}/${season} calidad`, p.qualityMultiplier, p.quality.avg);
  }
}

/* ---------- LP sólo oro ---------- */
const items = [
  { id: 'a', name: 'A', cost: 100, profit: 50, xp: 1 },
  { id: 'b', name: 'B', cost: 200, profit: 120, xp: 1 },
];
const lp = Calc.solveBudgetLP(items, 1000);
check('LP elige mejor ratio', lp.x[1], 5);
check('LP usa todo el oro', lp.usedBudget, 1000);
near('LP objetivo', lp.objective, 600);
check('LP ranking primero', lp.ranked[0].it.id, 'b');
const lp0 = Calc.solveBudgetLP(items, 0);
check('LP sin oro', lp0.objective + lp0.usedBudget, 0);

const knapItems = [
  { id: 'a', name: 'A', cost: 3, profit: 4, xp: 1 },
  { id: 'b', name: 'B', cost: 5, profit: 7, xp: 1 },
];
const knap = Calc.integerBudgetPlan(knapItems, 8);
near('mochila exacta', knap.value, 11);
near('mochila gasta 8', knap.usedBudget, 8);
check('mochila mezcla 2 cultivos', knap.alloc.length, 2);
check('mochila 0g', Calc.integerBudgetPlan(knapItems, 0).value, 0);

/* Mochila vs fuerza bruta en casos pequeños. */
function brute(items, budget) {
  let best = 0;
  const walk = (i, left, val) => {
    if (i >= items.length) { best = Math.max(best, val); return; }
    for (let n = 0; n * items[i].cost <= left; n++) {
      walk(i + 1, left - n * items[i].cost, val + n * items[i].profit);
    }
  };
  walk(0, budget, 0);
  return best;
}
let seed = 7;
const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
for (let t = 0; t < 40; t++) {
  const n = 2 + Math.floor(rnd() * 3);
  const its = Array.from({ length: n }, (_, i) => ({
    id: String(i),
    cost: 1 + Math.floor(rnd() * 12),
    profit: 1 + Math.floor(rnd() * 25),
    xp: 1,
  }));
  const B = 1 + Math.floor(rnd() * 40);
  const got = Calc.integerBudgetPlan(its, B).value;
  near(`mochila aleatoria B=${B}`, got, brute(its, B), 1e-9);
}

/* ---------- Niveles objetivo ---------- */
check('Nv4 son 1300 XP', Calc.FARMING_XP[3], 1300);
check('1299 XP sigue en Nv3', Calc.farmingLevel(1299), 3);
check('1300 XP llega a Nv4', Calc.farmingLevel(1300), 4);
check('Nv10 son 15000 XP', Calc.FARMING_XP[9], 15000);

console.log(fail === 0 ? 'calidad, fertilizante, mochila y niveles: OK' : `calidad/fertilizante fallos: ${fail}`);
process.exitCode = fail ? 1 : 0;
