initFarmBookingForm();
          initFarmersSowingTimeline();
        }
      } else if (tab === 'blog') {
        renderBlogList();
      } else if (tab === 'home') {
        initHeroAnimation();
      } else if (tab === 'about') {
        initAboutPage();
      }"

=========================================
STEP 98 - SOURCE replace_file_content - SIZE 618
=========================================
"  attachEventListeners();
  if (currentTab === 'home') {
    initHeroAnimation();
    initHomeInteractiveFeatures();
  } else if (currentTab === 'about') {
    initAboutPage();
  } else if (currentTab === 'planner') {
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