const { CROPS } = require('./assets/data.js');
for (const c of CROPS) console.log([c.id, c.es, c.kind, c.sell, c.yield, c.regrow, c.seasons.join('+')].join(' | '));
