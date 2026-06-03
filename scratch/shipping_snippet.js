;">Clear Basket</button>
                <div class="basket-total-row" style="margin-bottom: 0;">
                  <span style="font-size: 0.85rem; color: var(--color-sage); margin-right: 8px;">Subtotal:</span>
                  <span id="basket-total-price" style="font-size: 1.15rem; font-weight: 800; color: #fff;">$0.00</span>
                </div>
              </div>
              <button class="btn btn-primary" id="go-to-step-2-btn" style="width: 100%; border-radius: 50px; font-weight: 700; margin-top: 5px;">Proceed to Shipping ➔</button>
            </div>
          </div>

          <!-- STEP 2 FACE (RIGHT) -->
          <div class="checkout-cube-face step-2">
            <h4 style="color: #fff; margin-bottom: var(--spacing-sm); font-size: 1.1rem; font-weight: 800;">Shipping & Schedule</h4>
            
            <form id="shipping-form" style="display: flex; flex-direction: column; gap: 4px;" onsubmit="return false;">
              <input type="text" class="checkout-input" id="shipping-name" placeholder="Full Name" required>
              <input type="email" class="checkout-input" id="shipping-email" placeholder="Email Address" required>
              <input type="text" class="checkout-input" id="shipping-address" placeholder="Delivery Address" required>
              <input type="text" class="checkout-input" id="shipping-phone" placeholder="Phone Number" required>
              
              <label style="color: var(--color-sage); font-size: 0.78rem; font-weight: 700; margin-top: 6px; margin-bottom: 2px;">Delivery Day & Window</label>
              <select id="shipping-day" class="checkout-input" style="cursor: pointer;">
                <option value="Saturday Morning">Saturday Morning (7 AM - 12 PM)</option>
                <option value="Monday Afternoon">Monday Afternoon (1 PM - 6 PM)</option>
                <option value="Wednesday Morning">Wednesday Morning (7 AM - 12 PM)</option>
                <option value="Friday Afternoon">Friday Afternoon (1 PM - 6 PM)</option>
              </select>
              
              <label style="color: var(--color-sage); font-size: 0.78rem; font-weight: 700; margin-top: 6px; margin-bottom: 6px;">Choose Eco Packaging</label>
              <div class="packaging-grid">
                <div class="packaging-card selected" data-pack="bamboo" data-fee="2.00">
                  <span style="font-size: 1.5rem;">🪵</span>
                  <strong style="font-size: 0.7rem; color: #fff; margin-top: 4px;">Bam