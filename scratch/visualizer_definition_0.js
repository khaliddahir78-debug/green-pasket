function render3DBoxVisualizer() {\n  const glassContainer = document.querySelector('#3d-glass-box-container');\n  if (!glassContainer) return;\n\n  // Clear previous items (keep faces)\n  glassContainer.innerHTML = `\n    <div class=\"glass-box-face front\"></div>\n    <div class=\"glass-box-face back\"></div>\n    <div class=\"glass-box-face left\"></div>\n    <div class=\"glass-box-face right\"></div>\n    <div class=\"glass-box-face top\"></div>\n    <div class=\"glass-box-face bottom\"></div>\n  `;\n\n  // Define emoji pool for 3D box based on diet\n  const dietPools = {\n    vegan: ['🥦', '🥬', '🍎', '🥕', '🍓', '🥑', '🍅', '🥒'],\n    vegetarian: ['🥦', '🥚', '🥛', '🍯', '🥥', '🍓', '🍎', '🌽'],\n    'gluten-free': ['🍎', '🍓', '🥑', '🥚', '🥛', '🍯', '🥕', '🍊'],\n    'high-protein': ['🥜', '🥦', '🥚', '🥛', '🥑', '🥬', '🍌', '🥭']\n  };\n\n  const activeDiet = subscriptionConfig.diet || 'vegetarian';\n  const rawPool = dietPools[activeDiet] || dietPools.vegetarian;\n\n  // Map box size to item count\n  const sizeCounts = { Small: 4, Medium: 6, Large: 8 };\n  const maxItems = sizeCounts[subscriptionConfig.size] || 6;\n\n  // Filter out any items the user has blacklisted (excluded) from their customizations\n  let activePool = rawPool.filter((item, idx) => {\n    // Generate a mock product ID mapping\n    const mockId = idx + 100; \n    return !boxCustomizati
<truncated 16587 bytes>

=========================================
STEP 91 - SOURCE view_file_output - SIZE 1310
=========================================

The following code has been modified to include a line number before every line, in the format: <line_number>: <original_line>. Please note that any changes targeting the original code should remove the line number, colon, and leading space.
3418:   }

3419: }

3420: 

3421: // --- CONFIGURATOR UTILITY ---

3422: function updateConfiguratorSummary() {

3423:   const summaryEl = document.querySelector('#configurator-summary');

3424:   if (summaryEl) {

3425:     summaryEl.innerHTML = `

3426:       <strong>Custom Plan Summary:</strong> Selected <strong>${subscriptionConfig.tier.toUpperCase()} Box</strong> (${subscriptionConfig.size} Size), delivered <strong>${subscriptionConfig.frequency}</strong> on <strong>${subscriptionConfig.day}s</strong>. Preferred Diet: <strong>${subscriptionConfig.diet}</strong>.

3427:     `;

3428:   }

3429: }

3430: 

3431: // --- BASKET OPERATIONS ---

