tunePlanWithAI = function(text) {\r
2: \r
3: const query = text.toLowerCase();\r
4: \r
5: let textResponse = '';\r
6: \r
7: \r
8: \r
9: if (query.includes('vegan')) {\r
10: \r
11: plannerConfig.diet = 'vegan';\r
12: \r
13: textResponse = 'I have adjusted your dietary profile to Vegan. Re-indexing plant-based candidates from catalog...';\r
14: \r
15: } else if (query.includes('vegetarian')) {\r
16: \r
17: plannerConfig.diet = 'vegetarian';\r
18: \r
19: textResponse = 'Profile adjusted to Vegetarian. Sourcing fresh organic dairy alternatives and produce...';\r
20: \r
21: } else if (query.includes('gluten')) {\r
22: \r
23: plannerConfig.diet = 'gluten-free';\r
24: \r
25: textResponse = 'Enforcing strict Gluten-Free standards. Filtered all items with gluten triggers...';\r
26: \r
27: } else if (query.includes('protein') || query.includes('fitness')) {\r
28: \r
29: plannerConfig.goal = 'fitness';\r
30: \r
31: textResponse = 'Targeting active Strength & Fitness. Increased macro limits and high-protein kits...';\r
32: \r
33: } else if (query.includes('weight') || query.includes('diet')) {\r
34: \r
35: plannerConfig.goal = 'weight-loss';\r
36: \r
37: textResponse = 'Targeting Weight Management. Trimmed portion sizes and high-calorie toppings...';\r
38: \r
39: } else if (query.includes('honey')) {\r
40: \r
41: if (!plannerConfig.allergies.includes('honey')) plannerConfig.allergies.push('honey');\r
42: \r
43: textResponse = 'Added honey to allergy triggers. Excluding wildflower honey ingredients...';\r
44: \r
45: } else if (query.includes('nut') || query.includes('peanut') || query.includes('almond')) {\r
46: \r
47: if (!plannerConfig.allergies.includes('nuts')) {\r
48: \r
49: plannerConfig.allergies.push('nuts');\r
50: \r
51: plannerConfig.allergies.push('almond');\r
52: \r
53: }\r
54: \r
55: textResponse = 'Added nuts & almonds to exclusion list. Re-allocating nut-free snack options...';\r
56: \r
57: } else if (query.includes('cheap') || query.includes('budget') || query.includes('low cost')) {\r
58: \r
59: plannerConfig.budget = 35;\r
60: \r
61: textResponse = 'Optimizing for budget friendly options under $40...';\r
62: \r
63: } else {\r
64: \r
65: textResponse = `Applying adjustment instructions for "${text}". Sourcing alternative crops from cooperative registry...`;\r
66: \r
67: }\r
68: \r
69: \r
70: \r
71: plannerIsScanning = true;\r
72: \r
73: renderPlannerUI();\r
74: \r
75: \r
76: \r
77: setTimeout(() => {\r
78: \r
79: plannerIsScanning = false;\r
80: \r
81: compileNewPlan();\r
82: \r
83: plannerTuningLogs.push({ sender: 'user', text: text });\r
84: \r
85: plannerTuningLogs.push({ sender: 'ai', text: textResponse });\r
86: \r
87: renderPlannerUI();\r
88: \r
89: \r
90: \r
91: const chatLogs = document.querySelector('#tuning-chat-messages');\r
92: \r
93: if (chatLogs) {\r
94: \r
95: chatLogs.scrollTop = chatLogs.scrollHeight;\r
96: \r
97: }\r
98: \r
99: }, 700);\r
100: \r
101: }