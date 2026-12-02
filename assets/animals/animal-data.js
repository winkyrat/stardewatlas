/* Datos de animales, edificios, productos y máquinas (Stardew Valley 1.6). */
window.ANIMAL_DATA = {
  buildings: [
    { id: 'coop', type: 'coop', cap: 4, cost: 4000, n: { es: 'Gallinero', en: 'Coop', it: 'Pollaio', fr: 'Poulailler', de: 'Hühnerstall' } },
    { id: 'big-coop', type: 'coop', cap: 8, cost: 14000, n: { es: 'Gallinero grande', en: 'Big Coop', it: 'Pollaio grande', fr: 'Grand poulailler', de: 'Großer Hühnerstall' } },
    { id: 'deluxe-coop', type: 'coop', cap: 12, cost: 34000, n: { es: 'Gallinero de lujo', en: 'Deluxe Coop', it: 'Pollaio di lusso', fr: 'Poulailler de luxe', de: 'Deluxe-Hühnerstall' } },
    { id: 'barn', type: 'barn', cap: 4, cost: 6000, n: { es: 'Establo', en: 'Barn', it: 'Stalla', fr: 'Étable', de: 'Stall' } },
    { id: 'big-barn', type: 'barn', cap: 8, cost: 18000, n: { es: 'Establo grande', en: 'Big Barn', it: 'Stalla grande', fr: 'Grande étable', de: 'Großer Stall' } },
    { id: 'deluxe-barn', type: 'barn', cap: 12, cost: 43000, n: { es: 'Establo de lujo', en: 'Deluxe Barn', it: 'Stalla di lusso', fr: 'Étable de luxe', de: 'Deluxe-Stall' } }
  ],

  machines: {
    mayo: { id: 'mayo', min: 180, cost: 1000, n: { es: 'Mayonesera', en: 'Mayonnaise Machine', it: 'Macchina per maionese', fr: 'Machine à mayonnaise', de: 'Mayonnaisemaschine' } },
    cheese: { id: 'cheese', min: 200, cost: 5000, n: { es: 'Quesera', en: 'Cheese Press', it: 'Pressa per formaggio', fr: 'Presse à fromage', de: 'Käsepresse' } },
    loom: { id: 'loom', min: 240, cost: 1000, n: { es: 'Telar', en: 'Loom', it: 'Telaio', fr: 'Métier à tisser', de: 'Webstuhl' } },
    oil: { id: 'oil', min: 360, cost: 2000, n: { es: 'Extractora de aceite', en: 'Oil Maker', it: 'Estrattore d’olio', fr: 'Presse à huile', de: 'Ölpresse' } }
  },

  products: {
    egg: {
      price: 50, q: true, machine: 'mayo', out: 'mayonnaise', qty: 1, oq: 'normal',
      n: { es: 'Huevo', en: 'Egg', it: 'Uovo', fr: 'Œuf', de: 'Ei' }
    },
    'large-egg': {
      price: 95, q: true, machine: 'mayo', out: 'mayonnaise', qty: 1, oq: 'gold',
      n: { es: 'Huevo grande', en: 'Large Egg', it: 'Uovo grande', fr: 'Gros œuf', de: 'Großes Ei' }
    },
    milk: {
      price: 125, q: true, machine: 'cheese', out: 'cheese', qty: 1, oq: 'normal',
      n: { es: 'Leche', en: 'Milk', it: 'Latte', fr: 'Lait', de: 'Milch' }
    },
    'large-milk': {
      price: 190, q: true, machine: 'cheese', out: 'cheese', qty: 1, oq: 'gold',
      n: { es: 'Leche grande', en: 'Large Milk', it: 'Latte grande', fr: 'Grand lait', de: 'Große Milch' }
    },
    'goat-milk': {
      price: 225, q: true, machine: 'cheese', out: 'goat-cheese', qty: 1, oq: 'normal',
      n: { es: 'Leche de cabra', en: 'Goat Milk', it: 'Latte di capra', fr: 'Lait de chèvre', de: 'Ziegenmilch' }
    },
    'large-goat-milk': {
      price: 345, q: true, machine: 'cheese', out: 'goat-cheese', qty: 1, oq: 'gold',
      n: { es: 'Leche de cabra grande', en: 'Large Goat Milk', it: 'Latte di capra grande', fr: 'Grand lait de chèvre', de: 'Große Ziegenmilch' }
    },
    wool: {
      price: 340, q: true, machine: 'loom', out: 'cloth', qty: 1, oq: 'normal', doubleCloth: true,
      n: { es: 'Lana', en: 'Wool', it: 'Lana', fr: 'Laine', de: 'Wolle' }
    },
    truffle: {
      price: 625, q: false, machine: 'oil', out: 'truffle-oil', qty: 1, oq: 'normal',
      n: { es: 'Trufa', en: 'Truffle', it: 'Tartufo', fr: 'Truffe', de: 'Trüffel' }
    },
    'duck-egg': {
      price: 95, q: true, machine: 'mayo', out: 'duck-mayonnaise', qty: 1, oq: 'normal',
      n: { es: 'Huevo de pato', en: 'Duck Egg', it: 'Uovo d’anatra', fr: 'Œuf de canard', de: 'Entenei' }
    },
    'duck-feather': {
      price: 250, q: false,
      n: { es: 'Pluma de pato', en: 'Duck Feather', it: 'Piuma d’anatra', fr: 'Plume de canard', de: 'Entenfeder' }
    },
    'rabbit-foot': {
      price: 565, q: false,
      n: { es: 'Pata de conejo', en: 'Rabbit’s Foot', it: 'Zampa di coniglio', fr: 'Patte de lapin', de: 'Hasenpfote' }
    },
    'void-egg': {
      price: 65, q: true, machine: 'mayo', out: 'void-mayonnaise', qty: 1, oq: 'normal',
      n: { es: 'Huevo del vacío', en: 'Void Egg', it: 'Uovo del vuoto', fr: 'Œuf du vide', de: 'Leerenei' }
    },
    'dinosaur-egg': {
      price: 350, q: true, machine: 'mayo', out: 'dinosaur-mayonnaise', qty: 1, oq: 'normal',
      n: { es: 'Huevo de dinosaurio', en: 'Dinosaur Egg', it: 'Uovo di dinosauro', fr: 'Œuf de dinosaure', de: 'Dinosaurierei' }
    },
    'golden-egg': {
      price: 500, q: true, machine: 'mayo', out: 'mayonnaise', qty: 3, oq: 'gold',
      n: { es: 'Huevo dorado', en: 'Golden Egg', it: 'Uovo dorato', fr: 'Œuf doré', de: 'Goldenes Ei' }
    },
    'ostrich-egg': {
      price: 600, q: true, machine: 'mayo', out: 'mayonnaise', qty: 10, oq: 'same',
      n: { es: 'Huevo de avestruz', en: 'Ostrich Egg', it: 'Uovo di struzzo', fr: 'Œuf d’autruche', de: 'Straußenei' }
    },
    mayonnaise: { price: 190, n: { es: 'Mayonesa', en: 'Mayonnaise', it: 'Maionese', fr: 'Mayonnaise', de: 'Mayonnaise' } },
    'duck-mayonnaise': { price: 375, n: { es: 'Mayonesa de pato', en: 'Duck Mayonnaise', it: 'Maionese d’anatra', fr: 'Mayonnaise de canard', de: 'Entenmayonnaise' } },
    'void-mayonnaise': { price: 275, n: { es: 'Mayonesa del vacío', en: 'Void Mayonnaise', it: 'Maionese del vuoto', fr: 'Mayonnaise du vide', de: 'Leerenmayonnaise' } },
    'dinosaur-mayonnaise': { price: 800, n: { es: 'Mayonesa de dinosaurio', en: 'Dinosaur Mayonnaise', it: 'Maionese di dinosauro', fr: 'Mayonnaise de dinosaure', de: 'Dinosaurier-Mayonnaise' } },
    cheese: { price: 230, n: { es: 'Queso', en: 'Cheese', it: 'Formaggio', fr: 'Fromage', de: 'Käse' } },
    'goat-cheese': { price: 400, n: { es: 'Queso de cabra', en: 'Goat Cheese', it: 'Formaggio di capra', fr: 'Fromage de chèvre', de: 'Ziegenkäse' } },
    cloth: { price: 470, n: { es: 'Tela', en: 'Cloth', it: 'Tessuto', fr: 'Tissu', de: 'Stoff' } },
    'truffle-oil': { price: 1065, n: { es: 'Aceite de trufa', en: 'Truffle Oil', it: 'Olio di tartufo', fr: 'Huile de truffe', de: 'Trüffelöl' } }
  },

  animals: [
    {
      id: 'chicken', type: 'coop', price: 800, mature: 3, interval: 1, product: 'egg', large: 'large-egg', largeMode: 'large',
      n: { es: 'Gallina', en: 'Chicken', it: 'Gallina', fr: 'Poule', de: 'Huhn' }
    },
    {
      id: 'void-chicken', type: 'coop', price: 5000, mature: 3, interval: 1, product: 'void-egg', special: true,
      n: { es: 'Gallina del vacío', en: 'Void Chicken', it: 'Gallina del vuoto', fr: 'Poule du vide', de: 'Schattenhuhn' }
    },
    {
      id: 'golden-chicken', type: 'coop', price: 100000, mature: 3, interval: 1, product: 'golden-egg', special: true,
      n: { es: 'Gallina dorada', en: 'Golden Chicken', it: 'Gallina dorata', fr: 'Poule dorée', de: 'Goldenes Huhn' }
    },
    {
      id: 'duck', type: 'coop', price: 1200, mature: 5, interval: 2, product: 'duck-egg', deluxe: 'duck-feather', deluxeMode: 'duck',
      n: { es: 'Pato', en: 'Duck', it: 'Anatra', fr: 'Canard', de: 'Ente' }
    },
    {
      id: 'rabbit', type: 'coop', price: 8000, mature: 6, interval: 4, product: 'wool', deluxe: 'rabbit-foot', deluxeMode: 'rabbit',
      n: { es: 'Conejo', en: 'Rabbit', it: 'Coniglio', fr: 'Lapin', de: 'Kaninchen' }
    },
    {
      id: 'dinosaur', type: 'coop', price: 350, mature: 0, interval: 7, product: 'dinosaur-egg', special: true,
      n: { es: 'Dinosaurio', en: 'Dinosaur', it: 'Dinosauro', fr: 'Dinosaure', de: 'Dinosaurier' }
    },
    {
      id: 'cow', type: 'barn', price: 1500, mature: 5, interval: 1, product: 'milk', large: 'large-milk', largeMode: 'large',
      n: { es: 'Vaca', en: 'Cow', it: 'Mucca', fr: 'Vache', de: 'Kuh' }
    },
    {
      id: 'goat', type: 'barn', price: 4000, mature: 5, interval: 2, product: 'goat-milk', large: 'large-goat-milk', largeMode: 'large',
      n: { es: 'Cabra', en: 'Goat', it: 'Capra', fr: 'Chèvre', de: 'Ziege' }
    },
    {
      id: 'sheep', type: 'barn', price: 8000, mature: 4, interval: 3, product: 'wool',
      n: { es: 'Oveja', en: 'Sheep', it: 'Pecora', fr: 'Mouton', de: 'Schaf' }
    },
    {
      id: 'pig', type: 'barn', price: 16000, mature: 10, interval: 1, product: 'truffle', pig: true,
      n: { es: 'Cerdo', en: 'Pig', it: 'Maiale', fr: 'Cochon', de: 'Schwein' }
    },
    {
      id: 'ostrich', type: 'barn', price: 600, mature: 7, interval: 7, product: 'ostrich-egg', special: true,
      n: { es: 'Avestruz', en: 'Ostrich', it: 'Struzzo', fr: 'Autruche', de: 'Strauß' }
    }
  ]
};
