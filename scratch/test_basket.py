import sys
from playwright.sync_api import sync_playwright

def test():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        
        # Listen to console events
        def on_console(msg):
            print(f"[CONSOLE {msg.type}]: {msg.text}")
        page.on("console", on_console)
        
        # Go to port 5174
        print("Navigating to http://localhost:5174...")
        page.goto('http://localhost:5174')
        page.wait_for_load_state('networkidle')
        
        # Navigate to Shop
        print("Clicking Shop navigation link...")
        shop_link = page.locator('text=Shop').first
        shop_link.click()
        page.wait_for_timeout(1000)
        
        page.screenshot(path='scratch/shop_page.png')
        print("Took shop_page screenshot.")
        
        # Click Add on the first product
        print("Clicking Add button on first product...")
        add_btn = page.locator('.btn-add').first
        if add_btn.is_visible():
            add_btn.click()
            page.wait_for_timeout(1000)
        else:
            print("Add button not found on Shop page!")
            
        # Open basket drawer
        print("Clicking basket button...")
        basket_btn = page.locator('.basket-btn')
        basket_btn.click()
        page.wait_for_timeout(1000)
        
        page.screenshot(path='scratch/basket_items_added.png')
        print("Took basket_items_added screenshot.")
        
        # Click Proceed to Shipping
        print("Clicking Proceed to Shipping...")
        proceed_btn = page.locator('#go-to-step-2-btn')
        proceed_btn.click()
        page.wait_for_timeout(1000)
        
        page.screenshot(path='scratch/step_2_form.png')
        print("Took step_2_form screenshot.")
        
        # Fill in the shipping form
        print("Filling in shipping form...")
        page.locator('#shipping-name').fill("Jane Doe")
        page.locator('#shipping-email').fill("jane@example.com")
        page.locator('#shipping-address').fill("123 Green Way, Eco City")
        page.locator('#shipping-phone').fill("555-0199")
        page.wait_for_timeout(500)
        
        # Click Review Order to go to Step 3
        print("Clicking Review Order...")
        review_btn = page.locator('#go-to-step-3-btn')
        review_btn.click()
        page.wait_for_timeout(1000)
        
        page.screenshot(path='scratch/step_3_review.png')
        print("Took step_3_review screenshot.")
        
        # Apply promo code FRESH20
        print("Applying promo code FRESH20...")
        page.locator('#promo-input-code').fill("FRESH20")
        page.locator('#promo-apply-btn').click()
        page.wait_for_timeout(1000)
        
        page.screenshot(path='scratch/step_3_promo_applied.png')
        print("Took step_3_promo_applied screenshot.")
        
        # Click Place Order
        print("Clicking Place Order...")
        place_order_btn = page.locator('#place-order-btn')
        place_order_btn.click()
        page.wait_for_timeout(1500)
        
        page.screenshot(path='scratch/step_4_success.png')
        print("Took step_4_success screenshot.")
        
        # Click Done
        print("Clicking Done button...")
        done_btn = page.locator('#checkout-done-btn')
        done_btn.click()
        page.wait_for_timeout(1000)
        
        page.screenshot(path='scratch/back_to_home.png')
        print("Took back_to_home screenshot.")
        
        # Clean up
        browser.close()

if __name__ == '__main__':
    test()
