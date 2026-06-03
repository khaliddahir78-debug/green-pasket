              <!-- Rendered via JS -->
            </div>
          </div>
        </div>
      </section>

      <!-- 3. SUBSCRIPTION BOXES PAGE -->
      <section id="subscriptions-page" class="page-section ${currentTab === 'subscriptions' ? 'active' : ''}">
        <div class="section-header">
          <h2>Weekly Organic Subscription Boxes</h2>
          <p>Choose a weekly box and let us do the planning. Pick your box size, diet preference, and delivery schedule. We prepare a fresh selection of organic products based on seasonal availability and your selected needs.</p>
        </div>

        <div class="subscription-grid">
          <!-- Student Box -->
          <div class="sub-card" data-box="student">
            <div class="sub-card-header">
              <h3 class="sub-card-title">Student Healthy Box</h3>
              <p class="sub-card-price">$19.99 <span>/ week</span></p>
              <p style="font-size: 0.85rem; color: var(--color-text-muted);">Affordable clean eating for busy student lives.</p>
            </div>
            <ul class="sub-card-features">
              <li>🥦 Fresh carrots, oats, spinach</li>
              <li>🥜 Healthy nuts & pantry basics</li>
              <li>🌾 Affordable student quick meals</li>
              <li>🚚 Standard delivery inclusion</li>
            </ul>
            <button class="btn btn-secondary sub-card-cta" data-select-box="student">Select Student Box</button>
          </div>

          <!-- Single Box -->
          <div class="sub-card" data-box="single">
            <div class="sub-card-header">
              <h3 class="sub-card-title">Single Weekly Box</h3>
              <p class="sub-card-price">$29.99 <span>/ week</span></p>
              <p style="font-size: 0.85rem; color: var(--color-text-muted);">Perfect organic variety for single households.</p>
            </div>
            <ul class="sub-card-features">
              <li>🥦 6kg Fresh Produce variety</li>
              <li>🍯 Organic raw wildflower honey</li>
              <li>🥛 Plant-based almond/oat milk</li>
              <li>🚚 Priority local delivery</li>
            </ul>
            <button class="btn btn-secondary sub-card-cta" data-select-box="single">Select Single Box</button>
          </div>

          <!-- Family Box -->
          <div class="sub-card popular" data-box="family">
            <span class="popular-badge">Most Popular</span>
            <div class="sub-card-header">
              <h3 class="sub-card-title">Family Organic Box</h3>
              <p class="sub-card-price">$49.99 <span>/ week</span></p>
              <p style="font-size: 0.85rem; color: var(--color-text-muted);">Abundant organic food for the whole household.</p>
            </div>
            <ul class="sub-card-features">
              <li>🥦 12kg Fresh Produce basket</li>
              <li>🍯 Honey, Olive oil, Pantry grains</li>
              <li>🥛 Coconut yogurt & pasta dinners</li>
              <li>🚚 Carbon-neutral route assistance</li>
            </ul>
            <button class="btn btn-primary sub-card-cta" data-select-box="family">Select Family Box</button>
          </div>

          <!-- Fitness Box -->
          <div class="sub-card" data-box="fitness">
            <div class="sub-card-header">
              <h3 class="sub-card-title">Fitness Protein Box</h3>
              <p class="sub-card-price">$39.99 <span>/ week</span></p>
              <p style="font-size: 0.85rem; color: var(--color-text-muted);">High-protein, low-sugar organic items.</p>
            </div>
            <ul class="sub-card-features">
              <li>🥜 High-protein energy bites</li>
              <li>🥦 Spinach, broccoli, lentils</li>
              <li>🌾 Brown rice & oats staples</li>
              <li>🚚 Express delivery schedule</li>
            </ul>
            <button class="btn btn-secondary sub-card-cta" data-select-box="fitness">Select Fitness Box</button>
          </div>
        </div>

        <!-- Custom Box Configurator -->
        <div class="sub-configurator" id="box-configurator">
          <h3 style="text-align: center; margin-bottom: var(--spacing-lg);">Customize Your Delivery Schedule</h3>
          
          <div class="config-form-group">
            <span class="config-label">Selected Box Plan</span>
            <div class="config-options" id="config-tier-options">
              <button class="config-btn-select" data-tier="student">Student Healthy Box</button>
              <button class="config-btn-select" data-tier="single">Single Weekly Box</button>
              <button class="config-btn-select active" data-tier="family">Family Organic Box</button>
              <button class="config-btn-select" data-tier="fitness">Fitness Protein Box</button>
            </div>
          </div>

          <div class="config-form-group">
            <span class="config-label">Box Size</span>
            <div class="config-options" id="config-size-options">
              <button class="config-btn-select" data-size="Small">Small (Single)</button>
              <button class="config-btn-select active" data-size="Medium">Medium (Regular)</button>
              <button class="config-btn-select" data-size="Large">Large (Family)</button>
            </div>
          </div>

          <div class="config-form-group">
            <span class="config-label">Delivery Frequency</span>
            <div class="config-options" id="config-freq-options">
              <button class="config-btn-select active" data-freq="weekly">Weekly</button>
              <button class="config-btn-select" data-freq="biweekly">Every 2 Weeks</button>
              <button class="config-btn-select" data-freq="monthly">Monthly</button>
            </div>
          </div>

          <div class="config-form-group">
            <span class="config-label">Dietary Preference</span>
            <div class="config-options" id="config-diet-options">
              <button class="config-btn-select" data-diet="vegan">Vegan</button>
              <button class="config-btn-select active" data-diet="vegetarian">Vegetarian</button>
              <button class="config-btn-select" data-diet="gluten-free">Gluten-Free</button>
              <button class="config-btn-select" data-diet="high-protein">High Protein</button>
            </div>
          </div>

          <div class="config-form-group">
            <label class="config-label" for="config-delivery-day">Delivery Day Choice</label>
            <select id="config-delivery-day" class="config-select-native">
              <option value="Monday">Monday Morning</option>
              <option value="Wednesday">Wednesday Afternoon</option>
              <option value="Friday">Friday Afternoon</option>
              <option value="Saturday" selected>Saturday Morning</option>
            </select>
          </div>

          <!-- Interactive Summary Generated -->
          <div style="background-color: var(--color-bg-cream); border: 1px solid var(--color-sage); border-radius: var(--border-radius-md); padding: var(--spacing-md); margin-bottom: var(--spacing-lg);" id="configurator-summary">
            <strong>Custom Plan Summary:</strong> Selected <strong>Family Organic Box</strong> (Medium Size), delivered <strong>weekly</strong> on <strong>Saturdays</strong>. Preferred Diet: <strong>Vegetarian</strong>.
          </div>

          <div style="text-align: center;">
            <button class="btn btn-primary" id="build-box-cta">Build My Weekly Box</button>
            <div id="sub-success-message"></div>
          </div>
        </div>
      </section>

      <!-- 4. AI MEAL PLANNER PAGE -->
      <section id="planner-page" class="page-section ${currentTab === 'planner' ? 'active' : ''}">
        <div class="section-header">
          <h2>AI Meal Planner & Personalized Suggestions</h2>
          <p>Our smart meal planner helps you build a weekly basket based on your food preferences, budget, and lifestyle. It can suggest breakfast, lunch, dinner, and snack ideas, then connect those ideas to products available in our shop.</p>
        </div>

        <div class="planner-layout">
          <div class="planner-form-card">
            <h3 style="margin-bottom: var(--spacing-md); color: var(--color-primary);">Configure Preferences</h3>
            
            <div class="planner-form-group">
              <label class="planner-form-label" for="planner-diet">Diet Preference</label>
              <select id="planner-diet" class="planner-select">
                <option value="vegan">Vegan</option>
                <option value="vegetarian" selected>Vegetarian</option>
                <option value="gluten-free">Gluten-Free</option>
                <option value="high-protein">High-Protein</option>
                <option value="low-sugar">Low-Sugar</option>
              </select>
            </div>

            <div class="planner-form-group">
              <label class="planner-form-label" for="planner-meals">Meals per Day</label>
              <select id="planner-meals" class="planner-select">
                <option value="2">2 meals + 1 snack</option>
                <option value="3" selected>3 meals + 1 snack</option>
              </select>
            </div>

            <div class="planner-form-group">
              <label class="planner-form-label" for="planner-budget">Weekly Budget Target</label>
              <select id="planner-budget" class="planner-select">
                <option value="budget">Budget Friendly (~$30)</option>
                <option value="standard" selected>Standard (~$50)</option>
                <option value="premium">Premium (~$80)</option>
              </select>
            </div>

            <div class="planner-form-group">
              <label class="planner-form-label" for="planner-allergies">Allergies (if any)</label>
              <input type="text" id="planner-allergies" class="planner-input" placeholder="e.g. peanuts, dairy, soy">
            </div>

            <div class="planner-form-group">
              <label class="planner-form-label" for="planner-goal">Lifestyle Goal</label>
              <select id="planner-goal" class="planner-select">
                <option value="clean-eating" selected>Clean Eating & Wellness</option>
                <option value="weight-loss">Weight Management</option>
                <option value="fitness">Active Strength & Fitness</option>
              </select>
            </div>

            <div class="planner-form-group">
              <label class="planner-form-label" for="planner-category">Preferred Product Category</label>
              <select id="planner-category" class="planner-select">
                <option value="Fresh Produce" selected>Fresh Produce</option>
                <option value="Organic Pantry">Organic Pantry</option>
                <option value="Dairy Alternatives">Dairy Alternatives</option>
                <option value="Healthy Snacks">Healthy Snacks</option>
                <option value="Meal Kits">Meal Kits</option>
              </select>
            </div>

            <button class="btn btn-primary" id="generate-plan-btn" style="width: 100%; margin-top: var(--spacing-sm);">Generate Recommendations</button>
          </div>

          <div class="planner-output-card">
            <div class="planner-disclaimer">
              <strong>Important AI Disclaimer:</strong> AI meal and product suggestions are provided for general lifestyle support only. They are not medical or dietary treatment advice. Customers with allergies, medical conditions, or specific health needs should check product labels carefully and consult a qualified professional when necessary.
            </div>
            
            <div id="planner-results-area" class="planner-output-empty">
              <span style="font-size: 48px;">🥗</span>
              <p style="margin-top: 10px;">Select your options and click "Generate Recommendations" to view realistic suggestions connected to our inventory.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 5. OUR FARMERS PAGE -->
      <section id="farmers-page" class="page-section ${currentTab === 'farmers' ? 'active' : ''}">
