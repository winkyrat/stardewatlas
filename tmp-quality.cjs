const Calc = require('./assets/calc.js');
for (const fert of ['none','basic','quality','deluxe']) {
  for (const lvl of [0,5,10]) {
    const q = Calc.qualityChances(lvl, fert);
    console.log(fert, lvl, Object.fromEntries(Object.entries(q).filter(([k])=>k!=='fert').map(([k,v])=>[k, typeof v==='number'? +(v*100).toFixed(1):v])));
  }
}
const { CROPS } = require('./assets/data.js');
const opts = { year: 2, continueNext: true, replant: true, includeLimited: false, process: 'none', fertilizer: 'deluxe', farmLevel: 10 };
for (const id of ['strawberry','rhubarb','pumpkin','ancient-fruit','starfruit','sweet-gem-berry']) {
  const c = CROPS.find(x=>x.id===id); if(!c) continue;
  const p = Calc.simulate(c, c.seasons[0], 1, opts);
  console.log(id, 'profit', p.profit, 'base?', p.harvests, 'fertCost', p.fertCost, 'q', +(p.quality.avg).toFixed(3));
}
