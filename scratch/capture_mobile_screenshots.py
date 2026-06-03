import os
import sys
from playwright.sync_api import sync_playwright

def capture():
    artifact_dir = r"C:\Users\Tko\.gemini\antigravity-ide\brain\e3acaa47-ed8a-401d-a96c-db277ea4554e"
    viewports = [
        {"name": "mobile_390", "width": 390, "height": 844},
        {"name": "mobile_430", "width": 430, "height": 932},
        {"name": "tablet_768", "width": 768, "height": 1024},
        {"name": "desktop_1280", "width": 1280, "height": 800}
    ]
    
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        
        # We will capture Home, Shop, Subscriptions, AI Planner, Farmers, About, Blog tabs
        tabs = ["home", "shop", "subscriptions", "planner", "farmers", "about", "blog"]
        
        for vp in viewports:
            print(f"Capturing viewport {vp['name']} ({vp['width']}x{vp['height']})...")
            context = browser.new_context(viewport={"width": vp["width"], "height": vp["height"]})
            page = context.new_page()
            
            page.goto('http://localhost:5173/')
            page.wait_for_load_state('networkidle')
            
            # Capture home
            screenshot_path = os.path.join(artifact_dir, f"{vp['name']}_home.png")
            page.screenshot(path=screenshot_path, full_page=True)
            
            # Capture other tabs
            for tab in tabs:
                if tab == "home":
                    continue
                # Click the tab button
                # Navigation tabs are bound to buttons with data-tab
                try:
                    tab_btn = page.locator(f"button[data-tab='{tab}']").first
                    if tab_btn.is_visible():
                        tab_btn.click()
                        page.wait_for_timeout(300) # wait for page transitions
                        screenshot_path = os.path.join(artifact_dir, f"{vp['name']}_{tab}.png")
                        page.screenshot(path=screenshot_path, full_page=True)
                except Exception as e:
                    print(f"Could not capture tab '{tab}' for {vp['name']}: {e}")
                    
            context.close()
        browser.close()
    print("Done capturing screenshots!")

if __name__ == '__main__':
    capture()
