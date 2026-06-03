render3DBoxVisualizer();
        } else {
          renderActiveDashboard();
        }
      } else if (tab === 'planner') {
        initPlannerPage();
      } else if (tab === 'farmers') {
        initFarmersHub();
        if (farmersActiveTab === 'growers') {
          renderFarmersList();
        } else if (farmersActiveTab === 'map') {
          renderFarmersMap();
          renderFarmersRegistry();
        } else if (farmersActiveTab === 'booking') {
          initFarmBookingForm();
          initFarmersSowingTimeline();
        }
      } else if (tab === 'blog') {
        renderBlogList();
      } else if (tab === 'home') {
        initHeroAnimation();
      } else if (tab === 'about') {
        initAboutPage();
      }"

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
"  // Build My Box Action
  const buildBoxCta = document.querySelector('#build-box-cta');
  if (buildBoxCta) {
    buildBoxCta.addEventListener('click', () => {
      const prices = { student: 19.99, single: 29.99, family: 49.99, fitness: 39.99 }