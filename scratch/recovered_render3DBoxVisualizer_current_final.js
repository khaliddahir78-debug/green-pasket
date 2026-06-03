function render3DBoxVisualizer()\"),\
    (\"renderActiveDashboard\", \"function renderActiveDashboard()\"),\
    (\"initPlannerPage\", \"window.initPlannerPage\"),\
    (\"renderPlannerUI\", \"window.renderPlannerUI\"),\
    (\"tunePlanWithAI\", \"window.tunePlanWithAI\"),\
    (\"initFarmBookingForm\", \"function initFarmBookingForm()\"),\
    (\"renderAccessTicket\", \"function renderAccessTicket()\"),\
    (\"initFarmersSowingTimeline\", \"function initFarmersSowingTimeline()\")\
]\
\
for name, signature in targets:\
    body = extract_function_body(content, signature)\
    if body:\
        out_file = os.path.join(scratch_dir, f\"func_{name}