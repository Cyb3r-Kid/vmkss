"""End-to-end verification suite against the production preview server."""
import json
import os
import re
from pathlib import Path
from urllib.parse import parse_qs, urlparse
from playwright.sync_api import sync_playwright, expect

BASE = os.environ.get("VMK_PREVIEW", "http://127.0.0.1:4173").rstrip("/")
OUT = Path("C:/Users/Dell/.gemini/antigravity/brain/83e92b10-d955-43d8-9157-d34ea59fa621/scratch/screenshots")
OUT.mkdir(parents=True, exist_ok=True)
ROOT = Path(__file__).resolve().parents[1]
ROUTES = ["/", "/catalogue", "/products", "/work", "/about", "/contact", "/quotation"]
WIDTHS = [320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440, 1920]


def verify_assets(page):
    studio = list(json.loads((ROOT / "src/data/studio.json").read_text(encoding="utf-8")).values())
    projects = []
    for row in json.loads((ROOT / "src/data/projects.json").read_text(encoding="utf-8")):
        projects.extend(row["images"])
    for asset in studio + projects:
        for field in ("small", "src"):
            response = page.request.get(BASE + asset[field])
            assert response.ok and response.headers["content-type"].startswith("image/webp"), asset[field]
    print(f"Verified both WebP sizes of {len(studio)} studio + {len(projects)} project assets")