3432: function addToBasket(item) {

3433:   const existing = basket.find(i => i.id === item.id);

3434:   if (existing) {

3435:     existing.quantity += 1;

3436:   } else {

3437:     basket.push({ 

3438:       id: item.id,

The above content does NOT show the entire file contents. If you need to view any lines of the file which were not shown to complete your task, call this tool again to view those lines.


=========================================
STEP 92 - SOURCE replace_file_content - SIZE 1976
=========================================
"// --- CONFIGURATOR UTILITY ---\nfunction updateConfiguratorSummary() {\n  const summaryEl = document.querySelector('#configurator-summary');\n  if (summaryEl) {\n    summaryEl.innerHTML = `\n      <strong>Custom Plan Summary:</strong> Selected <strong>${subscriptionConfig.tier.toUpperCase()} Box</strong> (${subscriptionConfig.size} Size), delivered <strong>${subscriptionConfig.frequency}</strong> on <strong>${subscriptionConfig.day}s</strong>. Preferred Diet: <strong>${subscriptionConfig.diet}</strong>.\n    `;\n  }\n  render3DBoxVisualizer();\n}\n\n// Cinematic 3D Box Simulator Engine\nfunction render3DBoxVisualizer() {\n  const glassContainer = document.querySelector('#3d-glass-box-container');\n  if (!glassContainer) return;\n\n  // Clear previous items (keep faces)\n  glassContainer.innerHTML = `\n    <div class=\"glass-box-face front\"></div>\n    <div class=\"glass-box-face back\"></div>\n    <div class=\"glass-box-face left\"></div>\n    <div class=\"glass-box-face right\"></div>\n    <div class=\"glass-box-face top\"></div>\n    <div class=\"glass-box-face bottom\"></div>\n  `;\n\n  // Define emoji pool for 3D box based on diet\n  const dietPools = {\n    vegan: ['🥦', '🥬', '🍎', '🥕', '🍓', '🥑', '🍅', '🥒'],\n    vegetarian: ['🥦', '🥚', '🥛', '🍯', '🥥', '🍓', '🍎', '🌽'],\n    'gluten-free': ['🍎', '🍓', '🥑', '🥚', '🥛', '🍯', '🥕', '🍊'],\n    'high-protein': ['🥜', '🥦', '🥚', '🥛', '🥑', '🥬', '🍌', '🥭']\n  };\n\n  const activeDiet = subscriptionConfig.diet || 'vegetarian';\n  const rawPool = dietPools[activeDiet] || dietPools.vegetarian;\n\n  // Map box size to item count\n  const sizeCounts = { Small: 4, Medium: 6, Large: 8 };\n  const maxItems = sizeCounts[subscriptionConfig.size] || 6;\n\n  // Filter out any items the user has blacklisted (excluded) from their customizations\n  let activePool = rawPool.filter((item, idx) => {\n    // Generate a mock product ID mapping\n    const mockId = idx + 100; \n    return !boxCustomizati
<truncated 16469 bytes>

=========================================
STEP 107 - SOURCE view_file_output - SIZE 1236
=========================================

The following code has been modified to include a line number before every line, in the format: <line_number>: <original_line>. Please note that any changes targeting the original code should remove the line number, colon, and leading space.
2130:     } else if (farmersActiveTab === 'booking') {

2131:       initFarmBookingForm();

2132:       initFarmersSowingTimeline();

2133:     }

2134:   }

2135:   initScrollRevealObserver();

2136: }

2137: 

2138: function attachEventListeners() {

2139:   // Navigation tabs switching

2140:   document.querySelectorAll('[data-tab]').forEach(el => {

2141:     el.addEventListener('click', (e) => {

2142:       const btn = e.target.closest('[data-tab]');

2143:       if (!btn) return;

2144:       const tab = btn.getAttribute('data-tab');

2145:       currentTab = tab;

2146: 

2147:       // Clean up scroll-driven hero listener if switching away from home

2148:       if (window.currentHeroCleanup) {

2149:         window.currentHeroCleanup();

2150:         window.currentHeroCleanup = null;

The above content does NOT show the entire file contents. If you need to view any lines of the file which were not shown to complete your task, call this tool again to view those lines.


=========================================
STEP 108 - SOURCE replace_file_content - SIZE 211
=========================================
"    }\n  } else if (currentTab === 'subscriptions') {\n    if (!activeSubscription) {\n      render3DBoxVisualizer();\n    } else {\n      renderActiveDashboard();\n    }\n  }\n  initScrollRevealObserver();\n}"

=========================================
STEP 112 - SOURCE replace_file_content - SIZE 911
=========================================
"      if (tab === 'shop') {\n        renderShopProducts();\n      } else if (tab === 'subscriptions') {\n        if (!activeSubscription) {\n          render3DBoxVisualizer();\n        } else {\n          renderActiveDashboard();\n        }\n      } else if (tab === 'planner') {\n        initPlannerPage();\n      } else if (tab === 'farmers') {\n        initFarmersHub();\n        if (farmersActiveTab === 'growers') {\n          renderFarmersList();\n        } else if (farmersActiveTab === 'map') {\n          renderFarmersMap();\n          renderFarmersRegistry();\n        } else if (farmersActiveTab === 'booking') {\n          initFarmBookingForm();\n          initFarmersSowingTimeline();\n        }\n      } else if (tab === 'blog') {\n        renderBlogList();\n      } else if (tab === 'home') {\n        initHeroAnimation();\n      } else if (tab === 'about') {\n        initAboutPage();\n      }"

=========================================
STEP 115 - SOURCE view_file_output - SIZE 2928
=========================================

The following code has been modified to include a line number before every line, in the format: <line_number>: <original_line>. Please note that any changes targeting the original code should remove the line number, colon, and leading space.
2320:           b.classList.remove('active');

2321:         }

2322:       });

2323:       updateConfiguratorSummary();

2324:       document.querySelector('#box-configurator').scrollIntoView({ behavior: 'smooth' });

2325:     });

2326:   });

2327: 

2328:   // Build My Box Action

2329:   const buildBoxCta = document.querySelector('#build-box-cta');

2330:   if (buildBoxCta) {

2331:     buildBoxCta.addEventListener('click', () => {

2332:       const prices = { student: 19.99, single: 29.99, family: 49.99, fitness: 39.99 };

2333:       const selectedBoxName = `${subscriptionConfig.tier.charAt(0).toUpperCase() + subscriptionConfig.tier.slice(1)} Weekly Box`;

2334:       const price = prices[subscriptionConfig.tier] || 29.99;

2335:       

2336:       addToBasket({

2337:         id: `box-${subscriptionConfig.tier}`,

2338:         name: selectedBoxName,

2339:         price: price,

2340:         unit: `${subscriptionConfig.size} (${subscriptionConfig.frequency})`

2341:       });

2342: 

2343:       const successArea = document.querySelector('#sub-success-message');

2344:       if (successArea) {

2345:         successArea.innerHTML = `

2346:           <div class="success-msg">

2347:             Success! Added ${selectedBoxName} (${subscriptionConfig.size} Size, ${subscriptionConfig.frequency}, Delivery: ${subscriptionConfig.day}) to basket.

2348:           </div>

2349:         `;

2350:         setTimeout(() => { successArea.innerHTML = ''; }, 6000);

2351:       }

2352:     });

2353:   }

