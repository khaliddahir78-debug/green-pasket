active');\n        renderPlannerUI();\n      });\n    }\n\n    renderPlannerUI();\n  };\n\n  window.renderPlannerUI = function() {\n    const setupView = document.querySelector('#planner-setup-view');\n    const outputDisplay = document.querySelector('#planner-output-display');\n    if (!setupView || !outputDisplay) return;\n\n    // --- 1. RENDER LEFT CONFIG SIDEBAR ---\n    if (plannerIsQuizMode) {\n      // Quiz Mode Setup HTML\n      const progressPercent = ((plannerWizardStep - 1) / 3) * 100;\n      \n      let stepContentHTML = '';\n      if (plannerWizardStep === 1) {\n        stepContentHTML = `\n          <h3 style=\"color: var(--color-primary); margin-bottom: 4px;\">Primary Goal</h3>\n          <p style=\"font-size: 0.82rem; margin-bottom: var(--spacing-md); color: var(--color-text-muted);\">What is your core health or lifestyle focus?</p>\n          \n          <div class=\"goal-choice-card ${plannerConfig.goal === 'clean-eating' ? 'active' : ''}\" data-goal-val=\"clean-eating\">\n            <div class=\"goal-card-icon\">🥗</div>\
<truncated 45727 bytes>

=========================================
STEP 113 - SOURCE view_file_output - SIZE 3600
=========================================

The following code has been modified to include a line number before every line, in the format: <line_number>: <original_line>. Please note that any changes targeting the original code should remove the line number, colon, and leading space.
days: generatedDays,

totalCost: totalCost,

avgCalories: avgCalories,

carbonSaved: carbonSaved

};

};



// Tune plan with text queries

window.tunePlanWithAI = function(text) {

const query = text.toLowerCase();

let textResponse = '';



if (query.includes('vegan')) {

plannerConfig.diet = 'vegan';

textResponse = 'I have adjusted your dietary profile to Vegan. Re-indexing plant-based candidates from catalog...';

} else if (query.includes('vegetarian')) {

plannerConfig.diet = 'vegetarian';

textResponse = 'Profile adjusted to Vegetarian. Sourcing fresh organic dairy alternatives and produce...';

} else if (query.includes('gluten')) {

plannerConfig.diet = 'gluten-free';

textResponse = 'Enforcing strict Gluten-Free standards. Filtered all items with gluten triggers...';

} else if (query.includes('protein') || query.includes('fitness')) {

plannerConfig.goal = 'fitness';

textResponse = 'Targeting active Strength & Fitness. Increased macro limits and high-protein kits...';

} else if (query.includes('weight') || query.includes('diet')) {

plannerConfig.goal = 'weight-loss';

textResponse = 'Targeting Weight Management. Trimmed portion sizes and high-calorie toppings...';

} else if (query.includes('honey')) {

if (!plannerConfig.allergies.includes('honey')) plannerConfig.allergies.push('honey');

textResponse = 'Added honey to allergy triggers. Excluding wildflower honey ingredients...';

} else if (query.includes('nut') || query.includes('peanut') || query.includes('almond')) {

if (!plannerConfig.allergies.includes('nuts')) {

plannerConfig.allergies.push('nuts');

plannerConfig.allergies.push('almond');

}

textResponse = 'Added nuts & almonds to exclusion list. Re-allocating nut-free snack options...';

} else if (query.includes('cheap') || query.includes('budget') || query.includes('low cost')) {

plannerConfig.budget = 35;

textResponse = 'Optimizing for budget friendly options under $40...';

} else {

textResponse = `Applying adjustment instructions for "${text}". Sourcing alternative crops from cooperative registry...`;

}



plannerIsScanning = true;

renderPlannerUI();



setTimeout(() => {

plannerIsScanning = false;

compileNewPlan();

plannerTuningLogs.push({ sender: 'user', text: text });

plannerTuningLogs.push({ sender: 'ai', text: textResponse });

renderPlannerUI();



const chatLogs = document.querySelector('#tuning-chat-messages');

if (chatLogs) {

chatLogs.scrollTop = chatLogs.scrollHeight;

}

}, 700);

};



// FAQ Chatbot Actions

The above content does NOT show the entire file contents. If you need to view any lines of the file which were not shown to complete your task, call this tool again to view those lines.
