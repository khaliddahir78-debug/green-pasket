function renderActiveDashboard
// ==========================================
function renderActiveDashboard() {

4012:   if (!activeSubscription) return;

4013: 

4014:   renderSourcedFarmers();

4015:   renderUpcomingChecklist();

4016:   startDashboardCountdown();

4017: }