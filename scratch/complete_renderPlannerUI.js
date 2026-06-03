renderPlannerUI();
  };

  window.renderPlannerUI = function
============================================================
File: extracted_code_f073d096-d8b1-4147-a4d7-f38eb06edd8b.txt, Term: initPlannerPage, Position: 13315
Snippet:
initPlannerPage();
  } else if (currentTab === 'farmers') {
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
  }"


The following code has been modified to include a line number before every line, in the format: <line_number>: <original_line>. Please note that any changes targeting the original code should remove the line number, colon, and leading space.
});

}



// --- INIT ---

document.addEventListener('DOMContentLoaded', () => {

renderApp();

renderShopProducts();

renderFarmersList();

renderBlogList();

});



if (document.readyState === 'interactive' || document.readyState === 'complete') {

renderApp();

renderShopProducts();

renderFarmersList();

renderBlogList();

}


The above content does NOT show the entire file contents. If you need to view any lines of the file which were not shown to complete your task, call this tool again to view those lines.



The following code has been modified to include a line number before every line, in the format: <line_number>: <original_line>. Please note that any changes targeting the original code should remove the line number, colon, and leading space.
threshold: 0.08 // trigger when 8% visible

};



const observer = new IntersectionObserver((entries, self) => {

entries.forEach(entry => {

if (entry.isIntersecting) {

entry.target.classList.add('is-visible');

self.unobserve(entry.target); // stop observing once shown

}

});

}, options);



// Observe all elements with class 'scroll-reveal'

document.querySelectorAll('.scroll-reveal').forEach(el => {

observer.observe(el);

});

}



// --- INIT ---

document.addEventListener('DOMContentLoaded', () => {

The above content does NOT show the entire file contents. If you need to view any lines of the file which were not shown to complete your task, call this tool again to view those lines.


"  // AI Meal Planner Action & Rebuild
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
      }