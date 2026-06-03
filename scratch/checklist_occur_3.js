function renderUpcomingChecklist() {

const checklistGrid = document.querySelector('#upcoming-checklist-grid');

if (!checklistGrid) return;



// Items derived from selected active diet

const dietItems = {

vegan: [

{ id: 101, name: 'Organic Heirloom Tomatoes', spec: 'Vine-Ripened (500g)', emoji: '🍅' },

{ id: 102, name: 'Organic Baby Spinach', spec: 'Pre-Washed Crisp (200g)', emoji: '🥬' },

{ id: 103, name: 'Organic Broccoli', spec: 'Fresh Florets (500g)', emoji: '🥦' },

{ id: 104, name: 'Organic Strawberries', spec: 'Pesticide-Free (400g)', emoji: '🍓' },

{ id: 105, name: 'Organic Almond Milk', spec: 'Unsweetened press (1L)', emoji: '🥛' },

{ id: 106, name: 'Dried Mango Slices', spec: 'Solar Dehydrated (150g)', emoji: '🥭' }

],

vegetarian: [

{ id: 201, name: 'Raw Wildflower Honey', spec: 'Unfiltered organ
<truncated 6688 bytes>
const nextDelivery = new Date();

nextDelivery.setDate(now.getDate() + daysDiff);

nextDelivery.setHours(9, 0, 0, 0);



const msDiff = nextDelivery.getTime() - now.getTime();

if (msDiff <= 0) {

if (daysEl) daysEl.innerText = '00';

if (hoursEl) hoursEl.innerText = '00';

if (minsEl) minsEl.innerText = '00';

if (secsEl) secsEl.innerText = '00';

return;

}



const totalSecs = Math.floor(msDiff / 1000);

const secs = totalSecs % 60;

const totalMins = Math.floor(totalSecs / 60);

const mins = totalMins % 60;

const totalHours = Math.floor(totalMins / 60);

const hours = totalHours % 24;

const days = Math.floor(totalHours / 24);



if (daysEl) daysEl.innerText = days.toString().padStart(2, '0');

if (hoursEl) hoursEl.innerText = hours.toString().padStart(2, '0');

if (minsEl) minsEl.innerText = mins.toString().padStart(2, '0');

if (secsEl) secsEl.innerText = secs.toString().padStart(2, '0');

}



updateClock();

countdownIntervalId = setInterval(updateClock, 1000);

}



// Particle Arc Confetti Explosion to Basket

function triggerBasketConfetti(btn) {

if (!btn) return;



const rect = btn.getBoundingClientRect();

const startX = rect.left + rect.width / 2;

const startY = rect.top + rect.height / 2;



const basketBtn = document.querySelector('.basket-btn');

if (!basketBtn)
============================================================
File: extracted_main_js_chunks.txt, Term: renderPlannerUI, Position: 209420
Snippet:
renderPlannerUI() --\u003e"}
{"File":"c:\Users\Tko\Desktop\GreenBasket\src\main.js","LineNumber":1336,"LineContent":"              \u003c!-- Rendered dynamically by renderPlannerUI() --\u003e"}
{"File":"