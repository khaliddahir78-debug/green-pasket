window.tunePlanWithAI = function(text) {

3233:     const query = text.toLowerCase();

3234:     let textResponse = '';

3235:     

3236:     if (query.includes('vegan')) {

3237:       plannerConfig.diet = 'vegan';

3238:       textResponse = 'I have adjusted your dietary profile to Vegan. Re-indexing plant-based candidates from catalog...';

3239:     } else if (query.includes('vegetarian')) {

3240:       plannerConfig.diet = 'vegetarian';

3241:       textResponse = 'Profile adjusted to Vegetarian. Sourcing fresh organic dairy alternatives and produce...';

3242:     } else if (query.includes('gluten')) {

3243:       plannerConfig.diet = 'gluten-free';

3244:       textResponse = 'Enforcing strict Gluten-Free standards. Filtered all items with gluten triggers...';

3245:     } else if (query.includes('protein') || query.includes('fitness')) {

3246:       plannerConfig.goal = 'fitness';

3247:       textResponse = 'Targeting active Strength & Fitness. Increased macro limits and high-protein kits...';

3248:     } else if (query.includes('weight') || query.includes('diet')) {

3249:       plannerConfig.goal = 'weight-loss';

3250:       textResponse = 'Targeting Weight Management. Trimmed portion sizes and high-calorie toppings...';

3251:     } else if (query.includes('honey')) {

3252:       if (!plannerConfig.allergies.includes('honey')) plannerConfig.allergies.push('honey');

3253:       textResponse = 'Added honey to allergy triggers. Excluding wildflower honey ingredients...';

3254:     } else if (query.includes('nut') || query.includes('peanut') || query.includes('almond')) {

3255:       if (!plannerConfig.allergies.includes('nuts')) {

3256:         plannerConfig.allergies.push('nuts');

3257:         plannerConfig.allergies.push('almond');

3258:       }

3259:       textResponse = 'Added nuts & almonds to exclusion list. Re-allocating nut-free snack options...';

3260:     } else if (query.includes('cheap') || query.includes('budget') || query.includes('low cost')) {

3261:       plannerConfig.budget = 35;

3262:       textResponse = 'Optimizing for budget friendly options under $40...';

3263:     } else {

3264:       textResponse = `Applying adjustment instructions for "${text}". Sourcing alternative crops from cooperative registry...`;

3265:     }

3266: 

3267:     plannerIsScanning = true;

3268:     renderPlannerUI();

3269:     

3270:     setTimeout(() => {

3271:       plannerIsScanning = false;

3272:       compileNewPlan();

3273:       plannerTuningLogs.push({ sender: 'user', text: text });

3274:       plannerTuningLogs.push({ sender: 'ai', text: textResponse });

3275:       renderPlannerUI();

3276:       

3277:       const chatLogs = document.querySelector('#tuning-chat-messages');

3278:       if (chatLogs) {

3279:         chatLogs.scrollTop = chatLogs.scrollHeight;

3280:       }

The above content does NOT show the entire file contents. If you need to view any lines of the file which were not shown to complete your task, call this tool again to view those lines.


=========================================
STEP 83 - SOURCE view_file_output - SIZE 3922
=========================================

The following code has been modified to include a line number before every line, in the format: <line_number>: <original_line>. Please note that any changes targeting the original code should remove the line number, colon, and leading space.
3280:       }

3281:     }