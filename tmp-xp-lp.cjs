const { CROPS } = require('./assets/data.js');
const Calc = require('./assets/calc.js');
const opts = { year: 2, continueNext: true, replant: true, includeLimited: false, process: 'keg' };
const items = [];
for (const c of CROPS) {
  if (!Calc.isEligible(c, 'spring', 1, opts)) continue;
  const plan = Calc.simulate(c, 'spring', 1, opts);
  if (plan.harvests > 0 && plan.xpTotal > 0) items.push({ id: c.id, name: c.es, xp: plan.xpTotal, profit: plan.profit, cost: plan.seedCost });
}
items.sort((a,b)=>b.xp-a.xp);
console.log('top xp', items.slice(0,8));
const lp = Calc.solveLP(items, 60, 5000, 'xp');
console.log('LP', lp.objective, lp.duals, lp.slacks, lp.items.map((it,i)=>({name:it.name,x:+lp.x[i].toFixed(2),xp:it.xp,cost:it.cost})).filter(o=>o.x>1e-7));
const ip = Calc.integerPlan(items, lp, 60, 5000, 'xp');
console.log('IP', ip.value, ip.usedLand, ip.usedBudget, ip.alloc.map(o=>({name:o.it.name,tiles:o.tiles,xp:o.it.xp,cost:o.it.cost})));
const fresa = items.find(i=>i.id==='strawberry');
console.log('fresa', fresa);
console.log('50 fresa xp', 50*fresa.xp);
