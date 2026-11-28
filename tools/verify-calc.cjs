const { CROPS, WIKI_GD } = require('../assets/data.js');
const Calc = require('../assets/calc.js');

let fail = 0;
for (const c of CROPS) {
  if (c.special) continue;
  const plan = Calc.simulate(c, c.seasons[0], 1, { continueNext: false, replant: false });
  const cycle = plan.cycle;
  const got = cycle ? cycle.goldPerDay : null;
  if (c.id === 'ancient-fruit') continue;
  if (c.id === 'coffee-bean') {
    const free = { ...c, seed: { ...c.seed, cost: 0 } };
    const p2 = Calc.simulate(free, 'spring', 1, { continueNext: false, replant: false });
    const ok = Math.abs(Math.round(p2.cycle.goldPerDay * 100) / 100 - WIKI_GD[c.id]) < 0.011;
    if (!ok) { fail++; console.log('MISMATCH coffee', p2.cycle.goldPerDay); }
    continue;
  }
  const want = WIKI_GD[c.id];
  if (want === undefined) continue;
  const ok = got !== null && Math.abs(Math.round(got * 100) / 100 - want) < 0.011;
  if (!ok) { fail++; console.log('MISMATCH', c.id, 'got', got, 'want', want); }
}
console.log(fail === 0 ? 'calc g/d OK' : `calc g/d FAIL ${fail}`);

// Ancient: 3 seasons
const ancient = CROPS.find((c) => c.id === 'ancient-fruit');
const ap = Calc.simulate(ancient, 'spring', 1, { continueNext: true, replant: false });
console.log('ancient', ap.cycle.goldPerDay.toFixed(2), 'want 57.14');

// LP smoke test: two crops, land 60, budget 5000
const items = [
  { id: 'a', profit: 220, xp: 31, cost: 100 },
  { id: 'b', profit: 180, xp: 14, cost: 240 },
];
const lp = Calc.solveLP(items, 60, 5000, 'gold');
console.log('LP', lp.x.map((v) => v.toFixed(3)), 'obj', lp.objective.toFixed(2), 'duals', lp.duals, 'slacks', lp.slacks);
const ip = Calc.integerPlan(items, lp, 60, 5000, 'gold');
console.log('INT', ip.x, 'value', ip.value, 'land', ip.usedLand, 'budget', ip.usedBudget);
