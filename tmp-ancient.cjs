const { CROPS } = require('./assets/data.js');
const Calc = require('./assets/calc.js');
const opts = { year: 2, continueNext: true, replant: true, includeLimited: false };
for (const id of ['ancient-fruit','sweet-gem-berry','coffee-bean','corn','strawberry']) {
 const c = CROPS.find(x=>x.id===id);
 for (const season of ['spring','summer','fall']) {
  if (!c.seasons.includes(season)) continue;
  const p = Calc.simulate(c, season, 1, opts);
  console.log(id, season, {harvests:p.harvests, profit:p.profit, xp:p.xpTotal, days:p.harvestDays.map(d=>d), endSeason:p.endSeason, span:p.span, cycle:p.cycle});
 }
}
