initPlannerPage = function() {\r
2:     const setupView = document.querySelector('#planner-setup-view');\r
3:     const outputDisplay = document.querySelector('#planner-output-display');\r
4:     if (!setupView || !outputDisplay) return;\r
5: \r
6:     // Setup mode switcher listeners\r
7:     const modeQuizBtn = document.querySelector('#mode-quiz-btn');\r
8:     const modeQuickBtn = document.querySelector('#mode-quick-btn');\r
9:     \r
10:     if (modeQuizBtn) {\r
11:       modeQuizBtn.addEventListener('click', () => {\r
12:         plannerIsQuizMode = true;\r
13:         if (modeQuizBtn) modeQuizBtn.classList.add('active');\r
14:         if (modeQuickBtn) modeQuickBtn.classList.remove('active');\r
15:         renderPlannerUI();\r
16:       });\r
17:     }\r
18:     \r
19:     if (modeQuickBtn) {\r
20:       modeQuickBtn.addEventListener('click', () => {\r
21:         plannerIsQuizMode = false;\r
22:         if (modeQuickBtn) modeQuickBtn.classList.add('active');\r
23:         if (modeQuizBtn) modeQuizBtn.classList.remove('active');\r
24:         renderPlannerUI();\r
25:       });\r
26:     }\r
27: \r
28:     renderPlannerUI();\r
29:   }