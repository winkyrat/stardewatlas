/* Datos de cultivos de Stardew Valley 1.6.
   Fuente: stardewvalleywiki.com (páginas Crops, Farming, y cada cultivo/semilla).
   Precios de semilla: Pierre / Oasis / Festival del Huevo (el más barato habitual).
   `yield` es la cosecha base por recolección; la patata usa 1,25 por el extra documentado.
   Los extras raros del resto NO se cuentan (igual que las tablas de oro/día de la wiki). */

const SEASONS = {
  spring: { es: 'Primavera', short: 'PRI', color: '#DCE8D2', ink: '#4F6A47', offset: 0 },
  summer: { es: 'Verano', short: 'VER', color: '#F8E6B8', ink: '#7A5B1E', offset: 28 },
  fall: { es: 'Otoño', short: 'OTO', color: '#F5D3C4', ink: '#8A4A36', offset: 56 },
  winter: { es: 'Invierno', short: 'INV', color: '#D8E6EC', ink: '#3F6270', offset: 84 },
};

const SEASON_ORDER = ['spring', 'summer', 'fall', 'winter'];

const CROPS = [
  {
    id: 'blue-jazz', en: 'Blue Jazz', es: 'Allium azul', sprite: '../assets/crops/blue-jazz.png',
    kind: 'flower', seasons: ['spring'], growth: 7, regrow: 0, sell: 50, xp: 10, yield: 1,
    seed: { name: 'Semillas de jazz', cost: 30, buyable: true, source: 'Pierre', year: 1, dayFrom: null, limited: false },
    note: 'Flor. Sube el valor de la miel cercana a 200g.',
    wiki: 'https://stardewvalleywiki.com/Blue_Jazz',
  },
  {
    id: 'carrot', en: 'Carrot', es: 'Zanahoria', sprite: '../assets/crops/carrot.png',
    kind: 'vegetable', seasons: ['spring'], growth: 3, regrow: 0, sell: 35, xp: 8, yield: 1,
    seed: { name: 'Semillas de zanahoria', cost: 0, buyable: false, source: 'Raccoon / Seed Spots', year: 1, dayFrom: null, limited: true },
    note: 'Semilla no comprable con oro. Se asume coste 0 si ya la tienes.',
    wiki: 'https://stardewvalleywiki.com/Carrot',
  },
  {
    id: 'cauliflower', en: 'Cauliflower', es: 'Coliflor', sprite: '../assets/crops/cauliflower.png',
    kind: 'vegetable', seasons: ['spring'], growth: 12, regrow: 0, sell: 175, xp: 23, yield: 1,
    seed: { name: 'Semillas de coliflor', cost: 80, buyable: true, source: 'Pierre', year: 1, dayFrom: null, limited: false },
    note: 'Puede volverse cultivo gigante.', giant: true,
    wiki: 'https://stardewvalleywiki.com/Cauliflower',
  },
  {
    id: 'coffee-bean', en: 'Coffee Bean', es: 'Grano de café', sprite: '../assets/crops/coffee-bean.png',
    kind: 'special', seasons: ['spring', 'summer'], growth: 10, regrow: 2, sell: 15, xp: 4, yield: 4,
    seed: { name: 'Grano de café', cost: 2500, buyable: true, source: 'Carrito viajero', year: 1, dayFrom: null, limited: true },
    note: '4 granos por cosecha. Semilla cara y limitada; suele salir de Dust Sprites.',
    wiki: 'https://stardewvalleywiki.com/Coffee_Bean',
  },
  {
    id: 'garlic', en: 'Garlic', es: 'Ajo', sprite: '../assets/crops/garlic.png',
    kind: 'vegetable', seasons: ['spring'], growth: 4, regrow: 0, sell: 60, xp: 12, yield: 1,
    seed: { name: 'Semillas de ajo', cost: 40, buyable: true, source: 'Pierre', year: 2, dayFrom: null, limited: false },
    note: 'Pierre lo vende a partir del año 2.',
    wiki: 'https://stardewvalleywiki.com/Garlic',
  },
  {
    id: 'green-bean', en: 'Green Bean', es: 'Judía verde', sprite: '../assets/crops/green-bean.png',
    kind: 'vegetable', seasons: ['spring'], growth: 10, regrow: 3, sell: 40, xp: 9, yield: 1,
    seed: { name: 'Semillas de judía', cost: 60, buyable: true, source: 'Pierre', year: 1, dayFrom: null, limited: false },
    note: 'Usa espaldera: no se puede atravesar.', trellis: true,
    wiki: 'https://stardewvalleywiki.com/Green_Bean',
  },
  {
    id: 'kale', en: 'Kale', es: 'Col rizada', sprite: '../assets/crops/kale.png',
    kind: 'vegetable', seasons: ['spring'], growth: 6, regrow: 0, sell: 110, xp: 17, yield: 1,
    seed: { name: 'Semillas de col rizada', cost: 70, buyable: true, source: 'Pierre', year: 1, dayFrom: null, limited: false },
    note: 'Se cosecha con guadaña.', scythe: true,
    wiki: 'https://stardewvalleywiki.com/Kale',
  },
  {
    id: 'parsnip', en: 'Parsnip', es: 'Chirivía', sprite: '../assets/crops/parsnip.png',
    kind: 'vegetable', seasons: ['spring'], growth: 4, regrow: 0, sell: 35, xp: 8, yield: 1,
    seed: { name: 'Semillas de chirivía', cost: 20, buyable: true, source: 'Pierre', year: 1, dayFrom: null, limited: false },
    note: 'El clásico de primavera. Barata y rápida.',
    wiki: 'https://stardewvalleywiki.com/Parsnip',
  },
  {
    id: 'potato', en: 'Potato', es: 'Patata', sprite: '../assets/crops/potato.png',
    kind: 'vegetable', seasons: ['spring'], growth: 6, regrow: 0, sell: 80, xp: 14, yield: 1.25,
    seed: { name: 'Semillas de patata', cost: 50, buyable: true, source: 'Pierre', year: 1, dayFrom: null, limited: false },
    note: 'Rinde 1,25 patatas de media por el extra documentado (~25%).',
    wiki: 'https://stardewvalleywiki.com/Potato',
  },
  {
    id: 'rhubarb', en: 'Rhubarb', es: 'Ruibarbo', sprite: '../assets/crops/rhubarb.png',
    kind: 'fruit', seasons: ['spring'], growth: 13, regrow: 0, sell: 220, xp: 26, yield: 1,
    seed: { name: 'Semillas de ruibarbo', cost: 100, buyable: true, source: 'Oasis', year: 1, dayFrom: null, limited: false },
    note: 'Semilla en el Oasis (requiere autobús).',
    wiki: 'https://stardewvalleywiki.com/Rhubarb',
  },
  {
    id: 'strawberry', en: 'Strawberry', es: 'Fresa', sprite: '../assets/crops/strawberry.png',
    kind: 'fruit', seasons: ['spring'], growth: 8, regrow: 4, sell: 120, xp: 18, yield: 1,
    seed: { name: 'Semillas de fresa', cost: 100, buyable: true, source: 'Festival del Huevo (día 13)', year: 1, dayFrom: 13, limited: false },
    note: 'Solo se compra en el Festival del Huevo (día 13). Se asume que guardaste semillas.',
    wiki: 'https://stardewvalleywiki.com/Strawberry',
  },
  {
    id: 'tulip', en: 'Tulip', es: 'Tulipán', sprite: '../assets/crops/tulip.png',
    kind: 'flower', seasons: ['spring'], growth: 6, regrow: 0, sell: 30, xp: 7, yield: 1,
    seed: { name: 'Bulbo de tulipán', cost: 20, buyable: true, source: 'Pierre', year: 1, dayFrom: null, limited: false },
    note: 'Flor. Sube el valor de la miel cercana a 160g.',
    wiki: 'https://stardewvalleywiki.com/Tulip',
  },
  {
    id: 'unmilled-rice', en: 'Unmilled Rice', es: 'Arroz sin moler', sprite: '../assets/crops/unmilled-rice.png',
    kind: 'vegetable', seasons: ['spring'], growth: 8, regrow: 0, sell: 30, xp: 7, yield: 1,
    seed: { name: 'Brote de arroz', cost: 40, buyable: true, source: 'Pierre', year: 1, dayFrom: null, limited: false },
    note: 'Crece en 6 días si se planta junto al agua. Se cosecha con guadaña.', scythe: true,
    wiki: 'https://stardewvalleywiki.com/Unmilled_Rice',
  },

  {
    id: 'blueberry', en: 'Blueberry', es: 'Arándano', sprite: '../assets/crops/blueberry.png',
    kind: 'fruit', seasons: ['summer'], growth: 13, regrow: 4, sell: 50, xp: 10, yield: 3,
    seed: { name: 'Semillas de arándano', cost: 80, buyable: true, source: 'Pierre', year: 1, dayFrom: null, limited: false },
    note: '3 arándanos por cosecha. Extra raro (2%) no contado.',
    wiki: 'https://stardewvalleywiki.com/Blueberry',
  },
  {
    id: 'corn', en: 'Corn', es: 'Maíz', sprite: '../assets/crops/corn.png',
    kind: 'vegetable', seasons: ['summer', 'fall'], growth: 14, regrow: 4, sell: 50, xp: 10, yield: 1,
    seed: { name: 'Semillas de maíz', cost: 150, buyable: true, source: 'Pierre', year: 1, dayFrom: null, limited: false },
    note: 'Sobrevive de verano a otoño. Rinde cada 4 días.',
    wiki: 'https://stardewvalleywiki.com/Corn',
  },
  {
    id: 'hops', en: 'Hops', es: 'Lúpulo', sprite: '../assets/crops/hops.png',
    kind: 'vegetable', seasons: ['summer'], growth: 11, regrow: 1, sell: 25, xp: 6, yield: 1,
    seed: { name: 'Semillas de lúpulo', cost: 60, buyable: true, source: 'Pierre', year: 1, dayFrom: null, limited: false },
    note: 'Espaldera. Produce todos los días; base de Pale Ale.',
    trellis: true, wiki: 'https://stardewvalleywiki.com/Hops',
  },
  {
    id: 'hot-pepper', en: 'Hot Pepper', es: 'Chile', sprite: '../assets/crops/hot-pepper.png',
    kind: 'fruit', seasons: ['summer'], growth: 5, regrow: 3, sell: 40, xp: 9, yield: 1,
    seed: { name: 'Semillas de chile', cost: 40, buyable: true, source: 'Pierre', year: 1, dayFrom: null, limited: false },
    note: 'Extra raro (3%) no contado.',
    wiki: 'https://stardewvalleywiki.com/Hot_Pepper',
  },
  {
    id: 'melon', en: 'Melon', es: 'Melón', sprite: '../assets/crops/melon.png',
    kind: 'fruit', seasons: ['summer'], growth: 12, regrow: 0, sell: 250, xp: 27, yield: 1,
    seed: { name: 'Semillas de melón', cost: 80, buyable: true, source: 'Pierre', year: 1, dayFrom: null, limited: false },
    note: 'Puede volverse cultivo gigante.', giant: true,
    wiki: 'https://stardewvalleywiki.com/Melon',
  },
  {
    id: 'poppy', en: 'Poppy', es: 'Amapola', sprite: '../assets/crops/poppy.png',
    kind: 'flower', seasons: ['summer'], growth: 7, regrow: 0, sell: 140, xp: 20, yield: 1,
    seed: { name: 'Semillas de amapola', cost: 100, buyable: true, source: 'Pierre', year: 1, dayFrom: null, limited: false },
    note: 'Flor. Miel de amapola: 380g.',
    wiki: 'https://stardewvalleywiki.com/Poppy',
  },
  {
    id: 'radish', en: 'Radish', es: 'Rábano', sprite: '../assets/crops/radish.png',
    kind: 'vegetable', seasons: ['summer'], growth: 6, regrow: 0, sell: 90, xp: 15, yield: 1,
    seed: { name: 'Semillas de rábano', cost: 40, buyable: true, source: 'Pierre', year: 1, dayFrom: null, limited: false },
    note: '',
    wiki: 'https://stardewvalleywiki.com/Radish',
  },
  {
    id: 'red-cabbage', en: 'Red Cabbage', es: 'Lombarda', sprite: '../assets/crops/red-cabbage.png',
    kind: 'vegetable', seasons: ['summer'], growth: 9, regrow: 0, sell: 260, xp: 28, yield: 1,
    seed: { name: 'Semillas de lombarda', cost: 100, buyable: true, source: 'Pierre', year: 2, dayFrom: null, limited: false },
    note: 'Pierre la vende a partir del año 2.',
    wiki: 'https://stardewvalleywiki.com/Red_Cabbage',
  },
  {
    id: 'starfruit', en: 'Starfruit', es: 'Carambola', sprite: '../assets/crops/starfruit.png',
    kind: 'fruit', seasons: ['summer'], growth: 13, regrow: 0, sell: 750, xp: 43, yield: 1,
    seed: { name: 'Semillas de carambola', cost: 400, buyable: true, source: 'Oasis', year: 1, dayFrom: null, limited: false },
    note: 'Semilla en el Oasis (requiere autobús).',
    wiki: 'https://stardewvalleywiki.com/Starfruit',
  },
  {
    id: 'summer-spangle', en: 'Summer Spangle', es: 'Lentejuela de verano', sprite: '../assets/crops/summer-spangle.png',
    kind: 'flower', seasons: ['summer'], growth: 8, regrow: 0, sell: 90, xp: 15, yield: 1,
    seed: { name: 'Semillas de lentejuela', cost: 50, buyable: true, source: 'Pierre', year: 1, dayFrom: null, limited: false },
    note: 'Flor. Miel de lentejuela: 280g.',
    wiki: 'https://stardewvalleywiki.com/Summer_Spangle',
  },
  {
    id: 'summer-squash', en: 'Summer Squash', es: 'Calabaza amarilla', sprite: '../assets/crops/summer-squash.png',
    kind: 'vegetable', seasons: ['summer'], growth: 6, regrow: 3, sell: 45, xp: 9, yield: 1,
    seed: { name: 'Semillas de calabaza amarilla', cost: 0, buyable: false, source: 'Raccoon / Seed Spots', year: 1, dayFrom: null, limited: true },
    note: 'Semilla no comprable con oro. Se asume coste 0 si ya la tienes.',
    wiki: 'https://stardewvalleywiki.com/Summer_Squash',
  },
  {
    id: 'sunflower', en: 'Sunflower', es: 'Girasol', sprite: '../assets/crops/sunflower.png',
    kind: 'flower', seasons: ['summer', 'fall'], growth: 8, regrow: 0, sell: 80, xp: 5, yield: 1,
    seed: { name: 'Semillas de girasol', cost: 200, buyable: true, source: 'Pierre', year: 1, dayFrom: null, limited: false },
    note: 'Da 0-2 semillas al cosechar (1 de media). El XP usa el precio de la semilla, no de la flor. Joja: 125g.',
    wiki: 'https://stardewvalleywiki.com/Sunflower',
  },
  {
    id: 'tomato', en: 'Tomato', es: 'Tomate', sprite: '../assets/crops/tomato.png',
    kind: 'fruit', seasons: ['summer'], growth: 11, regrow: 4, sell: 60, xp: 12, yield: 1,
    seed: { name: 'Semillas de tomate', cost: 50, buyable: true, source: 'Pierre', year: 1, dayFrom: null, limited: false },
    note: 'Extra raro (5%) no contado.',
    wiki: 'https://stardewvalleywiki.com/Tomato',
  },
  {
    id: 'wheat', en: 'Wheat', es: 'Trigo', sprite: '../assets/crops/wheat.png',
    kind: 'vegetable', seasons: ['summer', 'fall'], growth: 4, regrow: 0, sell: 25, xp: 6, yield: 1,
    seed: { name: 'Semillas de trigo', cost: 10, buyable: true, source: 'Pierre', year: 1, dayFrom: null, limited: false },
    note: 'Sobrevive de verano a otoño. Se cosecha con guadaña.', scythe: true,
    wiki: 'https://stardewvalleywiki.com/Wheat',
  },

  {
    id: 'amaranth', en: 'Amaranth', es: 'Amaranto', sprite: '../assets/crops/amaranth.png',
    kind: 'vegetable', seasons: ['fall'], growth: 7, regrow: 0, sell: 150, xp: 21, yield: 1,
    seed: { name: 'Semillas de amaranto', cost: 70, buyable: true, source: 'Pierre', year: 1, dayFrom: null, limited: false },
    note: 'Se cosecha con guadaña.', scythe: true,
    wiki: 'https://stardewvalleywiki.com/Amaranth',
  },
  {
    id: 'artichoke', en: 'Artichoke', es: 'Alcachofa', sprite: '../assets/crops/artichoke.png',
    kind: 'vegetable', seasons: ['fall'], growth: 8, regrow: 0, sell: 160, xp: 22, yield: 1,
    seed: { name: 'Semillas de alcachofa', cost: 30, buyable: true, source: 'Pierre', year: 2, dayFrom: null, limited: false },
    note: 'Pierre la vende a partir del año 2.',
    wiki: 'https://stardewvalleywiki.com/Artichoke',
  },
  {
    id: 'beet', en: 'Beet', es: 'Remolacha', sprite: '../assets/crops/beet.png',
    kind: 'vegetable', seasons: ['fall'], growth: 6, regrow: 0, sell: 100, xp: 16, yield: 1,
    seed: { name: 'Semillas de remolacha', cost: 20, buyable: true, source: 'Oasis', year: 1, dayFrom: null, limited: false },
    note: 'Semilla en el Oasis (requiere autobús).',
    wiki: 'https://stardewvalleywiki.com/Beet',
  },
  {
    id: 'bok-choy', en: 'Bok Choy', es: 'Col china', sprite: '../assets/crops/bok-choy.png',
    kind: 'vegetable', seasons: ['fall'], growth: 4, regrow: 0, sell: 80, xp: 14, yield: 1,
    seed: { name: 'Semillas de col china', cost: 50, buyable: true, source: 'Pierre', year: 1, dayFrom: null, limited: false },
    note: '',
    wiki: 'https://stardewvalleywiki.com/Bok_Choy',
  },
  {
    id: 'broccoli', en: 'Broccoli', es: 'Brócoli', sprite: '../assets/crops/broccoli.png',
    kind: 'vegetable', seasons: ['fall'], growth: 8, regrow: 4, sell: 70, xp: 13, yield: 1,
    seed: { name: 'Semillas de brócoli', cost: 0, buyable: false, source: 'Raccoon / Seed Spots', year: 1, dayFrom: null, limited: true },
    note: 'Semilla no comprable con oro. Se asume coste 0 si ya la tienes.',
    wiki: 'https://stardewvalleywiki.com/Broccoli',
  },
  {
    id: 'cranberries', en: 'Cranberries', es: 'Grosella', sprite: '../assets/crops/cranberries.png',
    kind: 'fruit', seasons: ['fall'], growth: 7, regrow: 5, sell: 75, xp: 14, yield: 2,
    seed: { name: 'Semillas de grosella', cost: 240, buyable: true, source: 'Pierre', year: 1, dayFrom: null, limited: false },
    note: '2 grosellas por cosecha. Extra (10% acumulado, 0,11 de media) no contado.',
    wiki: 'https://stardewvalleywiki.com/Cranberries',
  },
  {
    id: 'eggplant', en: 'Eggplant', es: 'Berenjena', sprite: '../assets/crops/eggplant.png',
    kind: 'vegetable', seasons: ['fall'], growth: 5, regrow: 5, sell: 60, xp: 12, yield: 1,
    seed: { name: 'Semillas de berenjena', cost: 20, buyable: true, source: 'Pierre', year: 1, dayFrom: null, limited: false },
    note: 'Extra muy raro (0,2%) no contado.',
    wiki: 'https://stardewvalleywiki.com/Eggplant',
  },
  {
    id: 'fairy-rose', en: 'Fairy Rose', es: 'Rosa hada', sprite: '../assets/crops/fairy-rose.png',
    kind: 'flower', seasons: ['fall'], growth: 12, regrow: 0, sell: 290, xp: 29, yield: 1,
    seed: { name: 'Semillas de rosa hada', cost: 200, buyable: true, source: 'Pierre', year: 1, dayFrom: null, limited: false },
    note: 'Flor. La miel de rosa hada es la más cara: 680g.',
    wiki: 'https://stardewvalleywiki.com/Fairy_Rose',
  },
  {
    id: 'grape', en: 'Grape', es: 'Uva', sprite: '../assets/crops/grape.png',
    kind: 'fruit', seasons: ['fall'], growth: 10, regrow: 3, sell: 80, xp: 14, yield: 1,
    seed: { name: 'Iniciador de uva', cost: 60, buyable: true, source: 'Pierre', year: 1, dayFrom: null, limited: false },
    note: 'Espaldera: no se puede atravesar.', trellis: true,
    wiki: 'https://stardewvalleywiki.com/Grape',
  },
  {
    id: 'pumpkin', en: 'Pumpkin', es: 'Calabaza', sprite: '../assets/crops/pumpkin.png',
    kind: 'vegetable', seasons: ['fall'], growth: 13, regrow: 0, sell: 320, xp: 31, yield: 1,
    seed: { name: 'Semillas de calabaza', cost: 100, buyable: true, source: 'Pierre', year: 1, dayFrom: null, limited: false },
    note: 'Puede volverse cultivo gigante.', giant: true,
    wiki: 'https://stardewvalleywiki.com/Pumpkin',
  },
  {
    id: 'yam', en: 'Yam', es: 'Ñame', sprite: '../assets/crops/yam.png',
    kind: 'vegetable', seasons: ['fall'], growth: 10, regrow: 0, sell: 160, xp: 22, yield: 1,
    seed: { name: 'Semillas de ñame', cost: 60, buyable: true, source: 'Pierre', year: 1, dayFrom: null, limited: false },
    note: '',
    wiki: 'https://stardewvalleywiki.com/Yam',
  },

  {
    id: 'powdermelon', en: 'Powdermelon', es: 'Melón de polvo', sprite: '../assets/crops/powdermelon.png',
    kind: 'fruit', seasons: ['winter'], growth: 7, regrow: 0, sell: 60, xp: 12, yield: 1,
    seed: { name: 'Semillas de melón de polvo', cost: 0, buyable: false, source: 'Raccoon / Seed Spots', year: 1, dayFrom: null, limited: true },
    note: 'Único cultivo al aire libre en invierno. Semilla no comprable con oro.',
    giant: true, wiki: 'https://stardewvalleywiki.com/Powdermelon',
  },

  {
    id: 'ancient-fruit', en: 'Ancient Fruit', es: 'Fruta milenaria', sprite: '../assets/crops/ancient-fruit.png',
    kind: 'fruit', seasons: ['spring', 'summer', 'fall'], growth: 28, regrow: 7, sell: 550, xp: 38, yield: 1,
    seed: { name: 'Semillas ancestrales', cost: 0, buyable: false, source: 'Artefacto / Seed Maker', year: 1, dayFrom: null, limited: true },
    note: 'Semilla gratuita pero limitada. Vive primavera-otoño; en invernadero es permanente.',
    wiki: 'https://stardewvalleywiki.com/Ancient_Fruit',
  },
  {
    id: 'cactus-fruit', en: 'Cactus Fruit', es: 'Higo chumbo', sprite: '../assets/crops/cactus-fruit.png',
    kind: 'fruit', seasons: ['spring', 'summer', 'fall', 'winter'], growth: 12, regrow: 3, sell: 75, xp: 14, yield: 1,
    seed: { name: 'Semillas de cactus', cost: 150, buyable: true, source: 'Oasis', year: 1, dayFrom: null, limited: false },
    note: 'Solo se planta en invernadero, maceta o Isla Jengibre. No al aire libre en el valle.',
    place: 'greenhouse', wiki: 'https://stardewvalleywiki.com/Cactus_Fruit',
  },
  {
    id: 'pineapple', en: 'Pineapple', es: 'Piña', sprite: '../assets/crops/pineapple.png',
    kind: 'fruit', seasons: ['summer'], growth: 14, regrow: 7, sell: 300, xp: 30, yield: 1,
    seed: { name: 'Semillas de piña', cost: 0, buyable: false, source: 'Comerciante de la isla (1 Magma Cap)', year: 1, dayFrom: null, limited: true },
    note: 'En el valle solo en verano; en la Isla Jengibre todo el año. Semilla por intercambio, no por oro.',
    wiki: 'https://stardewvalleywiki.com/Pineapple',
  },
  {
    id: 'taro-root', en: 'Taro Root', es: 'Fruto de taro', sprite: '../assets/crops/taro-root.png',
    kind: 'vegetable', seasons: ['summer'], growth: 10, regrow: 0, sell: 100, xp: 16, yield: 1,
    seed: { name: 'Tubérculo de taro', cost: 0, buyable: false, source: 'Comerciante de la isla (2 Fragmentos de hueso)', year: 1, dayFrom: null, limited: true },
    note: '7 días si se planta junto al agua. En el valle solo en verano.',
    wiki: 'https://stardewvalleywiki.com/Taro_Root',
  },
  {
    id: 'sweet-gem-berry', en: 'Sweet Gem Berry', es: 'Baya de gema dulce', sprite: '../assets/crops/sweet-gem-berry.png',
    kind: 'special', seasons: ['fall'], growth: 24, regrow: 0, sell: 3000, xp: 64, yield: 1,
    seed: { name: 'Semilla rara', cost: 1000, buyable: true, source: 'Carrito viajero', year: 1, dayFrom: null, limited: true },
    note: 'Semilla rara y limitada. Precio de referencia: 1.000g en primavera/verano.',
    wiki: 'https://stardewvalleywiki.com/Sweet_Gem_Berry',
  },
  {
    id: 'tea-leaves', en: 'Tea Leaves', es: 'Hojas de té', sprite: '../assets/crops/tea-leaves.png',
    kind: 'special', seasons: ['spring', 'summer', 'fall'], growth: 20, regrow: 1, sell: 50, xp: 0, yield: 1,
    seed: { name: 'Brote de té', cost: 250, buyable: false, source: 'Receta de Caroline', year: 1, dayFrom: null, limited: true },
    note: 'Solo produce los días 22-28 de cada estación. 0 XP. Arbusto permanente. No entra en el optimizador.',
    special: 'tea', wiki: 'https://stardewvalleywiki.com/Tea_Leaves',
  },
];

