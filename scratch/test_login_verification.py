import sys
import time
from playwright.sync_api import sync_playwright

def safe_print(*args, **kwargs):
    try:
        sys.stdout.write(" ".join(map(str, args)) + "\n")
        sys.stdout.flush()
    except UnicodeEncodeError:
        safe_args = [str(arg).encode('ascii', errors='replace').decode('ascii') for arg in args]
        sys.stdout.write(" ".join(safe_args) + "\n")
        sys.stdout.flush()

print = safe_print

def run_test():
    print("Starting Login 3D Cinematic E2E Verification Test (with Console logging)...")
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context()
        page = context.new_page()
        
        # Listen for console messages and page errors
        page.on("console", lambda msg: print(f"[CONSOLE {msg.type}] {msg.text}"))
        page.on("pageerror", lambda err: print(f"[PAGE ERROR] {err}"))
        
        print("Navigating to http://localhost:5173/ ...")
        page.goto('http://localhost:5173/')
        page.wait_for_load_state('networkidle')
        
        # Check if page has latest script contents
        script_text = page.evaluate("() => fetch('/src/main.js').then(r => r.text())")
        print("Browser main.js has 'Binding headerLoginBtn':", 'Binding headerLoginBtn' in script_text)
        
        # 1. Check if Log In button is present in the header
        header_login_btn = page.locator('#header-login-btn')
        if header_login_btn.is_visible():
            print("[SUCCESS] Found Header Log In button.")
        else:
            print("[ERROR] Header Log In button not found.")
            sys.exit(1)
            
        # 2. Click the button and check if modal opens
        print("Clicking Header Log In button...")
        header_login_btn.click()
        page.wait_for_selector('#login-modal.open', timeout=5000)
        print("[SUCCESS] Login modal is opened with class '.open'.")
        
        card = page.locator('#login-card-3d')
        
        # 3. Test Flip to Sign Up (Back Face)
        print("Clicking 'Create one' link...")
        page.click('#go-to-signup')
        page.wait_for_timeout(500)  # Wait for flip transition
        card_class = card.get_attribute('class')
        if 'flipped-signup' in card_class:
            print("[SUCCESS] Card rotated Y-axis (class has '.flipped-signup').")
        else:
            print(f"[ERROR] Card Y-axis rotate failed. Card class: {card_class}")
            sys.exit(1)
            
        # 4. Test Password Strength gauge typing
        signup_pass = page.locator('#signup-password')
        signup_pass.fill('short')
        page.wait_for_timeout(200)
        strength_lbl = page.locator('#signup-password-strength-text')
        print(f"Password strength indicator for 'short': {strength_lbl.inner_text()}")
        
        signup_pass.fill('very_strong_password_with_123_and_symbols_abc')
        page.wait_for_timeout(200)
        print(f"Password strength indicator for strong pass: {strength_lbl.inner_text()}")
        
        # 5. Flip back to Sign In (Front Face)
        print("Clicking 'Sign In' link...")
        page.click('#go-to-signin')
        page.wait_for_timeout(500)
        card_class = card.get_attribute('class')
        if 'flipped-signup' not in card_class and 'flipped-forgot' not in card_class:
            print("[SUCCESS] Card rotated Y-axis back to front.")
        else:
            print(f"[ERROR] Card rotate back failed. Card class: {card_class}")
            sys.exit(1)
            
        # 6. Test Flip to Forgot Password (X-axis Face)
        print("Clicking 'Forgot Password?' link...")
        page.click('#forgot-password-link')
        page.wait_for_timeout(500)
        card_class = card.get_attribute('class')
        if 'flipped-forgot' in card_class:
            print("[SUCCESS] Card rotated X-axis (class has '.flipped-forgot').")
        else:
            print(f"[ERROR] Card X-axis rotate failed. Card class: {card_class}")
            sys.exit(1)
            
        # 7. Test back to Sign In
        print("Clicking 'Back' button in Forgot face...")
        page.click('#forgot-back-btn-3d')
        page.wait_for_timeout(500)
        
        # 8. Test Submit invalid Sign In input
        print("Submitting login form with invalid password length...")
        page.fill('#signin-email', 'tester@greenbasket.com')
        page.fill('#signin-password', '123')
        page.click('#signin-form button[type="submit"]')
        
        # Verify signin error banner is active
        page.wait_for_selector('#signin-error-banner')
        err_banner = page.locator('#signin-error-banner')
        print(f"[SUCCESS] Received validation warning: '{err_banner.inner_text()}'")
        
        # 9. Test Successful Sign In
        print("Submitting login form with valid credentials...")
        page.fill('#signin-email', 'jane.doe@greenbasket.com')
        page.fill('#signin-password', 'securepassword123')
        page.click('#signin-form button[type="submit"]')
        
        # Wait for modal to close and state transitions
        print("Waiting for mock authentication query latency...")
        page.wait_for_selector('#login-modal.open', state='hidden', timeout=5000)
        print("[SUCCESS] Login modal closed.")
        
        # Verify user profile avatar is visible
        profile_btn = page.locator('.profile-menu-btn')
        if profile_btn.is_visible():
            name_span = page.locator('.profile-name-span')
            print(f"[SUCCESS] Authenticated! Logged in avatar name displays: '{name_span.inner_text()}'.")
        else:
            print("[ERROR] Profile avatar buttons not rendered in Header actions container.")
            sys.exit(1)
            
        # Verify account tab is active
        page.wait_for_selector('#account-page.active')
        print("[SUCCESS] Automatically redirected to the user account dashboard.")
        
        # 10. Check localStorage item persistence
        user_session = page.evaluate("() => localStorage.getItem('greenbasket_user')")
        print(f"[SUCCESS] LocalStorage session 'greenbasket_user' contains: {user_session}")
        
        browser.close()
        print("\nAll 3D Cinematic Login verification tests completed successfully!")

if __name__ == '__main__':
    run_test()
