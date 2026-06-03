window.tunePlanWithAI = function(text) {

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

3078:   }