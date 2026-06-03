window.renderPlannerUI = function() {"}
{"File":"c:\\Users\\Tko\\Desktop\\GreenBasket\\src\\main.js","LineNumber":2584,"LineContent":"    // --- 1. RENDER LEFT CONFIG SIDEBAR ---"}
{"File":"c:\\Users\\Tko\\Desktop\\GreenBasket\\src\\main.js","LineNumber":2787,"LineContent":"    // --- 2. RENDER RIGHT DISPLAY PANEL ---"}
{"File":"c:\\Users\\Tko\\Desktop\\GreenBasket\\src\\main.js","LineNumber":3059,"LineContent":"    // --- 3. BIND EVENTS TO RENDERED ELEMENTS ---"}
{"File":"c:\\Users\\Tko\\Desktop\\GreenBasket\\src\\main.js","LineNumber":3074,"LineContent":"          renderPlannerUI();"}
{"File":"c:\\Users\\Tko\\Desktop\\GreenBasket\\src\\main.js","LineNumber":3085,"LineContent":"          renderPlannerUI();"}
{"File":"c:\\Users\\Tko\\Desktop\\GreenBasket\\src\\main.js","LineNumber":3096,"LineContent":"        renderPlannerUI();"}
{"File":"c:\\Users\\Tko\\Desktop\\GreenBasket\\src\\main.js","LineNumber":3105,"LineContent":"        renderPlannerUI();"}
{"File":"c:\\Users\\Tko\\Desktop\\GreenBasket\\src\\main.js","LineNumber":3118,"LineContent":"          renderPlannerUI();"}
{"File":"c:\\Users\\Tko\\Desktop\\GreenBasket\\src\\main.js","LineNumber":3142,"LineContent":"        renderPlannerUI();"}
(...118 more results not shown)
========================================

--- STEP 39 (type=VIEW_FILE) ---
Created At: 2026-06-02T18:12:20Z
Completed At: 2026-06-02T18:12:20Z
File Path: `file:///c:/Users/Tko/Desktop/GreenBasket/src/main.js`
Total Lines: 8254
Total Bytes: 451635
Showing lines 4350 to 5149
The following code has been modified to include a line number before every line, in the format: <line_number>: <original_line>. Please note that any changes targeting the original code should remove the line number, colon, and leading space.
4350:   

4351:   setTimeout(() => toast.classList.add('show'), 50);

4352:   

4353:   setTimeout(() => {

4354:     toast.classList.remove('show');

4355:     setTimeout(() => toast.remove(), 400);

4356:   }, 2500);

4357: }

4358: 

4359: function renderBasketList() {

4360:   const drawer = document.querySelector('#basket-drawer');

4361:   if (!drawer) return;

4362: 

4363:   const subtotal = basket.reduce((sum, item) => sum + (item.price * item.quantity), 0);

4364:   const discountAmt = subtotal * appliedDiscount;

4365:   const rawShipping = (subtotal >= 35 || subtotal === 0 || freeShippingPromo) ? 0 : 3.99;

4366:   const total = Math.max(0, subtotal - discountAmt + rawShipping);

4367: 

4368:   // Calculate Eco Savings

4369:   // Packaging offsets: jars: 2.5kg, crate: 1.5kg, mesh: 0.8kg

4370:   let packagingOffset = 0.8;

4371:   if (selectedPackaging === 'jars') packagingOffset = 2.5;

4372:   else if (selectedPackaging === 'crate') packagingOffset = 1.5;

4373: 

4374:   // Delivery slot offsets: Carbon-Neutral slots give +1.2kg offset

4375:   const isCarbonNeutralSlot = selectedDeliverySlot.includes('Morning') || selectedDeliverySlot.includes('Evening');

4376:   const deliveryOffset = isCarbonNeutralSlot ? 1.2 : 0;

4377: 

4378:   const itemsOffset = basket.reduce((sum, item) => sum + (item.quantity * 0.45), 0);

4379:   const ecoSavedKg = basket.length > 0 ? (itemsOffset + packagingOffset + deliveryOffset) : 0;

4380:   const ecoPercent = Math.min((ecoSavedKg / 8) * 100, 100);

4381: 

4382:   let ecoGrade = 'B Transit footprint';

4383:   if (ecoSavedKg >= 5
<truncated 37063 bytes>

5101:     });

5102:   }

5103: 

5104:   const completeCheckoutBtn = drawer.querySelector('#btn-complete-checkout');

5105:   if (completeCheckoutBtn) {

5106:     completeCheckoutBtn.addEventListener('click', () => {

5107:       const errorMsg = drawer.querySelector('#payment-error-msg');

5108:       if (!paymentCardInfo.number || !paymentCardInfo.name || !paymentCardInfo.expiry || !paymentCardInfo.cvv) {

5109:         if (errorMsg) {

5110:           errorMsg.textContent = 'Please fill out all payment fields.';

5111:           errorMsg.style.display = 'block';

5112:         }

5113:         return;

5114:       }

5115:       checkoutStep = 3.5;

5116:       renderBasketList();

5117: 

5118:       setTimeout(() => {

5119:         checkoutStep = 4;

5120:         renderBasketList();

5121:       }, 2000);

5122:     });

5123:   }

