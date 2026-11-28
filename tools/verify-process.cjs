const { CROPS } = require('../assets/data.js');
const Calc = require('../assets/calc.js');

let fail = 0;
const check = (label, got, want) => {
  const ok = got === want;
  if (!ok) { fail++; console.log('MISMATCH', label, 'got', got, 'want', want); }
};

/* Valores contrastados contra la wiki (Keg / Preserves Jar / Artisan Goods). */
const explicit = {
  'ancient-fruit': { keg: 1650, jar: 1150 },
  starfruit: { keg: 2250, jar: 1550 },
  pumpkin: { keg: 720, jar: 690 },
  cranberries: { keg: 225, jar: 200 },
  blueberry: { keg: 150, jar: 150 },
  cauliflower: { keg: 393, jar: 400 },
  hops: { keg: 300, jar: 100 },
  wheat: { keg: 200, jar: 100 },
  'coffee-bean': { keg: 30, jar: null },
  'tea-leaves': { keg: 100, jar: null },
  'sweet-gem-berry': { keg: null, jar: null },
  sunflower: { keg: null, jar: null },
};
for (const c of CROPS) {
  const want = explicit[c.id] || (
    c.kind === 'fruit' ? { keg: Math.floor(c.sell * 3), jar: c.sell * 2 + 50 }
      : c.kind === 'vegetable' ? { keg: Math.floor(c.sell * 2.25), jar: c.sell * 2 + 50 }
        : { keg: null, jar: null }
  );
  check(`${c.id} barril`, Calc.processInfo(c, 'keg')?.price ?? null, want.keg);
  check(`${c.id} encurtidora`, Calc.processInfo(c, 'jar')?.price ?? null, want.jar);
}

/* Simulaciones completas: precio procesado × cosechas − semillas. */
const opts = { year: 2, continueNext: true, replant: true, includeLimited: false, process: 'keg' };
const sims = {
  strawberry: ['spring', 1700],
  rhubarb: ['spring', 1120],
  'ancient-fruit': ['spring', 13200],
  pumpkin: ['fall', 1240],
  'sweet-gem-berry': ['fall', 2000],
  'coffee-bean': ['spring', 260],
  'tea-leaves': ['spring', 450],
  hops: ['summer', 5040],
  wheat: ['summer', 2470],
};
for (const [id, [season, want]] of Object.entries(sims)) {
  const c = CROPS.find((x) => x.id === id);
  const plan = Calc.simulate(c, season, 1, opts);
  check(`${id} profit ${season}`, plan.profit, want);
}

/* XP de Farming: total acumulado para cada nivel. */
check('XP nivel 10', Calc.FARMING_XP[9], 15000);
check('nivel con 0 XP', Calc.farmingLevel(0), 0);
check('nivel con 100 XP', Calc.farmingLevel(100), 1);
check('nivel con 380 XP', Calc.farmingLevel(380), 2);
check('nivel con 10.000 XP', Calc.farmingLevel(10000), 9);
check('nivel con 15.000 XP', Calc.farmingLevel(15000), 10);

console.log(fail === 0 ? 'procesado y XP: OK' : `procesado/XP fallos: ${fail}`);
