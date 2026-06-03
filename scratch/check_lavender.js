import https from 'https';

const ids = [
  'photo-1528183429752-a97d0bf99b5a',
  'photo-1565192647048-f997ded879ad',
  'photo-1595181867385-f5eb82e37ba3'
];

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

console.log("Checking lavender IDs...");
for (const id of ids) {
  const res = await checkId(id);
  console.log(`  - ${id}: ${res.status}`);
}
