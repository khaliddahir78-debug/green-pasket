import fs from 'fs';
import https from 'https';

const content = fs.readFileSync('c:/Users/Tko/Desktop/GreenBasket/src/main.js', 'utf8');

// Regex to find unsplash URLs
const urlRegex = /https:\/\/images\.unsplash\.com\/photo-[a-zA-Z0-9\-\?&=\\._]+/g;
const urls = [...new Set(content.match(urlRegex) || [])];

console.log(`Found ${urls.length} unique Unsplash URLs.`);

function checkUrl(url) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      resolve({ url, status: res.statusCode });
    }).on('error', (e) => {
      resolve({ url, status: 'ERROR', error: e.message });
    });
  });
}

const results = [];
for (const url of urls) {
  // Replace escaped & in urls
  const cleanUrl = url.replace(/&amp;/g, '&').replace(/\\u0026/g, '&');
  const res = await checkUrl(cleanUrl);
  results.push(res);
}

const failures = results.filter(r => r.status !== 200);
console.log(`\nResults: ${results.length} total, ${failures.length} failed.`);
console.log("Failures:", JSON.stringify(failures, null, 2));
