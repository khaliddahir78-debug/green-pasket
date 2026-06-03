// === initFarmBookingForm ===
function initFarmBookingForm() {
  const form = document.querySelector('#farm-booking-form');
  const ticketOutput = document.querySelector('#booking-ticket-output');
  if (!form || !ticketOutput) return;

  // Render initial empty state or current ticket
  if (farmersBookingPass) {
    renderAccessTicket();
  } else {
    ticketOutput.innerHTML = `
      <div class="planner-output-empty" style="animation: fadeIn 0.4s ease-out;">
        <span style="font-size: 48px;">🎫</span>
        <p style="margin-top: 10px; color: var(--color-text-muted);">Configure booking preferences and submit details to generate a printable tour access ticket pass.</p>
      </div>
    `;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const farmId = parseInt(document.querySelector('#booking-farm').value);
    const date = document.querySelector('#booking-date').value;
    const slot = document.querySelector('#booking-slot').value;
    const guests = parseInt(document.querySelector('#booking-guests').value);
    const email = document.querySelector('#booking-email').value;

    const f = FARMERS.find(farmer => farmer.id === farmId);

    // Set global ticket state
    farmersBookingPass = {
      farmName: f.name,
      location: f.location,
      date: date,
      timeSlot: slot,
      guestsCount: guests,
      email: email,
      ticketCode: 'GBF-' + Math.floor(100000 + Math.random() * 900000)
    };

    renderAccessTicket();
  });
}

