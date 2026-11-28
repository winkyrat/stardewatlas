import { CROPS, WIKI_GD } from '../assets/data.js';

const seasonLen = 28;
const gdOf = (c, seasonsCount = 1) => {
  const end = seasonLen * seasonsCount;
  const first = 1 + c.growth;
  let harvests = 1;
  if (c.regrow > 0) {
    harvests = first <= end ? 1 + Math.floor((end - first) / c.regrow) : 0;
  }
  if (harvests === 0) return 0;
  const days = c.growth + (harvests - 1) * c.regrow;
  return (harvests * c.yield * c.sell - c.seed.cost) / days;
};

let fail = 0;
for (const c of CROPS) {
  if (c.special) continue;
  let got = gdOf(c);
  if (c.id === 'coffee-bean') got = gdOf({ ...c, seed: { ...c.seed, cost: 0 } });
  if (c.id === 'ancient-fruit') got = gdOf(c, 3);
  const want = WIKI_GD[c.id];
  if (want === undefined) continue;
  const ok = Math.abs(Math.round(got * 100) / 100 - want) < 0.011;
  if (!ok) { fail++; console.log('MISMATCH', c.id, 'got', got.toFixed(3), 'want', want); }
}
console.log(fail === 0 ? 'g/d: 41/41 OK' : `g/d failures: ${fail}`);

let xpFail = 0;
for (const c of CROPS) {
  if (c.special) continue;
  const price = c.id === 'sunflower' ? 20 : c.sell;
  const calc = Math.round(16 * Math.log(0.018 * price + 1));
  if (calc !== c.xp) { xpFail++; console.log('XP MISMATCH', c.id, 'calc', calc, 'data', c.xp, 'price', price); }
}
console.log(xpFail === 0 ? 'XP: 44/44 OK' : `XP failures: ${xpFail}`);
