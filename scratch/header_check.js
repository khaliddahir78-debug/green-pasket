let subscriptionConfig = {
  tier: 'family',
  frequency: 'weekly',
  diet: 'vegetarian',
  day: 'Saturday',
  size: 'Medium'
};
let selectedProductForModal = null;
let selectedArticleForModal = null;

// --- FARMERS APP STATE ---
let farmersActiveTab = 'growers';
let farmersSearch = '';
let selectedFarmerForModal = null;
let sowingSeason = 'spring';
let farmersBookingPass = null;


// --- RENDER FUNCTION ---
function renderApp() {
  const app = document.querySelector('#app');
  app.innerHTML = `
    <!-- HEADER -->
    <header>
      <div class="container header-container">
        <button class="logo-link" data-tab="home" aria-label="Go to Home">
          <img src="/logo.png" alt="GreenBasket Organic" class="logo-img" />
        </button>
        
        <nav>
          <ul class="nav-desktop">
            <li><button class="nav-link ${currentTab === 'shop' ? 'active' : ''}" data-tab="shop">Shop</button></li>
            <li><button class="nav-link ${currentTab === 'subscriptions' ? 'active' : ''}" data-tab="subscriptions">Subscriptions</button></li>
            <li><button class="nav-link ${currentTab === 'planner' ? 'active' : ''}" data-tab="planner">AI Planner</button></li>
            <li><button class="nav-link ${currentTab === 'farmers' ? 'active' : ''}" data-tab="farmers">Farmers</button></li>
            <li><button class="nav-link ${currentTab === 'about' ? 'active' : ''}" data-tab="about">About</button></li>
            <li><button class="nav-link ${currentTab === 'blog' ? 'active' : ''}" data-tab="blog">Blog</button></li>
          </ul>
        </nav>
        
        <div class="header-actions" style="display: flex; align-items: center; gap: 20px;">
          <button class="basket-btn" aria-label="View shopping basket" style="display: flex; align-items: center; color: var(--color-text-dark); position: relative; border: none; background: transparent; cursor: pointer;">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 24px; height: 24px;">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            <span class="basket-badge">${basket.reduce((total, item) => total + item.quantity, 0)}</span>
          </button>
          
          <button class="btn btn-primary" data-tab="subscriptions" style="border-radius: 50px; font-weight: 700; padding: 10px 24px;">Build My Box</button>
          
          <button class="menu-toggle" aria-label="Toggle Navigation Menu">
            <svg viewBox="0 0 24 24">
              <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
            </svg>
          </button>
        </div>
      </div>
      
      <!-- MOBILE DRAWER -->
      <ul class="nav-mobile">
        <li><button class="nav-mobile-link ${currentTab === 'shop' ? 'active' : ''}" data-tab="shop">Shop</button></li>
        <li><button class="nav-mobile-link ${currentTab === 'subscriptions' ? 'active' : ''}" data-tab="subscriptions">Subscriptions</button></li>
        <li><button class="nav-mobile-link ${currentTab === 'planner' ? 'active' : ''}" data-tab="planner">AI Planner</button></li>
        <li><button class="nav-mobile-link ${currentTab === 'farmers' ? 'active' : ''}" data-tab="farmers">Farmers</button></li>
        <li><button class="nav-mobile-link ${currentTab === 'about' ? 'active' : ''}" data-tab="about">About</button></li>
        <li><button class="nav-mobile-link ${currentTab === 'blog' ? 'active' : ''}" data-tab="blog">Blog</button></li>
      </ul>
    </header>

    <!-- MAIN CONTENT -->
    <main class="container">
      
      <!-- 1. HOME PAGE -->
