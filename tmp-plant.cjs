const { CROPS } = require('./assets/data.js');
const Calc = require('./assets/calc.js');
const c = CROPS.find(x=>x.id==='strawberry');
const opts={year:2,continueNext:true,replant:true,includeLimited:false,process:'keg',fertilizer:'none',farmLevel:10};
const p=Calc.simulate(c,'spring',1,opts);
console.log({harvests:p.harvests, revenue:p.revenue, cost:p.cost, profit:p.profit, xp:p.xpTotal, unit:p.unitPrice, days:p.harvestDays, planHarvests:p.harvests*100, profit100:p.profit*100, xp100:p.xpTotal*100});
