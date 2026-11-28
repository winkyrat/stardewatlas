const { CROPS } = require('./assets/data.js');
const Calc = require('./assets/calc.js');
const opts = { year: 2, continueNext: true, replant: true, includeLimited: false, process: 'keg' };
for (const id of ['strawberry','rhubarb','ancient-fruit','pumpkin','starfruit','sweet-gem-berry','coffee-bean','tea-leaves','hops','wheat','cauliflower']) {
 const c = CROPS.find(x=>x.id===id);
 const p = Calc.simulate(c, c.seasons[0], 1, opts);
 console.log(c.id, {unit:p.unitPrice, product:p.process?.product, harvests:p.harvests, profit:p.profit, raw:p.rawProfit, xp:p.xpTotal});
}
console.log('XP table', Calc.FARMING_XP, Calc.farmingLevel(0), Calc.farmingLevel(380), Calc.farmingLevel(10000));
