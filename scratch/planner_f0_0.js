initPlannerPage();\n      } else if (tab === 'farmers') {\n        initFarmersHub();\n        if (farmersActiveTab === 'growers') {\n          renderFarmersList();\n        } else if (farmersActiveTab === 'map') {\n          renderFarmersMap();\n          renderFarmersRegistry();\n        } else if (farmersActiveTab === 'booking') {\n          initFarmBookingForm();\n          initFarmersSowingTimeline();\n        }\n      } else if (tab === 'blog') {\n        renderBlogList();\n      } else if (tab === 'home') {\n        initHeroAnimation();\n      } else if (tab === 'about') {\n        initAboutPage();\n      }"

=========================================
STEP 98 - SOURCE replace_file_content - SIZE 618
=========================================
"  attachEventListeners();\n  if (currentTab === 'home') {\n    initHeroAnimation();\n    initHomeInteractiveFeatures();\n  } else if (currentTab === 'about') {\n    initAboutPage();\n  } else if (currentTab === 'planner') {\n    initPlannerPage();\n  } else if (currentTab === 'farmers') {\n    initFarmersHub();\n    if (farmersActiveTab === 'growers') {\n      renderFarmersList();\n    } else if (farmersActiveTab === 'map') {\n      renderFarmersMap();\n      renderFarmersRegistry();\n    } else if (farmersActiveTab === 'booking') {\n      initFarmBookingForm();\n      initFarmersSowingTimeline();\n    }\n  }"

=========================================
STEP 101 - SOURCE view_file_output - SIZE 888
=========================================

The following code has been modified to include a line number before every line, in the format: <line_number>: <original_line>. Please note that any changes targeting the original code should remove the line number, colon, and leading space.
5100:   });

5101: }

5102: 

5103: // --- INIT ---

5104: document.addEventListener('DOMContentLoaded', () => {

5105:   renderApp();

5106:   renderShopProducts();

5107:   renderFarmersList();

5108:   renderBlogList();

5109: });

5110: 

5111: if (document.readyState === 'interactive' || document.readyState === 'complete') {

5112:   renderApp();

5113:   renderShopProducts();

5114:   renderFarmersList();

5115:   renderBlogList();

5116: }

5117: 
The above content does NOT show the entire file contents. If you need to view any lines of the file which were not shown to complete your task, call this tool again to view those lines.


=========================================
STEP 103 - SOURCE view_file_output - SIZE 1121
=========================================

The following code has been modified to include a line number before every line, in the format: <line_number>: <original_line>. Please note that any changes targeting the original code should remove the line number, colon, and leading space.
5085:     threshold: 0.08 // trigger when 8% visible

5086:   };

5087: 

5088:   const observer = new IntersectionObserver((entries, self) => {

5089:     entries.forEach(entry => {

5090:       if (entry.isIntersecting) {

5091:         entry.target.classList.add('is-visible');

5092:         self.unobserve(entry.target); // stop observing once shown

5093:       }

5094:     });

5095:   }, options);

5096: 

5097:   // Observe all elements with class 'scroll-reveal'

5098:   document.querySelectorAll('.scroll-reveal').forEach(el => {

5099:     observer.observe(el);

5100:   });

5101: }

5102: 

5103: // --- INIT ---