function renderAccessTicket() {
  const ticketOutput = document.querySelector('#booking-ticket-output');
  if (!ticketOutput || !farmersBookingPass) return;

  const ticket = farmersBookingPass;

  ticketOutput.innerHTML = `
    <div class="farmers-access-pass" style="animation: scaleIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; width: 100%; max-width: 380px;">
      <!-- Pass Header -->
      <div class="pass-header" style="background: var(--color-primary); color: #fff; padding: var(--spacing-md); border-radius: var(--border-radius-lg) var(--border-radius-lg) 0 0; text-align: center; position: relative;">
        <div style="font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; opacity: 0.8;">GreenBasket Farm Access</div>
        <h4 style="margin: 4px 0 0 0; font-size: 1.3rem; font-family: var(--font-headings); font-weight: 800; color: #fff;">Guided Tour Pass</h4>
        <span style="font-size: 2.2rem; position: absolute; top: 12px; right: 16px; opacity: 0.15;">🚜</span>
      </div>

      <!-- Pass Body -->
      <div class="pass-body" style="background: var(--color-bg-white); border-left: 1px dashed var(--color-border); border-right: 1px dashed var(--color-border); padding: var(--spacing-lg); color: var(--color-text-dark); position: relative;">
        <div style="margin-bottom: 12px;">
          <label style="font-size: 0.65rem; text-transform: uppercase; color: var(--color-text-muted); font-weight: 700;">Cooperative Partner</label>
          <div style="font-weight: 800; font-size: 1.1rem; color: var(--color-primary);">${ticket.farmName}</div>
          <div style="font-size: 0.75rem; color: var(--color-text-muted); font-weight: 600;">${ticket.location}</div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px;">
          <div>
            <label style="font-size: 0.65rem; text-transform: uppercase; color: var(--color-text-muted); font-weight: 700;">Scheduled Date</label>
            <div style="font-weight: 700; font-size: 0.9rem;">${ticket.date}</div>
          </div>
          <div>
            <label style="font-size: 0.65rem; text-transform: uppercase; color: var(--color-text-muted); font-weight: 700;">Visitor Count</label>
            <div style="font-weight: 700; font-size: 0.9rem;">${ticket.guestsCount} ${ticket.guestsCount === 1 ? 'Guest' : 'Guests'}</div>
          </div>
        </div>

        <div style="margin-bottom: var(--spacing-md);">
          <label style=
==================================================
// === initFarmersSowingTimeline ===
function initFarmersSowingTimeline() {
  const container = document.querySelector('#sowing-timeline-area');
  if (!container) return;

  const database = {
    spring: [
      { crop: 'Baby Spinach', stage: 'Sowing Seed', progress: 25, duration: '20 days to sprout', farmer: 'Green Valley Farm', icon: '🌱' },
      { crop: 'Organic Radishes', stage: 'Growing Vegetative', progress: 60, duration: '15 days to mature', farmer: 'Green Valley Farm', icon: '🌿' },
      { crop: 'Heirloom Strawberries', stage: 'Dawn Harvest', progress: 100, duration: 'Ready for shipping!', farmer: 'Sunroot Organic Fields', icon: '🍓' }
    ],
    summer: [
      { crop: 'Autumn Broccoli', stage: 'Sowing Seed', progress: 20, duration: '25 days to sprout', farmer: 'Green Valley Farm', icon: '🥦' },
      { crop: 'Heirloom Tomatoes', stage: 'Vines Ripening', progress: 75, duration: '10 days to perfect pick', farmer: 'Sunroot Fields', icon: '🍅' },
      { crop: 'Wildflower Honey', stage: 'Nectar Harvest', progress: 100, duration: 'Pressing honeycomb logs!', farmer: 'Pure Harvest Garden', icon: '🍯' }
    ],
    autumn: [
      { crop: 'Winter Wheat/Oats', stage: 'Sowing Seed', progress: 30, duration: 'Winter root dormant', farmer: 'EcoDairy Cooperative', icon: '🌾' },
      { crop: 'Orange Carrots', stage: 'Vegetative Growing', progress: 65, duration: '20 days to sweet harvest', farmer: 'Green Valley Farm', icon: '🥕' },
      { crop: 'Organic Red Apples', stage: 'Orchard Harvest', progress: 100, duration: 'Baskets shipping!', farmer: 'Sunroot Fields', icon: '🍎' }
    ],
    winter: [
      { crop: 'Windowsill Basil/Mint', stage: 'Greenhouse Sowing', progress: 40, duration: 'Sprouting in greenhouse', farmer: 'Pure Harvest Garden', icon: '🌱' },
      { crop: 'Green Cabbage', stage: 'Cold Growing', progress: 55, duration: 'Slow growth cycles', farmer: 'Green Valley Farm', icon: '🥬' },
      { crop: 'Root Parsnips', stage: 'Deep Frost Harvest', progress: 100, duration: 'Sweetened by frost!', farmer: 'Green Valley Farm', icon: '🥔' }
    ]
  };

  const cropsList = database[sowingSeason] || database.spring;

  container.innerHTML = cropsList.map(item => `
    <div class="timeline-row scroll-reveal" style="background: var(--color-bg-white); border: 1px solid var(--color-border); border-radius: var(--border-radius-md); padding: var(--spacing-md); display: flex; flex-direction: column; gap: 8px;">
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <h4 style="color: var(--color-primary); font-size: 1rem; margin: 0; display: flex; align-items: center; gap: 6px;">
          <span style="font-size: 1.25rem;">${item.icon}</span> ${item.crop}
        </h4>
        <span style="font-size: 0.75rem; font-weight: 700; color: var(--color-accent-brown); background: var(--color-bg-cream); padding: 2px 8px; border-radius: 4px;">Sourced by ${item.farmer.split(' ')[0]}</span>
      </div>

      <!-- Linear Timeline Progress Bar -->
      <div style="margin: 4px 0;">
        <div style="display: flex; justify-content: space-between; font-size: 0.75rem; font-weight: 700; margin-bottom: 2px;">
          <span style="color: var(--color-text-muted);">${item.stage}</span>
          <span style="color: var(--color-primary);">${item.progress}%</span>
        </div>
        <div class="reader-progress-container" style="height: 8px; background: var(--color-bg-cream); border-radius: 4px; overflow: hidden; border: 1px solid var(--color-border); position: relative;">
          <div style="width: ${item.progress}%; background: var(--color-secondary); height: 100%; border-radius: 4px; transition: width 0.8s ease;"></div>
        </div>
      </div>

      <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--color-text-muted); font-weight: 600;">
        <span>Stage: Sowing ➔ Growth ➔ Yield</span>
        <span>🕒 Status: ${item.duration}</span>
      </div>
    </div>
  `).join('');

  initScrollRevealObserver();
}


/
==================================================