2354: 

2355:   // AI Meal Planner Action & Rebuild

2356:   window.initPlannerPage = function() {

2357:     const setupView = document.querySelector('#planner-setup-view');

2358:     const outputDisplay = document.querySelector('#planner-output-display');

2359:     if (!setupView || !outputDisplay) return;

2360: 

2361:     // Setup mode switcher listeners

2362:     const modeQuizBtn = document.querySelector('#mode-quiz-btn');

2363:     const modeQuickBtn = document.querySelector('#mode-quick-btn');

2364:     

2365:     if (modeQuizBtn) {

2366:       modeQuizBtn.addEventListener('click', () => {

2367:         plannerIsQuizMode = true;

2368:         if (modeQuizBtn) modeQuizBtn.classList.add('active');

2369:         if (modeQuickBtn) modeQuickBtn.classList.remove('active');

2370:         renderPlannerUI();

2371:       });

2372:     }

2373:     

2374:     if (modeQuickBtn) {

2375:       modeQuickBtn.addEventListener('click', () => {

The above content does NOT show the entire file contents. If you need to view any lines of the file which were not shown to complete your task, call this tool again to view those lines.


=========================================
STEP 116 - SOURCE replace_file_content - SIZE 2070
=========================================
"  // Build My Box Action\n  const buildBoxCta = document.querySelector('#build-box-cta');\n  if (buildBoxCta) {\n    buildBoxCta.addEventListener('click', () => {\n      const prices = { student: 19.99, single: 29.99, family: 49.99, fitness: 39.99 };\n      const selectedBoxName = `${subscriptionConfig.tier.charAt(0).toUpperCase() + subscriptionConfig.tier.slice(1)} Weekly Box`;\n      const price = prices[subscriptionConfig.tier] || 29.99;\n      \n      // Dynamic Confetti stream arc to basket\n      triggerBasketConfetti(buildBoxCta);\n\n      addToBasket({\n        id: `box-${subscriptionConfig.tier}`,\n        name: selectedBoxName,\n        price: price,\n        unit: `${subscriptionConfig.size} (${subscriptionConfig.frequency})`\n      });\n\n      // Save Active Subscription\n      activeSubscription = {\n        tier: subscriptionConfig.tier,\n        size: subscriptionConfig.size,\n        frequency: subscriptionConfig.frequency,\n        diet: subscriptionConfig.diet,\n        day: subscriptionConfig.day,\n        price: price,\n        status: 'active'\n      };\n\n      const successArea = document.querySelector('#sub-success-message');\n      if (successArea) {\n        successArea.innerHTML = `\n          <div class=\"success-msg\" style=\"background-color: var(--color-primary-light); color: var(--color-primary); border-color: var(--color-primary);\">\n            Success! Initiating your ${selectedBoxName} subscription...\n          </div>\n        `;\n      }\n\n      // Smooth transition to Active Subscription Dashboard\n      setTimeout(() => {\n        renderApp();\n      }, 1400);\n    });\n  }\n\n  // Active Subscription Dashboard Event Listeners\n  const subStatusToggle = document.querySelector('#sub-status-toggle');\n  if (subStatusToggle) {\n    subStatusToggle.addEventListener('click', () => {\n      if (activeSubscription) {\n        activeSubscription.status = activeSubscription.status === 'active' ? 'paused' : 'active';\n        renderApp();\n      }\n    });\n  }\n\n  const subEdit
<truncated 950 bytes>

=========================================
STEP 164 - SOURCE view_file_output - SIZE 3927
=========================================

The following code has been modified to include a line number before every line, in the format: <line_number>: <original_line>. Please note that any changes targeting the original code should remove the line number, colon, and leading space.
1: import './style.css';

2: 

3: // --- MOCK DATABASE ---

4: const PRODUCTS = [

5:   // Category: fruits & vegetables (Fresh Produce) - 8 items

6:   { id: 1, name: 'Organic Red Apples', category: 'Fresh Produce', price: 4.49, desc: 'Crisp, sweet, and hand-picked from Sunroot orchards.', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'vegan', availability: 'in stock', grade: 'standard', unit: '1kg' },

7:   { id: 2, name: 'Organic Bananas', category: 'Fresh Produce', price: 2.99, desc: 'Sweet, energy-dense certified organic bananas.', image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=600&q=80', origin: 'imported organic', diet: 'vegan', availability: 'in stock', grade: 'budget', unit: '1 bunch' },

8:   { id: 3, name: 'Organic Strawberries', category: 'Fresh Produce', price: 6.99, desc: 'Sweet and juicy pesticide-free garden fresh strawberries.', image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'vegan', availability: 'seasonal', grade: 'premium', unit: '400g' },

9:   { id: 4, name: 'Organic Heirloom Tomatoes', category: 'Fresh Produce', price: 5.99, desc: 'Perfectly vine-ripened, colorful garden tomatoes.', image: 'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'vegan', availability: 'in stock', grade: 'premium', unit: '500g' },

10:   { id: 5, name: 'Organic Cucumbers', category: 'Fresh Produce', pric
<truncated 45282 bytes>
o-1544005313-94ddf0286d