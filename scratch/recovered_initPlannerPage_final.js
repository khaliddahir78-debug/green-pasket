initPlannerPage = function() {\
    const setupView = document.querySelector('#planner-setup-view');\
    const outputDisplay = document.querySelector('#planner-output-display');\
    if (!setupView || !outputDisplay) return;\
\
    // Setup mode switcher listeners\
    const modeQuizBtn = document.querySelector('#mode-quiz-btn');\
    const modeQuickBtn = document.querySelector('#mode-quick-btn');\
    \
    if (modeQuizBtn) {\
      modeQuizBtn.addEventListener('click', () => {\
        plannerIsQuizMode = true;\
        if (modeQuizBtn) modeQuizBtn.classList.add('active');\
        if (modeQuickBtn) modeQuickBtn.classList.remove('active');\
        renderPlannerUI();\
      });\
    }\
    \
    if (modeQuickBtn) {\
      modeQuickBtn.addEventListener('click', () => {\
        plannerIsQuizMode = false;\
        if (modeQuickBtn) modeQuickBtn.classList.add('active');\
        if (modeQuizBtn) modeQuizBtn.classList.remove('active');\
        renderPlannerUI();\
      });\
    }\
\
    renderPlannerUI();\
  }