def check():
    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel=os.environ.get("VMK_BROWSER", "chrome"))
        context = browser.new_context(viewport={"width": 1440, "height": 900})
        page = context.new_page()
        page.set_default_timeout(10000)
        page.on("pageerror", lambda e: errors.append(f"PAGEERROR: {e}"))
        page.on("console", lambda m: errors.append(f"CONSOLE: {m.text}") if m.type == "error" else None)

        def visit(path):
            resp = page.goto(BASE + path, wait_until="networkidle")
            assert resp and resp.ok, path

        # 1. FULL-SCREEN CLOSED SHUTTER EXPERIENCE (DESKTOP)
        visit("/")
        page.wait_for_timeout(300)
        shutter = page.locator(".shutter-overlay")
        expect(shutter).to_be_visible()
        box = shutter.bounding_box()
        assert box["x"] <= 1 and box["y"] <= 1, f"Shutter offset: {box}"
        assert box["width"] >= 1438 and box["height"] >= 898, f"Shutter not full viewport: {box}"
        assert page.locator(".shutter-experience").get_attribute("data-shutter-state") == "closed"
        assert shutter.locator('img[src="/images/brand/vmk-logo.webp"]').count() == 1
        assert "SCROLL TO OPEN" in shutter.inner_text()
        # No shop-interior images anywhere on the homepage
        html = page.content()
        for banned in ("/images/workshop/", "/images/accessories/", "workshop-front", "accessories-floor", "fabrication-materials", "steel-accessories", "steel-display", "steel-railings", "workshop-storage"):
            assert banned not in html, f"Shop interior photo leaked on homepage: {banned}"
        page.evaluate("() => document.fonts.ready")
        loaded_fonts = page.evaluate("() => Array.from(document.fonts).filter(f => f.status === 'loaded').map(f => f.family)")
        assert any("Sora" in f for f in loaded_fonts), f"Sora not loaded: {loaded_fonts}"
        assert any("DM Sans" in f for f in loaded_fonts), f"DM Sans not loaded: {loaded_fonts}"
        page.screenshot(path=OUT / "01-desktop-shutter-closed.png")

        # Mid-scroll shutter opening
        runway = page.evaluate("document.querySelector('.shutter-experience').offsetHeight - window.innerHeight")
        page.evaluate(f"window.scrollTo(0, {runway * 0.45})")
        page.wait_for_timeout(650)
        mid_progress = float(page.locator(".shutter-experience").get_attribute("data-shutter-progress"))
        assert 0.25 < mid_progress < 0.8, f"Unexpected mid scroll progress: {mid_progress}"
        curtain_box = page.locator(".shutter-curtain").bounding_box()
        assert curtain_box["y"] < -100, f"Shutter curtain did not move upward: {curtain_box}"
        page.screenshot(path=OUT / "02-desktop-shutter-opening.png")

        # Complete opening via Enter Shop button from top
        page.evaluate("window.scrollTo(0, 0)")
        page.wait_for_timeout(500)
        page.get_by_role("button", name="Enter Shop").click()
        page.wait_for_function("document.querySelector('.shutter-experience').getAttribute('data-shutter-state') === 'open'", timeout=5000)
        page.wait_for_timeout(450)
        expect(page.locator("h1")).to_contain_text("CRAFTED IN STEEL.")
        expect(page.locator("h1")).to_contain_text("BUILT AROUND")
        expect(page.locator("h1")).to_contain_text("YOUR VISION.")
        assert page.locator(".utility").count() == 0, "Unwanted utility bar still present"
        assert "Ulundurpet" not in page.locator(".hero").inner_text(), "Unwanted location label in hero"
        assert page.locator(".site-header--hero nav a").all_inner_texts() == ["Home", "About", "Fabrication", "Accessories", "Our Works", "Contact"]
        assert page.locator(".site-header--hero img[src='/images/brand/vmk-logo.webp']").count() == 1
        assert page.locator("footer img[src='/images/brand/vmk-logo.webp']").count() == 1
        expect(page.get_by_role("link", name="EXPLORE OUR FABRICATION")).to_have_attribute("href", "/catalogue")
        expect(page.get_by_role("link", name="EXPLORE ACCESSORIES")).to_have_attribute("href", "/products")
        assert page.locator(".hero-bg-img").evaluate("e => e.complete && e.naturalWidth > 0")
        page.wait_for_timeout(450)
        page.screenshot(path=OUT / "03-desktop-hero-revealed.png")

        # Scroll through homepage sections to verify normal scrolling + footer
        page.evaluate(f"window.scrollTo(0, {runway + 920})")
        page.wait_for_timeout(700)
        page.screenshot(path=OUT / "04-desktop-divisions.png")
        page.locator(".services-section").scroll_into_view_if_needed()
        page.wait_for_timeout(700)
        page.screenshot(path=OUT / "05-desktop-fabrication-services.png")
        page.locator(".accessories-section").scroll_into_view_if_needed()
        page.wait_for_timeout(700)
        page.screenshot(path=OUT / "06-desktop-accessories.png")
        page.locator(".process-section").scroll_into_view_if_needed()
        page.wait_for_timeout(700)
        page.screenshot(path=OUT / "07-desktop-process.png")
        page.locator("footer").scroll_into_view_if_needed()
        page.wait_for_timeout(500)
        expect(page.locator("footer")).to_be_in_viewport()
        page.screenshot(path=OUT / "08-desktop-footer.png")
        print("Desktop shutter, reveal, hero, sections and footer passed")

        # 2. DIVISION B — SALES & ACCESSORIES (/products)
        visit("/products")
        expect(page.locator(".product-card")).to_have_count(7)
        p_html = page.content()
        assert "/images/accessories/" not in p_html, "Old shop floor accessory crops leaked!"
        assert "/images/workshop/" not in p_html, "Old shop interior photos leaked!"
        page.screenshot(path=OUT / "09-desktop-products.png")
        page.get_by_role("searchbox").fill("chain")
        expect(page.locator(".product-card")).to_have_count(1)
        page.get_by_role("searchbox").fill("nonexistent hardware xyz")
        expect(page.get_by_role("heading", name="No matching items")).to_be_visible()
        page.get_by_role("button", name="Clear filters").click()
        page.get_by_role("group", name="Filter by category").get_by_role("button", name="Handles").click()
        expect(page.locator(".product-card")).to_have_count(1)
        page.get_by_role("button", name="View details", exact=True).first.click()
        expect(page.get_by_role("dialog")).to_contain_text("Request price")
        expect(page.get_by_role("link", name="Ask on WhatsApp")).to_have_attribute("href", re.compile("wa.me/919655240422"))
        page.get_by_role("dialog").get_by_role("link", name="Request a Quotation").click()
        expect(page).to_have_url(re.compile("/quotation\\?item=ss-door-pull-handles"))
        expect(page.get_by_label("Selected product / project")).to_have_value("ss-door-pull-handles")
        print("Division B accessories catalogue, search, filters, modal & preselection passed")

        # 3. DIVISION A — FABRICATION CATALOGUE (/catalogue)
        visit("/catalogue")
        expect(page.locator(".product-card")).to_have_count(12)
        page.get_by_role("group", name="Filter by category").get_by_role("button", name="Staircase railings").click()
        expect(page.locator(".product-card")).to_have_count(1)
        page.get_by_role("group", name="Filter by category").get_by_role("button", name="Window grills").click()
        expect(page.locator(".product-card")).to_have_count(4)
        page.get_by_role("group", name="Filter by category").get_by_role("button", name="Custom fabrication").click()
        expect(page.locator(".product-card")).to_have_count(1)
        page.get_by_role("group", name="Filter by category").get_by_role("button", name="All categories").click()
        page.get_by_label("Sort by").select_option("Name Z–A")
        page.get_by_role("button", name="Show more designs").click()
        expect(page.locator(".product-card")).to_have_count(24)
        page.wait_for_timeout(800)
        page.evaluate("() => Promise.all(Array.from(document.querySelectorAll('.product-card img')).filter(i => i.getBoundingClientRect().top < window.innerHeight).map(i => i.complete ? null : new Promise(r => { i.onload = r; i.onerror = r; })))")
        page.screenshot(path=OUT / "10-desktop-catalogue.png")
        print("Division A fabrication catalogue passed")

        # 4. COMPLETED WORKS GALLERY (/work)
        visit("/work")
        w_html = page.content()
        for removed in ("entrance-ramp-handrail", "recessed-double-gate", "vertical-balcony-railing", "diamond-detail-railing", "terrace-guardrail"):
            assert removed not in w_html, f"Withheld watermarked project leaked: {removed}"
        page.get_by_role("group", name="Filter project gallery").get_by_role("button", name=re.compile("^Window grills")).click()
        expect(page.locator(".project")).to_have_count(4)
        page.screenshot(path=OUT / "11-desktop-gallery.png")
        page.locator(".project").first.click()
        title = page.locator("dialog h2").inner_text()
        page.keyboard.press("ArrowRight")
        assert page.locator("dialog h2").inner_text() != title
        page.get_by_role("button", name="Previous project").click()
        expect(page.locator("dialog h2")).to_have_text(title)
        page.locator("dialog").get_by_role("link", name="Enquire about similar work").click()
        expect(page.get_by_label("Enquiry category")).to_have_value("fabrication")
        print("Completed works gallery filtering, lightbox & enquiry CTA passed")

        # 5. QUOTATION FORM VALIDATION & WHATSAPP ENCODING
        page.get_by_label("Describe your requirement").fill("Custom SS window grill matching pictured design")
        page.get_by_label("Quantity").fill("2")
        page.get_by_label("Measurements (approximate)").fill("120 x 90 cm")
        page.get_by_label("Installation location").fill("First floor bedroom")
        page.get_by_label("Design details").fill("Curved brushed bars")
        page.get_by_label("Reference image (optional)").set_input_files(ROOT / "public/images/studio/acc-door-handles.webp")
        page.get_by_label("Customer name").fill("Arun Kumar")
        page.get_by_label("Location / city").fill("Ulundurpet")
        page.get_by_label("Phone number").fill("1234")
        page.get_by_role("button", name="Review enquiry summary").click()
        assert page.get_by_label("Phone number").evaluate("e => !e.validity.valid")
        page.get_by_label("Phone number").fill("+91 98765 43210")
        page.get_by_role("button", name="Review enquiry summary").click()
        expect(page.get_by_role("heading", name="Review your enquiry")).to_be_visible()
        expect(page.locator(".summary-reminder")).to_contain_text("not uploaded automatically")
        wa_href = page.get_by_role("link", name="Send via WhatsApp").get_attribute("href")
        u = urlparse(wa_href)
        assert u.netloc == "wa.me" and u.path == "/919655240422"
        msg = parse_qs(u.query)["text"][0]
        for token in [title, "Quantity: 2", "120 x 90 cm", "First floor bedroom", "Curved brushed bars", "Arun Kumar", "Ulundurpet", "acc-door-handles.webp"]:
            assert token in msg, f"Missing token in WhatsApp msg: {token}"
        page.screenshot(path=OUT / "12-desktop-quotation-summary.png")
        print("Quotation validation, summary, attachment notice & WhatsApp encoding passed")

        # 6. ABOUT & CONTACT
        visit("/about")
        assert "gas welding" in page.content().lower()
        assert "rust-proof" not in page.content().lower()
        visit("/contact")
        assert page.locator('a[href="tel:+919655240422"]').count() >= 1
        assert page.locator('a[href="tel:+919566764742"]').count() >= 1
        assert page.locator('a[href*="google.com/maps"]').count() >= 1
        verify_assets(page)

        # 7. RESPONSIVE OVERFLOW SWEEP (320 -> 1440 across all 7 routes)
        for width in WIDTHS:
            page.set_viewport_size({"width": width, "height": 844 if width < 700 else 900})
            for path in ROUTES:
                visit(path)
                overflow = page.evaluate("document.documentElement.scrollWidth - window.innerWidth")
                assert overflow <= 1, f"Horizontal overflow {overflow}px at {width}px on {path}"
            print(f"All 7 routes clean (no horizontal overflow) at {width}px", flush=True)

        # 8. MOBILE VISUAL SCREENSHOTS & INTERACTIONS (390x844)
        page.set_viewport_size({"width": 390, "height": 844})
        visit("/")
        page.wait_for_timeout(300)
        mbox = page.locator(".shutter-overlay").bounding_box()
        assert mbox["width"] >= 389 and mbox["height"] >= 843, f"Mobile shutter not full viewport: {mbox}"
        page.screenshot(path=OUT / "13-mobile-shutter-closed.png")
        page.get_by_role("button", name="Enter Shop").click()
        page.wait_for_function("document.querySelector('.shutter-experience').getAttribute('data-shutter-state') === 'open'", timeout=5000)
        page.wait_for_timeout(450)
        page.screenshot(path=OUT / "14-mobile-hero-revealed.png")
        page.get_by_role("button", name="Open navigation menu").click()
        expect(page.get_by_role("dialog")).to_be_visible()
        page.wait_for_timeout(200)
        page.screenshot(path=OUT / "14b-mobile-menu-open.png")
        page.keyboard.press("Escape")
        visit("/products")
        page.screenshot(path=OUT / "15-mobile-products.png")
        visit("/quotation")
        page.screenshot(path=OUT / "16-mobile-quotation.png")

        # 9. WIDESCREEN 1920x1080 HERO CHECK
        page.emulate_media(reduced_motion="no-preference")
        page.set_viewport_size({"width": 1920, "height": 1080})
        visit("/")
        page.get_by_role("button", name="Enter Shop").click()
        page.wait_for_function("document.querySelector('.shutter-experience').getAttribute('data-shutter-state') === 'open'", timeout=5000)
        page.wait_for_timeout(550)
        page.screenshot(path=OUT / "17-widescreen-hero-1920.png")

        # 10. REDUCED MOTION CHECK
        page.emulate_media(reduced_motion="reduce")
        visit("/")
        assert page.locator(".shutter-overlay").count() == 0
        assert page.locator(".shutter-experience").get_attribute("data-shutter-state") == "open"
        expect(page.locator("h1")).to_contain_text("CRAFTED IN STEEL.")

        assert not errors, f"Browser errors detected: {errors}"
        print("ALL CHECKS PASSED with zero console/page errors!")
        browser.close()


if __name__ == "__main__":
    check()