5124: }

5125: 

5126: function removeBasketItemWithAnimation(id, cardElement) {

5127:   cardElement.classList.add('deleting');

5128:   setTimeout(() => {

5129:     basket = basket.filter(item => item.id != id);

5130:     updateBasketCount();

5131:     renderBasketList();

5132:   }, 400);

5133: }

5134: 

5135: function triggerConfetti() {

5136:   const holder = document.querySelector('.confetti-holder');

5137:   if (!holder) return;

5138:   holder.innerHTML = '';

5139:   const colors = ['#AACC91', '#F7F8F4', '#D4AF37', '#8F9779'];

5140:   for (let i = 0; i < 60; i++) {

5141:     const p = document.createElement('div');

5142:     p.className = 'confetti-piece';

5143:     p.style.left = `${Math.random() * 100}%`;

5144:     p.style.background = colors[Math.floor(Math.random() * colors.length)];

5145:     p.style.animationDelay = `${Math.random() * 1.5}s`;

5146:     p.style.animationDuration = `${1.8 + Math.random() * 2}s`;

5147:     holder.appendChild(p);

5148:   }

5149: }

The above content does NOT show the entire file contents. If you need to view any lines of the file which were not shown to complete your task, call this tool again to view those lines.

========================================

--- STEP 49 (type=VIEW_FILE) ---
Created At: 2026-06-02T18:12:31Z
Completed At: 2026-06-02T18:12:31Z
File Path: `file:///c:/Users/Tko/Desktop/GreenBasket/src/main.js`
Total Lines: 8254
Total Bytes: 451635
Showing lines 4250 to 4350
The following code has been modified to include a line number before every line, in the format: <line_number>: <original_line>. Please note that any changes targeting the original code should remove the line number, colon, and leading space.
4250:         <button class="btn btn-secondary" id="modal-pause-alternative" style="padding: 10px 20px; font-size: 0.82rem; font-weight: 800; border-radius: 20px;">Pause Instead</button>

4251:         <button class="btn btn-accent" id="modal-confirm-cancel" style="padding: 10px 20px; font-size: 0.82rem; font-weight: 800; border-radius: 20px; background: var(--color-accent-brown); color: #fff;">Confirm Cancellation</button>

4252:         <button class="btn btn-secondary" id="modal-close" style="padding: 10px 20px; font-size: 0.82rem; font-weight: 800; border-radius: 20px; border-color: transparent;">Nevermind</button>

4253:       </div>

4254:     </div>

4255:   `;

4256:   document.body.appendChild(overlay);

4257: 

4258:   document.querySelector('#modal-close').addEventListener('click', () => {

4259:     overlay.remove();

4260:   });

4261: 

4262:   document.querySelector('#modal-pause-alternative').addEventListener('click', () => {

4263:     if (activeSubscription) {

4264:       activeSubscription.status = 'paused';

4265:     }

4266:     overlay.remove();

4267:     renderApp();

4268:     renderActiveDashboard();

4269:   });

4270: 

4271:   document.querySelector('#modal-confirm-cancel').addEventListener('click', () => {

4272:     // Delete subscription

4273:     activeSubscription = null;

4274:     boxCustomizations.excludedIds = [];

4275:     overlay.remove();

4276:     

4277:     // Smooth transition back to builder

4278:     renderApp();

4279:     render3DBoxVisualizer();

4280:   });

4281: }

4282: 

4283: // --- BASKET OPERATIONS ---

4284: function
<truncated 482 bytes>
asketToast(item.name);

4301:   

4302:   const basketDrawer = document.querySelector('#basket-drawer');

4303:   if (basketDrawer && basketDrawer.classList.contains('open')) {

4304:     renderBasketList();

4305:   }

4306: }

4307: 

4308: function removeFromBasket(id) {

4309:   basket = basket.filter(item => item.id != id && item.id !== id);

4310:   updateBasketCount();

4311:   renderBasketList();

4312: }

4313: 

4314: function updateBasketCount() {

4315:   const totalQty = basket.reduce((total, item) => total + item.quantity, 0);

4316:   document.querySelectorAll('.basket-badge').forEach(badge => {

4317:     badge.textContent = totalQty;

4318:   });

4319: }

4320: 

4321: function triggerBadgeBounce() {

4322:   document.querySelectorAll('.basket-btn').forEach(btn => {

4323:     const badge = btn.querySelector('.basket-badge');

4324:     if (badge) {

4325:       badge.classList.remove('bounce');

4326:       void badge.offsetWidth; // Force reflow

4327:       badge.classList.add('bounce');

4328:     }

4329:   });

4330: }

4331: 

4332: function showBasketToast(itemName) {

4333:   let container = document.querySelector('#basket-toast-container');

4334:   if (!container) {

4335:     container = document.createElement('div');

4336:     container.id = 'basket-toast-container';

4337:     document.body.appendChild(container);

4338:   }

4339:   

4340:   const toast = document.createElement('div');

4341:   toast.className = 'basket-toast';

4342:   toast.innerHTML = `