/* Etiquetas y colores por tipo de cultivo. */
const KINDS = {
  vegetable: { es: 'Verdura', color: '#8FAE86', ink: '#3E5A38' },
  fruit: { es: 'Fruta', color: '#E7A3A0', ink: '#7C3E3A' },
  flower: { es: 'Flor', color: '#C2AED6', ink: '#5B4770' },
  special: { es: 'Especial', color: '#E8C97A', ink: '#6E5317' },
};

/* Valores de control extraídos de la wiki (oro/día, plantado el día 1, sin resiembra).
   Se usan solo para verificar los cálculos en tools/verify.mjs. */
const WIKI_GD = {
  'blue-jazz': 2.86, carrot: 11.67, cauliflower: 7.92, garlic: 5, 'green-bean': 7.2,
  kale: 6.67, parsnip: 3.75, potato: 8.33, rhubarb: 9.23, strawberry: 20.83,
  tulip: 1.67, 'unmilled-rice': -1.25, blueberry: 20.8, hops: 13.52, 'hot-pepper': 10.77,
  melon: 14.17, poppy: 5.71, radish: 8.33, 'red-cabbage': 17.78, starfruit: 26.92,
  'summer-spangle': 5, 'summer-squash': 13.33, sunflower: -15, tomato: 9.26,
  wheat: 3.75, amaranth: 11.43, artichoke: 16.25, beet: 13.33, 'bok-choy': 7.5,
  broccoli: 14.58, cranberries: 18.89, eggplant: 11.2, 'fairy-rose': 7.5, grape: 16.8,
  pumpkin: 16.92, yam: 10, powdermelon: 8.57, 'cactus-fruit': 11.11,
  pineapple: 28.57, 'taro-root': 10, 'sweet-gem-berry': 83.33,
  corn: 1.92, 'coffee-bean': 20.77, 'ancient-fruit': 57.14,
};

if (typeof module !== 'undefined') module.exports = { CROPS, SEASONS, SEASON_ORDER, KINDS, WIKI_GD };
