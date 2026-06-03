tunePlanWithAI = function(text) {\r
3029:     const query = text.toLowerCase();\r
3030:     let textResponse = '';\r
3031:     \r
3032:     if (query.includes('vegan')) {\r
3033:       plannerConfig.diet = 'vegan';\r
3034:       textResponse = 'I have adjusted your dietary profile to Vegan. Re-indexing plant-based candidates from catalog...';\r
3035:     } else if (query.includes('vegetarian')) {\r
3036:       plannerConfig.diet = 'vegetarian';\r
3037:       textResponse = 'Profile adjusted to Vegetarian. Sourcing fresh organic dairy alternatives and produce...';\r
3038:     } else if (query.includes('gluten')) {\r
3039:       plannerConfig.diet = 'gluten-free';\r
3040:       textResponse = 'Enforcing strict Gluten-Free standards. Filtered all items with gluten triggers...';\r
3041:     } else if (query.includes('protein') || query.includes('fitness')) {\r
3042:       plannerConfig.goal = 'fitness';\r
3043:       textResponse = 'Targeting active Strength & Fitness. Increased macro limits and high-protein kits...';\r
3044:     } else if (query.includes('weight') || query.includes('diet')) {\r
3045:       plannerConfig.goal = 'weight-loss';\r
3046:       textResponse = 'Targeting Weight Management. Trimmed portion sizes and high-calorie toppings...';\r
3047:     } else if (query.includes('honey')) {\r
3048:       if (!plannerConfig.allergies.includes('honey')) plannerConfig.allergies.push('honey');\r
3049:       textResponse = 'Added honey to allergy triggers. Excluding wildflower honey ingredients...';\r
3050:     } else if (query.includes('nut') || query.includes('peanut') || query.includes('almond')) {\r
3051:       if (!plannerConfig.allergies.includes('nuts')) {\r
3052:         plannerConfig.allergies.push('nuts');\r
3053:         plannerConfig.allergies.push('almond');\r
3054:       }\r
3055:       textResponse = 'Added nuts & almonds to exclusion list. Re-allocating nut-free snack options...';\r
3056:     } else if (query.includes('cheap') || query.includes('budget') || query.includes('low cost')) {\r
3057:       plannerConfig.budget = 35;\r
3058:       textResponse = 'Optimizing for budget friendly options under $40...';\r
3059:     } else {\r
3060:       textResponse = `Applying adjustment instructions for "${text}". Sourcing alternative crops from cooperative registry...`;\r
3061:     }\r
3062: \r
3063:     plannerIsScanning = true;\r
3064:     renderPlannerUI();\r
3065:     \r
3066:     setTimeout(() => {\r
3067:       plannerIsScanning = false;\r
3068:       compileNewPlan();\r
3069:       plannerTuningLogs.push({ sender: 'user', text: text });\r
3070:       plannerTuningLogs.push({ sender: 'ai', text: textResponse });\r
3071:       renderPlannerUI();\r
3072:       \r
3073:       const chatLogs = document.querySelector('#tuning-chat-messages');\r
3074:       if (chatLogs) {\r
3075:         chatLogs.scrollTop = chatLogs.scrollHeight;\r
3076:       }\r
3077:     }, 700);\r
3078:   }