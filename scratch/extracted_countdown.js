function startDashboardCountdown() {

if (countdownIntervalId) {

clearInterval(countdownIntervalId);

}



const daysEl = do
<truncated 9994 bytes>

const total = Math.max(0, subtotal - discountAmt + rawShipping);



// loading state

if (checkoutStep === 3.5) {

drawer.innerHTML = `

<div class="basket-header">

<h3>Processing</h3>

</div>

<div class="secure-loader-overlay">

<div class="secure-spinner"></div>

<div class="secure-loader-text">Securing Transaction...</div>

<p style="font-size: 0.75rem; color: var(--color-sage); text-align: center; max-width: 250px;">

Verifying agricultural carbon credits and packaging loop allocations...

</p>

</div>

`;

return;

}



// success state

if (checkoutStep === 4) {

let confettiHTML = '';

for (let i = 0; i < 40; i++) {

const left = Math.random() * 100;

const delay = Math.random() * 1.5;

const duration = 2 + Math.random() * 2;

const color = ['#AACC91', '#F7F8F4', '#D4AF37', '#8F9779'][Math.floor(Math.random() * 4)];

confettiHTML += `<div class="confetti-piece" style="left:${left}%; animation-delay:${delay}s; animation-duration:${duration}s; background:${color};"></div>`;

}



drawer.innerHTML = `

<div class="confetti-holder">${confettiHTML}</div>

<div class="basket-header">

<h3>Order Confirmed!</h3>

<button class="basket-close-btn" id="basket-success-close" aria-label="Close basket">&times;</button>

</div>

<div style="flex-grow: 1; overflow-y: auto; padding-right: 6px; text-align: center; display: flex; flex-direction: column; justify-content: center; align-items: center;">



{ q: 'How do you secure payment?', a: 'We use industry-standard, fully encrypted payment gateways. We do not store your credit card details on our servers, ensuring your transactions are safe.' }

];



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

expiry: '',

cvv: ''

};

let shopFilters = {

category: 'all',

diet: 'all',

origin: 'all',

price: 'all',

availability: 'all',

search: ''

};







setTimeout(() => {

toast.classList.remove('show');

setTimeout(() => toast.remove(), 400);

}, 2500);

}



