import https from 'https';

const candidates = {
  soil: [
    'photo-1464226184884-fa280b87c399', // known working
    'photo-1500651230702-0e2d8a49d4ad',
    'photo-1592402271842-b06253457f58', // failed
    'photo-1584017911766-d451b3d0e843',
    'photo-1530595467537-0b5996c41f2d'  // known working
  ],
  delivery: [
    'photo-1586528116311-ad8dd3c8310d',
    'photo-1601584115197-04ecc0da31d7',
    'photo-1513151233558-d860c5398176',
    'photo-1542838132-92c53300491e'  // known working
  ],
  eco_packing: [
    'photo-1530587191325-3db32d826c18',
    'photo-1589939705384-5185137a7f0f',
    'photo-1607344645866-009c320c5ab8',
    'photo-1586201375761-83865001e31c'  // known working
  ],
  vegan_cheese: [
    'photo-1486299267070-83823f5448dd',
    'photo-1528256447167-f1d240227184',
    'photo-1508061253366-f7da158b6d96',
    'photo-1452618400049-0b240f70f38a',
    'photo-1618164435735-413d3b066195'
  ],
  granola: [
    'photo-1509440159596-0249088772ff',
    'photo-1517881917430-e70dfb3610aa', // failed
    'photo-1506084868230-bb9d95c24759'  // oats
  ],
  chickpeas: [
    'photo-1585637071663-799845ad07fc',
    'photo-1518779578993-ec3579fee39f',  // lentils
    'photo-1547058886-d3c52a92a549'   // chickpeas failed
  ],
  almond_milk: [
    'photo-1568651341772-97210bc6f827', // failed
    'photo-1553456558-aff63285bdd1', // oat milk
    'photo-1596701062351-df5f8a42db45', // milk bottle
    'photo-1579758629938-03607ccdbaba'
  ],
  dark_chocolate_almonds: [
    'photo-1548907040-4d42b52115ca', // failed
    'photo-1541832676-9b763b0239ab', // mixed nuts
    'photo-1504674900247-0877df9cc836',
    'photo-1511381939415-e44015463834'  // chocolate
  ],
  baked_apple_chips: [
    'photo-1594911774802-8822a707caff', // failed
    'photo-1560806887-1e4cd0b6cbd6', // apples
    'photo-1619546813926-a78fa6372cd2'
  ],
  window_microgreens: [
    'photo-1533622486952-3a34a7e9d6bab', // failed
    'photo-1530595467537-0b5996c41f2d', // herbs
    'photo-1599599810769-bcde5a160d32'
  ]
};

function checkId(id) {
  const url = `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=80`;
  return new Promise((resolve) => {
    https.get(url, (res) => {
      resolve({ id, status: res.statusCode });
    }).on('error', (e) => {
      resolve({ id, status: 'ERROR', error: e.message });
    });
  });
}

console.log("Checking candidate IDs...");

for (const [category, ids] of Object.entries(candidates)) {
  console.log(`\nCategory: ${category}`);
  for (const id of ids) {
    const res = await checkId(id);
    console.log(`  - ${id}: ${res.status}`);
  }
}
