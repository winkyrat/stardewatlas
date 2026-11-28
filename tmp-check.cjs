const { CROPS } = require('./assets/data.js');
const Calc = require('./assets/calc.js');
const opts = { year: 2, continueNext: true, replant: true, includeLimited: false };
const rows = [];
for (const c of CROPS) {
  if (!Calc.isEligible(c, 'spring', 1, opts)) continue;
  const plan = Calc.simulate(c, 'spring', 1, opts);
  if (plan.harvests > 0) rows.push({ c, plan });
}
const items = rows.filter(r => r.plan.profit > 0).map(r => ({ id: r.c.id, name: r.c.es, profit: r.plan.profit, cost: r.plan.seedCost, xp: r.plan.xpTotal }));
items.sort((a,b)=>b.profit-a.profit);
console.table(items.slice(0,15));
const lp = Calc.solveLP(items, 60, 5000, 'gold');
console.log('LP value', lp.objective, 'duals', lp.duals, 'slacks', lp.slacks);
console.log(lp.items.map((it,i)=>({name:it.name, x:+lp.x[i].toFixed(3), profit:it.profit, cost:it.cost})).filter(o=>o.x>1e-7));
const brute = [];
for (let r=0;r<=60;r++) for (let g=0;g<=60-r;g++) { const cost=100*r+60*g; if(cost<=5000 && r+g<=60) brute.push({r,g,v:240*r+180*g}); }
brute.sort((a,b)=>b.v-a.v); console.log('brute top', brute.slice(0,5));
