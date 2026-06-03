import https from 'https';

const unsplashUrl = 'https://images.unsplash.com/photo-1592402271842-b06253457f58?auto=format&fit=crop&w=600&q=80';

https.get(unsplashUrl, (res) => {
  console.log("Unsplash Status:", res.statusCode);
  console.log("Headers:", res.headers);
}).on('error', (e) => {
  console.error("Error:", e);
});