5104: document.addEventListener('DOMContentLoaded', () => {

The above content does NOT show the entire file contents. If you need to view any lines of the file which were not shown to complete your task, call this tool again to view those lines.


=========================================
STEP 104 - SOURCE replace_file_content - SIZE 2069
=========================================
"  // AI Meal Planner Action & Rebuild\n  window.initPlannerPage = function() {\n    const setupView = document.querySelector('#planner-setup-view');\n    const outputDisplay = document.querySelector('#planner-output-display');\n    if (!setupView || !outputDisplay) return;\n\n    // Setup mode switcher listeners\n    const modeQuizBtn = document.querySelector('#mode-quiz-btn');\n    const modeQuickBtn = document.querySelector('#mode-quick-btn');\n    \n    if (modeQuizBtn) {\n      modeQuizBtn.addEventListener('click', () => {\n        plannerIsQuizMode = true;\n        if (modeQuizBtn) modeQuizBtn.classList.add('active');\n        if (modeQuickBtn) modeQuickBtn.classList.remove('active');\n        renderPlannerUI();\n      });\n    }\n    \n    if (modeQuickBtn) {\n      modeQuickBtn.addEventListener('click', () => {\n        plannerIsQuizMode = false;\n        if (modeQuickBtn) modeQuickBtn.classList.add('active');\n        if (modeQuizBtn) modeQuizBtn.classList.remove('active');\n        renderPlannerUI();\n      });\n    }\n\n    renderPlannerUI();\n  };\n\n  window.renderPlannerUI = function() {\n    const setupView = document.querySelector('#planner-setup-view');\n    const outputDisplay = document.querySelector('#planner-output-display');\n    if (!setupView || !outputDisplay) return;\n\n    // --- 1. RENDER LEFT CONFIG SIDEBAR ---\n    if (plannerIsQuizMode) {\n      // Quiz Mode Setup HTML\n      const progressPercent = ((plannerWizardStep - 1) / 3) * 100;\n      \n      let stepContentHTML = '';\n      if (plannerWizardStep === 1) {\n        stepContentHTML = `\n          <h3 style=\"color: var(--color-primary); margin-bottom: 4px;\">Primary Goal</h3>\n          <p style=\"font-size: 0.82rem; margin-bottom: var(--spacing-md); color: var(--color-text-muted);\">What is your core health or lifestyle focus?</p>\n          \n          <div class=\"goal-choice-card ${plannerConfig.goal === 'clean-eating' ? 'active' : ''}\" data-goal-val=\"clean-eating\">\n            <div class=\"goal-card-icon\">🥗</div>\
<truncated 45727 bytes>

=========================================
STEP 113 - SOURCE view_file_output - SIZE 3600
=========================================

The following code has been modified to include a line number before every line, in the format: <line_number>: <original_line>. Please note that any changes targeting the original code should remove the line number, colon, and leading space.
3020:       days: generatedDays,

3021:       totalCost: totalCost,

3022:       avgCalories: avgCalories,

3023:       carbonSaved: carbonSaved

3024:     };

3025:   };

3026: 

3027:   // Tune plan with text queries

3028:   window.tunePlanWithAI = function(text) {

3029:     const query = text.toLowerCase();

3030:     let textResponse = '';

3031:     

3032:     if (query.includes('vegan')) {

3033:       plannerConfig.diet = 'vegan';

3034:       textResponse = 'I have adjusted your dietary profile to Vegan. Re-indexing plant-based candidates from catalog...';

3035:     } else if (query.includes('vegetarian')) {

3036:       plannerConfig.diet = 'vegetarian';

3037:       textResponse = 'Profile adjusted to Vegetarian. Sourcing fresh organic dairy alternatives and produce...';

3038:     } else if (query.includes('gluten')) {

3039:       plannerConfig.diet = 'gluten-free';

3040:       textResponse = 'Enforcing strict Gluten-Free standards. Filtered all items with gluten triggers...';

3041:     } else if (query.includes('protein') || query.includes('fitness')) {

3042:       plannerConfig.goal = 'fitness';

3043:       textResponse = 'Targeting active Strength & Fitness. Increased macro limits and high-protein kits...';

3044:     } else if (query.includes('weight') || query.includes('diet')) {

3045:       plannerConfig.goal = 'weight-loss';

3046:       textResponse = 'Targeting Weight Management. Trimmed portion sizes and high-calorie toppings...';

3047:     } else if (query.includes('honey')) {

3048:       if (!plannerConfig.allergies.includes('honey')) plannerConfig.allergies.push('honey');

3049:       textResponse = 'Added honey to allergy triggers. Excluding wildflower honey ingredients...';

3050:     } else if (query.includes('nut') || query.includes('peanut') || query.includes('almond')) {

3051:       if (!plannerConfig.allergies.includes('nuts')) {

3052:         plannerConfig.allergies.push('nuts');

3053:         plannerConfig.allergies.push('almond');

3054:       }

3055:       textResponse = 'Added nuts & almonds to exclusion list. Re-allocating nut-free snack options...';

3056:     } else if (query.includes('cheap') || query.includes('budget') || query.includes('low cost')) {

3057:       plannerConfig.budget = 35;

3058:       textResponse = 'Optimizing for budget friendly options under $40...';

3059:     } else {

3060:       textResponse = `Applying adjustment instructions for "${text}". Sourcing alternative crops from cooperative registry...`;

3061:     }

3062: 

3063:     plannerIsScanning = true;

3064:     renderPlannerUI();

3065:     

3066:     setTimeout(() => {

3067:       plannerIsScanning = false;

3068:       compileNewPlan();

3069:       plannerTuningLogs.push({ sender: 'user', text: text });

3070:       plannerTuningLogs.push({ sender: 'ai', text: textResponse });

3071:       renderPlannerUI();

3072:       

3073:       const chatLogs = document.querySelector('#tuning-chat-messages');

3074:       if (chatLogs) {

3075:         chatLogs.scrollTop = chatLogs.scrollHeight;

3076:       }

3077:     }, 700);

3078:   };

3079: 

3080:   // FAQ Chatbot Actions

The above content does NOT show the entire file contents. If you need to view any lines of the file which were not shown to complete your task, call this tool again to view those lines.
