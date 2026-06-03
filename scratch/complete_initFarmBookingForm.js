function initFarmBookingForm() {
-  const form = document.querySelector('#farm-booking-form');
-  const ticketOutput = document.querySelector('#booking-ticket-output');
-  if (!form || !ticketOutput) return;
-
-  // Render initial empty state or current ticket
-  if (farmersBookingPass) {
-    renderAccessTicket();
-  } else {
-    ticketOutput.innerHTML = `
-      <div class="planner-output-empty" style="animation: fadeIn 0.4s ease-out;">
-        <span style="font-size: 48px;">🎫</span>
-        <p style="margin-top: 10px; color: var(--color-text-muted);">Configure booking preferences and submit details to generate a printable tour access ticket pass.</p>
-      </div>
-    `;
-  }
-
-  form.addEventListener('submit', (e) => {
-    e.preventDefault();
-
-    const farmId = parseInt(document.querySelector('#booking-farm').value);
-    const date = document.querySelector('#booking-date').value;
-    const slot = document.querySelector('#booking-slot').value;
-    const guests = parseInt(document.querySelector('#booking-guests').value);
-    const email = document.querySelector('#booking-email').value;
-
-    const f = FARMERS.find(farmer => farmer.id === farmId);
-
-    // Set global ticket state
-    farmersBookingPass = {
-      farmName: f.name,
-      location: f.location,
-      date: date,
-      timeSlot: slot,
-      guestsCount: guests,
-      email: email,
-      ticketCode: 'GBF-' + Math.floor(100000 + Math.random() * 900000)
-    };
-
-    renderAccessTicket();
-  });
-}