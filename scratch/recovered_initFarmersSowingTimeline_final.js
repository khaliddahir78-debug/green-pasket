initFarmersSowingTimeline()` for crop life cycle gauge.


", "tool_calls": [{"name": "replace_file_content", "args": {"AllowMultiple": "false", "Description": ""Implemented cinematic 3D calendar monthly view, step-by-step tour booking wizard, rotating holographic access ticket, active itinerary tracker, and crop growth telemetry logs."", "EndLine": "5635", "Instruction": ""Replace the booking scheduler and sowing timeline functions with the cinematic 3D implementation."", "ReplacementContent": ""// 5. DIRECT VISIT BOOKING & PASS GENERATION\
function initFarmBookingForm() {\
  const container = document.querySelector('#booking-scheduler-card');\
  if (!container) return;\
\
  // Render Left Wizard based on current step state\
  if (bookingWizardStep === 1) {\
    // STEP 1: Experience & Farm Selection\
    container.innerHTML = `\
      <div style=\"animation: fadeInUp 0.4s ease-out;\">\
        <h3 style=\"color: var(--color-primary); margin-bottom: 8px; font-family: var(--font-headings); font-weight: 800; font-size: 1.4rem; display: flex; align-items: center; gap: 8px;\">\
          <span>1\ufe0f\u20e3</span> Select Cooperative & Experience\
        </h3>\
        <p style=\"font-size: 0.8rem; color: var(--color-text-muted); margin-bottom: 20px;\">\
          Step 1 of 3: Select your target local grower partner and choose a custom organic farm experience.\
        </p>\
\
        <!-- Wizard progress bar -->\
        <div class=\"wizard-stepper\">\
          <div class=\"wizard-stepper-progress\" style=\"width: 0%;\"></div>\
          <div class=\"wizard-step-node active\">1<span class=\"wizard-step-label\">Grower</span></div>\
          <div class=\"wizard-step-node\">2<span class=\"wizard-step-label\">Schedule</span></div>\
          <div class=\"wizard-step-node\">3<span class=\"wizard-step-label\">Confirm</span></div>\
        </div>\
\
        <div class=\"planner-form-group\" style=\"margin-bottom: 20px;\">\
          <label class=\"planner-form-label\" style=\"font-weight: 700;\">Cooperative Grower Partner</label>\
          <select id=\"wizard-select-farm\" class=\"planner-select\" style=\"border-radius: 50px;\">\
            ${FARMERS.map(f => `<option value=\"${f.id}\" ${bookingSelectedFarmId === f.id ? 'selected' : ''}>${f.name} (${f.location}) \u2014 ${f.acres} ac</option>`).join('')}