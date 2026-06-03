function renderUpcomingChecklist() {

4020:   const checklistGrid = document.querySelector('#upcoming-checklist-grid');

4021:   if (!checklistGrid) return;

4022: 

4023:   // Items derived from selected active diet

4024:   const dietItems = {

4025:     vegan: [

4026:       { id: 101, name: 'Organic Heirloom Tomatoes', spec: 'Vine-Ripened (500g)', emoji: '🍅' },

4027:       { id: 102, name: 'Organic Baby Spinach', spec: 'Pre-Washed Crisp (200g)', emoji: '🥬' },

4028:       { id: 103, name: 'Organic Broccoli', spec: 'Fresh Florets (500g)', emoji: '🥦' },

4029:       { id: 104, name: 'Organic Strawberries', spec: 'Pesticide-Free (400g)', emoji: '🍓' },

4030:       { id: 105, name: 'Organic Almond Milk', spec: 'Unsweetened press (1L)', emoji: '🥛' },

4031:       { id: 106, name: 'Dried Mango Slices', spec: 'Solar Dehydrated (150g)', emoji: '🥭' }

4032:     ],

4033:     vegetarian: [

4034:       { id: 201, name: 'Raw Wildflower Honey', spec: 'Unfiltered organ
<truncated 6688 bytes>
4157:     const nextDelivery = new Date();

4158:     nextDelivery.setDate(now.getDate() + daysDiff);

4159:     nextDelivery.setHours(9, 0, 0, 0);

4160: 

4161:     const msDiff = nextDelivery.getTime() - now.getTime();

4162:     if (msDiff <= 0) {

4163:       if (daysEl) daysEl.innerText = '00';

4164:       if (hoursEl) hoursEl.innerText = '00';

4165:       if (minsEl) minsEl.innerText = '00';

4166:       if (secsEl) secsEl.innerText = '00';

4167:       return;

4168:     }

4169: 

4170:     const totalSecs = Math.floor(msDiff / 1000);

4171:     const secs = totalSecs % 60;

4172:     const totalMins = Math.floor(totalSecs / 60);

4173:     const mins = totalMins % 60;

4174:     const totalHours = Math.floor(totalMins / 60);

4175:     const hours = totalHours % 24;

4176:     const days = Math.floor(totalHours / 24);

4177: 

4178:     if (daysEl) daysEl.innerText = days.toString().padStart(2, '0');

4179:     if (hoursEl) hoursEl.innerText = hours.toString().padStart(2, '0');

4180:     if (minsEl) minsEl.innerText = mins.toString().padStart(2, '0');

4181:     if (secsEl) secsEl.innerText = secs.toString().padStart(2, '0');

4182:   }

4183: 

4184:   updateClock();

4185:   countdownIntervalId = setInterval(updateClock, 1000);

4186: }

4187: 

4188: // Particle Arc Confetti Explosion to Basket

4189: function triggerBasketConfetti(btn) {

4190:   if (!btn) return;

4191: 

4192:   const rect = btn.getBoundingClientRect();

4193:   const startX = rect.left + re