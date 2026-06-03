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



"  // Build My Box Action
  const buildBoxCta = document.querySelector('#build-box-cta');
  if (buildBoxCta) {
    buildBoxCta.addEventListener('click', () => {
      const prices = { student: 19.99, single: 29.99, family: 49.99, fitness: 39.99 };
      const selectedBoxName = `${subscriptionConfig.tier.charAt(0).toUpperCase() + subscriptionConfig.tier.slice(1)} Weekly Box`;
      const price = prices[subscriptionConfig.tier] || 29.99;
      
      // Dynamic Confetti stream arc to basket
      triggerBasketConfetti(buildBoxCta);

      addToBasket({
        id: `box-${subscriptionConfig.tier}`,
        name: selectedBoxName,
        price: price,
        unit: `${subscriptionConfig.size} (${subscriptionConfig.frequency})`
      });

      // Save Active Subscription
      activeSubscription = {
        tier: subscriptionConfig.tier,
        size: subscriptionConfig.size,
        frequency: subscriptionConfig.frequency,
        diet: subscriptionConfig.diet,
        day: subscriptionConfig.day,
        price: price,
        status: 'active'
      };

      const successArea = document.querySelector('#sub-success-message');
      if (successArea) {
        successArea.innerHTML = `
          <div class="success-msg" style="background-color: var(--color-primary-light); color: var(--color-primary); border-color: var(--color-primary);">
            Success! Initiating your ${selectedBoxName} subscription...
          </div>
        `;
      }

      // Smooth transition to Active Subscription Dashboard
      setTimeout(() => {
        renderApp();
      }, 1400);
    });
  }

  // Active Subscription Dashboard Event Listeners
  const subStatusToggle = document.querySelector('#sub-status-toggle');
  if (subStatusToggle) {
    subStatusToggle.addEventListener('click', () => {
      if (activeSubscription) {
        activeSubscription.status = activeSubscription.status === 'active' ? 'paused' : 'active';
        renderApp();
      }
    });
  }

  const subEdit
<truncated 950 bytes>


import './style.css';



// --- MOCK DATABASE ---