4343:     <span class="basket-toast-icon">🥦</span>

4344:     <div>

4345:       <div style="font-weight: 700; font-size: 0.88rem; color:#fff;">Added to Basket!</div>

4346:       <div style="font-size: 0.78rem; color: var(--color-secondary);">${itemName}</div>

4347:     </div>

4348:   `;

4349:   container.appendChild(toast);

4350:   

The above content does NOT show the entire file contents. If you need to view any lines of the file which were not shown to complete your task, call this tool again to view those lines.

========================================

--- STEP 53 (type=VIEW_FILE) ---
Created At: 2026-06-02T18:12:36Z
Completed At: 2026-06-02T18:12:36Z
File Path: `file:///c:/Users/Tko/Desktop/GreenBasket/src/main.js`
Total Lines: 8254
Total Bytes: 451635
Showing lines 2150 to 2220
The following code has been modified to include a line number before every line, in the format: <line_number>: <original_line>. Please note that any changes targeting the original code should remove the line number, colon, and leading space.
2150:             <h4>AI Meal Planner</h4>

2151:             <p>Our personalized meal planner helps healthy eating feel simpler and builds personalized groceries suggestions.</p>

2152:           </div>

2153:           <div class="ai-showcase-card scroll-reveal" data-delay="3">

2154:             <div class="ai-showcase-icon">💬</div>

2155:             <h4>Chatbot FAQ</h4>

2156:             <p>Chatbot answers delivery, product, subscription, and return questions immediately to assist shoppers.</p>

2157:           </div>

2158:           <div class="ai-showcase-card scroll-reveal" data-delay="4">

2159:             <div class="ai-showcase-icon">📈</div>

2160:             <h4>Demand Forecasting</h4>

2161:             <p>Forecasts product demand by season and customer behaviors to help reduce food waste across our local farms network.</p>

2162:           </div>

2163:           <div class="ai-showcase-card scroll-reveal" data-delay="5">

2164:             <div class="ai-showcase-icon">⏰</div>

2165:             <h4>Freshness Alerts</h4>

2166:             <p>Automated inventory alerts notify packers before fresh produce expires to protect organic food quality.</p>

2167:           </div>

2168:           <div class="ai-showcase-card scroll-reveal" data-delay="6">

2169:             <div class="ai-showcase-icon">🚚</div>

2170:             <h4>Route Assistance</h4>

2171:             <p>Delivery route assistance plans optimal driving paths to improve delivery windows and reduce carbon footprint.</p>

2172:           </div>

2173:         </div>

2174:       </section>

<truncated 567 bytes>
id="article-modal-content">

2191:         <!-- Injected via JS -->

2192:       </div>

2193:     </div>

2194: 

2195:     <!-- FOOTER -->

2196:     <footer>

2197:       <div class="container footer-grid">

2198:         <div class="footer-about">

2199:           <h3>GreenBasket</h3>

2200:           <p>Fresh organic food, smarter daily choices.</p>

2201:           <p style="font-size: 0.85rem; margin-top: 10px;">GreenBasket Organic — certified products, transparent sourcing, smarter healthy shopping.</p>

2202:         </div>

2203:         

2204:         <div>

2205:           <h4>Product Categories</h4>

2206:           <ul class="footer-nav">

2207:             <li><button class="nav-link" data-tab="shop" style="padding: 0; color: #A7C8A0;">Fresh Produce</button></li>

2208:             <li><button class="nav-link" data-tab="shop" style="padding: 0; color: #A7C8A0;">Organic Pantry</button></li>

2209:             <li><button class="nav-link" data-tab="shop" style="padding: 0; color: #A7C8A0;">Dairy Alternatives</button></li>

2210:             <li><button class="nav-link" data-tab="shop" style="padding: 0; color: #A7C8A0;">Healthy Snacks</button></li>

2211:             <li><button class="nav-link" data-tab="subscriptions" style="padding: 0; color: #A7C8A0;">Weekly Boxes</button></li>

2212:           </ul>

2213:         </div>

2214:         

2215:         <div>

2216:           <h4>Quick Links</h4>

2217:           <ul class="footer-nav">

2218:             <li><button class="nav-link" data-tab="home" style="padding: 0; color: #A7C8A0;">Home</button></li>

2219:             <li><button class="nav-link" data-tab="planner" style="padding: 0; color: #A7C8A0;">AI Meal Planner</button></li>

2220:             <li><button class="nav-link" data-tab="farmers" style="padding: 0; color: #A7C8A0;">Our Farmers</button></li>

The above content does NOT show the entire file contents. If you need to view any lines of the file which were not shown to complete your task, call this tool again to view those lines.

========================================
