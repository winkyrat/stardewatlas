const { CROPS } = require('./assets/data.js');
const Calc = require('./assets/calc.js');
const opts = { year: 2, continueNext: true, replant: true, includeLimited: false, process: 'keg' };
const rows = [];
for (const c of CROPS) {
  if (!Calc.isEligible(c, 'spring', 1, opts)) continue;
  const plan = Calc.simulate(c, 'spring', 1, opts);
  if (plan.harvests > 0 && plan.profit > 0) rows.push({ c, plan });
}
rows.sort((a,b)=>b.plan.profit-a.plan.profit);
for (const r of rows) console.log(r.c.id, 'profit', r.plan.profit, 'cost', r.plan.seedCost, 'harvests', r.plan.harvests, 'unit', r.plan.unitPrice, 'xp', r.plan.xpTotal);
const items = rows.map(r=>({id:r.c.id,name:r.c.es,profit:r.plan.profit,cost:r.plan.seedCost,xp:r.plan.xpTotal}));
const lp = Calc.solveLP(items,60,5000,'gold');
console.log('LP', lp.objective, lp.duals, lp.slacks);
console.log(lp.items.map((it,i)=>({name:it.name,x:+lp.x[i].toFixed(3),profit:it.profit,cost:it.cost})).filter(o=>o.x>1e-7));
const ip = Calc.integerPlan(items,lp,60,5000,'gold');
console.log('IP', ip.value, ip.usedLand, ip.usedBudget, ip.alloc.map(o=>({name:o.it.name,tiles:o.tiles,profit:o.it.profit,cost:o.it.cost})));
