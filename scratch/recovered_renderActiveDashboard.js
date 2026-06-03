function renderActiveDashboard from extracted_code_f6cdbb10-d541-4c9c-b8db-59734747a9c4.txt
// ==========================================
// NOT FOUND


// ==========================================
// TARGET: window.initPlannerPage from extracted_code_f073d096-d8b1-4147-a4d7-f38eb06edd8b.txt
// ==========================================
window.initPlannerPage = function() {
    const setupView = document.querySelector('#planner-setup-view');
    const outputDisplay = document.querySelector('#planner-output-display');
    if (!setupView || !outputDisplay) return;

    // Setup mode switcher listeners
    const modeQuizBtn = document.querySelector('#mode-quiz-btn');
    const modeQuickBtn = document.querySelector('#mode-quick-btn');
    
    if (modeQuizBtn) {
      modeQuizBtn.addEventListener('click', () => {
        plannerIsQuizMode = true;
        if (modeQuizBtn) modeQuizBtn.classList.add('active');
        if (modeQuickBtn) modeQuickBtn.classList.remove('active');
        renderPlannerUI();
      });
    }
    
    if (modeQuickBtn) {
      modeQuickBtn.addEventListener('click', () => {
        plannerIsQuizMode = false;
        if (modeQuickBtn) modeQuickBtn.classList.add('active');
        if (modeQuizBtn) modeQuizBtn.classList.remove('active');
        renderPlannerUI();
      });
    }

    renderPlannerUI();
  }