const PRODUCTS = [

// Category: fruits & vegetables (Fresh Produce) - 8 items

{ id: 1, name: 'Organic Red Apples', category: 'Fresh Produce', price: 4.49, desc: 'Crisp, sweet, and hand-picked from Sunroot orchards.', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'vegan', availability: 'in stock', grade: 'standard', unit: '1kg' },

{ id: 2, name: 'Organic Bananas', category: 'Fresh Produce', price: 2.99, desc: 'Sweet, energy-dense certified organic bananas.', image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=600&q=80', origin: 'imported organic', diet: 'vegan', availability: 'in stock', grade: 'budget', unit: '1 bunch' },

{ id: 3, name: 'Organic Strawberries', category: 'Fresh Produce', price: 6.99, desc: 'Sweet and juicy pesticide-free garden fresh strawberries.', image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'vegan', availability: 'seasonal', grade: 'premium', unit: '400g' },

{ id: 4, name: 'Organic Heirloom Tomatoes', category: 'Fresh Produce', price: 5.99, desc: 'Perfectly vine-ripened, colorful garden tomatoes.', image: 'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=600&q=80', origin: 'local farms', diet: 'vegan', availability: 'in stock', grade: 'premium', unit: '500g' },

{ id: 5, name: 'Organic Cucumbers', category: 'Fresh Produce', pric
<truncated 45282 bytes>
o-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80', role: 'Organic Nutritionist' }, date: 'Feb 07, 2026', claps: 61, comments: [], paragraphs: ['Many shoppers suffer from dairy sensitivities.', 'Fermented coconut yogurt contains active plant probiotics.', 'Organic coconut yogurt avoids standard chemical stabilizers.'] },

{ id: 41, title: 'Vegan Cheese: Cashews Mimic Dairy Melt', tag: 'Organic Science', time: '5 min read', image: 'https://images.unsplash.com/photo-1552763405-1749f42234f8?auto=format&fit=crop&w=600&q=80', summary: 'The biochemical magic behind plant fats, starch structures, and dynamic baking melt.', author: { name: 'Dr. Clara Sterling', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80', role: 'Environmental Scientist' }, date: 'Feb 04, 2026', claps: 79, comments: [], paragraphs: ['Conventional vegan cheese alternatives use cheap oils and starches.', 'Artisanal organic vegan cheese relies on fermented cashew bases.', 'Adding plant starches gives cashew cheese its stable elastic structure.'] },

{ id: 42, title: 'Energy Granola: Smart Carbohydrates', tag: 'Student Healthy Foods', time: '4 min read', image: 'https://images.unsplash.com/photo-1517881917430-e70dfb3610aa?auto=format&fit=crop&w=600&q=80', summary: 'Baked organic grains, pumpkin seeds, and wildflower honey to fuel athletic performance.', author: { name: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80', role: 'Organic Nutritionist' }, date: 'Feb 01, 2026', claps: 50, comments: [], paragraphs: ['Gym workouts require slow-release energy.', 'Homemade organic granola combines oats, chia seeds, and raw honey.', 'Pair granola with plant milks.'] },

{ id: 43, title: 'Brain Foods: Why Nuts Keep Focus Sharp', tag: 'Student Healthy Foods', time: '4
<truncated 1524 bytes>

NOTE: The output was truncated because it was too long. Use a more targeted query or a smaller range to get the information you need.


}

];



const FAQS = [

{ q: 'Where do you deliver?', a: 'We currently deliver to the greater metropolitan area, covering all central districts and select suburbs. Enter your postal code at checkout to confirm delivery availability for your zone.' },

{ q: 'How do I cancel my weekly subscription box?', a: 'You can cancel or pause your weekly box subscription at any time directly through your account dashboard. Ensure changes are made at least 48 hours before your scheduled delivery day.' },

{ q: 'Are your products fully certified organic?', a: 'Yes! All our products are certified organic. We display our USDA Organic and Local Organic Partner certifications clearly on all product pages.' },

{ q: 'How do you guarantee freshness?', a: 'Our automated inventory freshness alerts notify our team before stock reaches maturity, ensuring only the freshest farm produce is sent to you. Our freshness guarantee covers a full refund if your items do not arrive crisp and perfect.' },

{ q: 'How do AI meal suggestions work?', a: 'Our smart meal assistant suggests products and recipes based on your preferred diet, budget, and weekly needs. AI meal and product suggestions are provided for general lifestyle support only; they are not medical or dietary treatment advice. Always check product labels and consult a professional if you have allergies or specific health needs.' },

{ q: 'What is your return and refund policy?', a: 'If you are unsatisfied with any product, contact us within 24 hours of delivery. We will issue a full replacement or refund to your store credit, no questions asked.' },

{ q: 'How do you secure payment?', a: 'We use industry-standard, fully encrypted payment gateways. We do not store your credit card details on our servers, ensuring your transactions are safe.' }

];



// --- APP STATE ---

let currentTab = 'home';

let basket = [];

let checkoutStep = 1; // 1: review, 2: delivery, 3: payment, 3.5: loading, 4: success

let appliedPromoCode = '';

let appliedDiscount = 0; // percentage, e.g. 0.15 for 15%

let freeShippingPromo = false;

let selectedPackaging = 'mesh'; // 'mesh', 'crate', 'jars'

let checkoutInfo = {

name: '',

phone: '',

address: '',

notes: ''

};

let paymentCardInfo = {

number: '',

name: '',




function renderSourcedFarmers() {

const track = document.querySelector('#sourced-farmers-slider-track');

if (!track) return;



const mockFarmers = [

{ name: 'Marcus Rostova', role: 'GreenBasket Farm Partner', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80', distance: '8.4 miles away' },

{ name: 'Clara Sterling', role: 'Soils & Irrigation Auditor', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80', distance: '14.2 miles away' },

{ name: 'Julian Thorne', role: 'Orchard & Apiary Coordinator', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80', distance: '11.8 miles away' }

];



track.innerHTML = mockFarmers.map(farmer => `

<div class="sourced-farmer-card">

<img src="${farmer.avatar}" class="sourced-farmer-avatar" alt="${farmer.name}">

<div class="sourced-farmer-info">

<h5>${farmer.name}</h5>

<p style="font-weight: 700;">${farmer.role}</p>

<p style="color: var(--color-primary);">${farmer.distance}</p>

</div>

</div>

`).join('');

}



let countdownIntervalId = null;



function startDashboardCountdown() {

if (countdownIntervalId) {

clearInterval(countdownIntervalId);

}



const daysEl = document.querySelector('#countdown-days');

const hoursEl = document.querySelector('#countdown-hours');




{ q: 'What is your return and refund policy?', a: 'If you are unsatisfied with any product, contact us within 24 hours of delivery. We will issue a full replacement or refund to your store credit, no questions asked.' },

{ q: 'How do you secure payment?', a: 'We use industry-standard, fully encrypted payment gateways. We do not store your credit card details on our servers, ensuring your transactions are safe.' }

];



// --- APP STATE ---

let currentTab = 'home';

let basket = [];



"import './style.css';

// Image Proxy Utility to bypass Unsplash CDN blocks
function getProxyImageUrl(url) {
  if (!url) return '';
  if (url.includes('images.unsplash.com') && !url.includes('weserv.nl')) {
    return `https://images.weserv.nl/?url=${encodeURIComponent(url)}`;
  }
  return url;
}

// --- MOCK DATABASE ---"


{ q: 'How do I cancel my weekly subscription box?', a: 'You can cancel or pause your weekly box subscription at any time directly through your account dashboard. Ensure changes are made at least 48 hours before your scheduled delivery day.' },

{ q: 'Are your products fully certified organic?', a: 'Yes! All our products are certified organic. We display our USDA Organic and Local Organic Partner certifications clearly on all product pages.' },

{ q: 'How do you guarantee freshness?', a: 'Our automated inventory freshness alerts notify our team before stock reaches maturity, ensuring only the freshest farm produce is sent to you. Our freshness guarantee covers a full refund if your items do not arrive crisp and perfect.' },

{ q: 'How do AI meal suggestions work?', a: 'Our smart meal assistant suggests products and recipes based on your preferred diet, budget, and weekly needs. AI meal and product suggestions are provided for general lifestyle support only; they are not medical or dietary treatment advice. Always check product labels and consult a professional if you have allergies or specific health needs.' },

{ q: 'What is your return and refund policy?', a: 'If you are unsatisfied with any product, contact us within 24 hours of delivery. We will issue a full replacement or refund to your store credit, no questions asked.' },

{ q: 'How do you secure payment?', a: 'We use industry-standard, fully encrypted payment gateways. We do not store your credit card details on our servers, ensuring your transactions are safe.' }

];



// --- APP STATE ---

let currentTab = 'home';

let basket = [];

let checkoutStep = 1; // 1: review, 2: delivery, 3: payment, 3.5: loading, 4: success

let appliedPromoCode = '';



"];

// Convert all mock databases to use the proxied URLs
PRODUCTS.forEach(p => {
  if (p.image) p.image = getProxyImageUrl(p.image);
});
FARMERS.forEach(f => {
  if (f.image) f.image = getProxyImageUrl(f.image);
});
ARTICLES.forEach(a => {
  if (a.image) a.image = getProxyImageUrl(a.image);
  if (a.author && a.author.avatar) {
    a.author.avatar = getProxyImageUrl(a.author.avatar);
  }
  if (a.comments) {
    a.comments.forEach(c => {
      if (c.avatar) c.avatar = getProxyImageUrl(c.avatar);
    });
  }
});

// --- APP STATE ---"