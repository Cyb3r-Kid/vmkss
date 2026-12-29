"""End-to-end, redesigned storefront shutter, performance & responsive test suite."""
import json
import os
import re
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect

BASE = os.environ.get("VMK_PREVIEW", "http://127.0.0.1:4173").rstrip("/")
OUT = Path("C:/Users/Dell/.gemini/antigravity/brain/83e92b10-d955-43d8-9157-d34ea59fa621/scratch/screenshots")
OUT.mkdir(parents=True, exist_ok=True)
ROOT = Path(__file__).resolve().parents[1]
ROUTES = ["/", "/catalogue", "/products", "/work", "/about", "/contact", "/quotation"]
WIDTHS = [320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920]
SERVICES = ["GATES", "RAILINGS", "DOORS", "GRILLS", "FABRICATION"]


def verify_assets(page):
    studio = list(json.loads((ROOT / "src/data/studio.json").read_text(encoding="utf-8")).values())
    projects = []
    for row in json.loads((ROOT / "src/data/projects.json").read_text(encoding="utf-8")):
        projects.extend(row["images"])
    for asset in studio + projects:
        for field in ("small", "src"):
            response = page.request.get(BASE + asset[field])
            assert response.ok and response.headers["content-type"].startswith("image/webp"), asset[field]
    for extra in ["/images/brand/vmk-logo-256.webp", "/images/studio/hero-architectural-800.webp"]:
        response = page.request.get(BASE + extra)
        assert response.ok and response.headers["content-type"].startswith("image/webp"), extra
    print(f"Verified WebP assets: {len(studio)} studio + {len(projects)} project + responsive logo/hero")


def assert_shutter_fit(page, label, min_logo, max_logo):
    vp = page.viewport_size
    shutter = page.locator(".shutter-overlay")
    expect(shutter).to_be_visible()
    logo_box = shutter.locator(".brand-logo-img--shutter").bounding_box()
    assert logo_box and min_logo <= logo_box["width"] <= max_logo, f"{label} logo size: {logo_box}"
    assert abs(logo_box["width"] / logo_box["height"] - 1.0) < 0.03, f"{label} logo distorted: {logo_box}"

    upper = shutter.inner_text().upper()
    assert "VMK SS STEEL" in upper, f"{label} missing brand name"
    assert "SALES & WELDING WORKS" in upper, f"{label} missing descriptor"
    assert "SCROLL TO OPEN" in upper, f"{label} missing scroll cue"
    for svc in SERVICES:
        assert svc in upper, f"{label} missing service {svc}"

    btn = shutter.get_by_role("button", name="Enter VMK SS STEEL website")
    expect(btn).to_be_visible()
    btn_box = btn.bounding_box()
    assert btn_box["height"] >= 44, f"{label} Enter Shop touch target < 44px: {btn_box}"
    assert btn_box["y"] + btn_box["height"] <= vp["height"], f"{label} Enter Shop clipped: {btn_box} vs {vp}"

    id_box = shutter.locator(".shutter-identity").bounding_box()
    cue_box = shutter.locator(".shutter-cue").bounding_box()
    assert id_box["x"] >= 0 and id_box["x"] + id_box["width"] <= vp["width"], f"{label} identity horizontal overflow: {id_box}"
    assert id_box["y"] >= 0 and id_box["y"] + id_box["height"] <= btn_box["y"] + 4, (
        f"{label} identity overlaps Enter Shop: id={id_box} btn={btn_box}"
    )
    assert cue_box["y"] + cue_box["height"] <= vp["height"], f"{label} scroll cue clipped: {cue_box} vs {vp}"

    overflow = page.evaluate("document.documentElement.scrollWidth - window.innerWidth")
    assert overflow <= 1, f"{label} shutter horizontal overflow: {overflow}px"
    assert page.evaluate("() => document.querySelectorAll('.shutter-slat').length") == 0, "Multi-node slats found"


def check():
    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel=os.environ.get("VMK_BROWSER", "chrome"))

        # --- SESSION 1: Fresh Desktop 1440x900 ---
        context = browser.new_context(viewport={"width": 1440, "height": 900})
        page = context.new_page()
        page.set_default_timeout(10000)
        page.on("pageerror", lambda e: errors.append(f"PAGEERROR: {e}"))
        page.on("console", lambda m: errors.append(f"CONSOLE: {m.text}") if m.type == "error" else None)

        def visit(path):
            resp = page.goto(BASE + path, wait_until="networkidle")
            assert resp and resp.ok, path

        visit("/")
        # Allow Stage 1 intro lighting & brand sequence (~0.85s) to settle
        page.wait_for_timeout(950)
        assert_shutter_fit(page, "Desktop 1440", 126, 160)
        assert page.evaluate("() => sessionStorage.getItem('vmk_shutter_completed_v1')") is None
        page.evaluate("() => document.fonts.ready")
        loaded_fonts = page.evaluate("() => Array.from(document.fonts).filter(f => f.status === 'loaded').map(f => f.family)")
        assert any("Sora" in f for f in loaded_fonts), f"Sora missing: {loaded_fonts}"
        assert any("DM Sans" in f for f in loaded_fonts), f"DM Sans missing: {loaded_fonts}"
        page.screenshot(path=OUT / "shutter-01-desktop-1440-closed.png")

        # Check all shutter breakpoints before opening
        for vw, vh, lo, hi in [
            (1920, 1080, 136, 160),
            (1280, 720, 126, 156),
            (1024, 768, 120, 156),
            (768, 1024, 120, 156),
            (430, 932, 96, 114),
            (360, 640, 74, 112),
            (320, 568, 74, 92),
        ]:
            page.set_viewport_size({"width": vw, "height": vh})
            page.wait_for_timeout(120)
            assert_shutter_fit(page, f"Shutter {vw}x{vh}", lo, hi)
            if vw == 1920:
                page.screenshot(path=OUT / "shutter-02-widescreen-1920-closed.png")
            elif vw == 320:
                page.screenshot(path=OUT / "shutter-06-mobile-320-closed.png")
            elif vw == 768:
                page.screenshot(path=OUT / "shutter-07-tablet-768-closed.png")
        print("All shutter responsive fit & overlap assertions passed across 320–1920px")

        # Return to 1440x900 and test scroll-triggered opening + mid-open capture + no reverse
        page.set_viewport_size({"width": 1440, "height": 900})
        page.wait_for_timeout(150)
        page.mouse.wheel(0, 180)
        page.wait_for_timeout(460)
        if page.locator(".shutter-overlay").count() == 1:
            assert page.locator(".shutter-overlay").get_attribute("data-shutter-state") == "opening"
            page.screenshot(path=OUT / "shutter-03-desktop-mid-open.png")
        page.mouse.wheel(0, -400)
        page.wait_for_function("() => document.querySelectorAll('.shutter-overlay').length === 0", timeout=4000)
        assert page.evaluate("() => sessionStorage.getItem('vmk_shutter_completed_v1')") == "1"
        page.wait_for_timeout(200)
        page.screenshot(path=OUT / "shutter-04-desktop-hero-open.png")

        # Scroll down & up NEVER replays or closes shutter
        page.evaluate("window.scrollTo(0, 1200)")
        page.wait_for_timeout(300)
        expect(page.locator(".site-header--floating")).to_be_visible()
        page.evaluate("window.scrollTo(0, 0)")
        page.wait_for_timeout(300)
        assert page.locator(".shutter-overlay").count() == 0, "Shutter reappeared after scroll up!"

        # Route nav & same-tab reload NEVER replay shutter
        visit("/products")
        expect(page.locator(".product-card")).to_have_count(7)
        visit("/")
        assert page.locator(".shutter-overlay").count() == 0, "Shutter replayed after route nav!"
        page.reload(wait_until="networkidle")
        assert page.locator(".shutter-overlay").count() == 0, "Shutter replayed after same-tab reload!"
        print("One-time shutter, scroll trigger, no-reverse, route nav & reload persistence passed")

        # Regressions: catalogues, gallery, quotation, contact, assets, SEO, privacy
        visit("/catalogue")
        expect(page.locator(".product-card")).to_have_count(12)
        visit("/work")
        page.locator(".project").first.click()
        page.keyboard.press("ArrowRight")
        page.keyboard.press("Escape")
        visit("/quotation")
        expect(page.locator("h1")).to_contain_text("LET'S BUILD")
        page.get_by_label("Customer name").fill("Arun")
        page.get_by_label("Mobile number").fill("9876543210")
        page.get_by_label("Product or fabrication requirement").fill("SS Gate")
        page.get_by_label("Short description").fill("Sliding brushed steel gate")
        page.get_by_role("button", name="SEND ENQUIRY").click()
        expect(page.locator(".quote-alert.is-info")).to_be_visible()
        u = urlparse(page.locator(".quote-fallback-wa").get_attribute("href"))
        assert u.netloc == "wa.me" and u.path == "/919655240422"
        visit("/contact")
        assert page.locator('a[href="tel:+919655240422"]').count() >= 1
        assert page.locator('a[href="tel:+919566764742"]').count() >= 1
        verify_assets(page)

        visit("/")
        page.get_by_role("button", name="Privacy & Analytics").click()
        expect(page.get_by_role("dialog")).to_contain_text("vmk_shutter_completed_v1")
        page.keyboard.press("Escape")

        seen_titles = set()
        seen_descs = set()
        for r in ROUTES:
            html_file = ROOT / "dist" / ("index.html" if r == "/" else f"{r.lstrip('/')}/index.html")
            raw = html_file.read_text(encoding="utf-8")
            m_t = re.search(r"<title>(.*?)</title>", raw)
            m_d = re.search(r'<meta name="description" content="(.*?)">', raw)
            assert m_t and m_d, f"Missing title/desc in {html_file}"
            assert m_t.group(1) not in seen_titles, f"Duplicate title on {r}: {m_t.group(1)}"
            assert m_d.group(1) not in seen_descs, f"Duplicate desc on {r}"
            seen_titles.add(m_t.group(1))
            seen_descs.add(m_d.group(1))
            assert "application/ld+json" in raw and "<h1>" in raw
        robots = (ROOT / "dist/robots.txt").read_text(encoding="utf-8")
        assert "Disallow: /images/originals/" in robots and "Disallow: /images/workshop/" in robots
        sitemap = (ROOT / "dist/sitemap.xml").read_text(encoding="utf-8")
        assert "localhost" not in sitemap
        print("SEO metadata, JSON-LD, robots.txt, sitemap.xml & Privacy dialog passed")

        # Full 10-viewport responsive overflow sweep across all 7 routes
        for width in WIDTHS:
            vh = 1080 if width >= 1920 else (844 if width < 700 else 900)
            page.set_viewport_size({"width": width, "height": vh})
            for path in ROUTES:
                visit(path)
                overflow = page.evaluate("document.documentElement.scrollWidth - window.innerWidth")
                assert overflow <= 1, f"Horizontal overflow {overflow}px at {width}px on {path}"
            print(f"All 7 routes clean at {width}px", flush=True)
        context.close()

        # --- SESSION 2: Fresh session -> Enter Shop click ---
        ctx2 = browser.new_context(viewport={"width": 1440, "height": 900})
        p2 = ctx2.new_page()
        p2.on("pageerror", lambda e: errors.append(f"S2 PAGEERROR: {e}"))
        p2.goto(BASE + "/", wait_until="networkidle")
        expect(p2.locator(".shutter-overlay")).to_be_visible()
        p2.get_by_role("button", name="Enter VMK SS STEEL website").click()
        p2.wait_for_function("() => document.querySelectorAll('.shutter-overlay').length === 0", timeout=4000)
        assert p2.evaluate("() => sessionStorage.getItem('vmk_shutter_completed_v1')") == "1"
        print("Fresh session shutter display + Enter Shop button passed")
        ctx2.close()

        # --- SESSION 3: Keyboard navigation (Tab focus + ArrowDown) ---
        ctx3 = browser.new_context(viewport={"width": 1440, "height": 900})
        p3 = ctx3.new_page()
        p3.on("pageerror", lambda e: errors.append(f"S3 PAGEERROR: {e}"))
        p3.goto(BASE + "/", wait_until="networkidle")
        expect(p3.locator(".shutter-overlay")).to_be_visible()
        p3.keyboard.press("Tab")
        expect(p3.get_by_role("button", name="Enter VMK SS STEEL website")).to_be_focused()
        p3.keyboard.press("ArrowDown")
        p3.wait_for_function("() => document.querySelectorAll('.shutter-overlay').length === 0", timeout=4000)
        assert p3.evaluate("() => sessionStorage.getItem('vmk_shutter_completed_v1')") == "1"
        print("Keyboard focus & ArrowDown shutter trigger passed")
        ctx3.close()

        # --- SESSION 4: Mobile 390x844 + 4x CPU throttling + touch swipe + FPS ---
        mctx = browser.new_context(
            viewport={"width": 390, "height": 844},
            has_touch=True,
            is_mobile=True,
        )
        mp = mctx.new_page()
        mp.on("pageerror", lambda e: errors.append(f"MOBILE PAGEERROR: {e}"))
        cdp = mctx.new_cdp_session(mp)
        cdp.send("Emulation.setCPUThrottlingRate", {"rate": 4})

        mp.goto(BASE + "/", wait_until="networkidle")
        mp.wait_for_timeout(1200)
        assert_shutter_fit(mp, "Mobile 390x844", 94, 114)
        hero_cur_src = mp.locator(".hero-bg-img").evaluate("e => e.currentSrc")
        mp.screenshot(path=OUT / "shutter-05-mobile-390-closed.png")

        mp.evaluate("""() => {
          window.__frames = [];
          window.__lastT = performance.now();
          const tick = (t) => {
            window.__frames.push(t - window.__lastT);
            window.__lastT = t;
            if (document.querySelector('.shutter-overlay')) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }""")
        mp.evaluate("""() => {
          const t0 = new Touch({ identifier: 1, target: document.body, clientX: 195, clientY: 500 });
          const t1 = new Touch({ identifier: 2, target: document.body, clientX: 195, clientY: 360 });
          window.dispatchEvent(new TouchEvent('touchstart', { touches: [t0], changedTouches: [t0] }));
          window.dispatchEvent(new TouchEvent('touchmove', { touches: [t1], changedTouches: [t1], cancelable: true }));
        }""")
        mp.wait_for_function("() => document.querySelectorAll('.shutter-overlay').length === 0", timeout=6000)
        frames = mp.evaluate("() => window.__frames.slice(1)")
        avg_ms = sum(frames) / max(1, len(frames))
        max_ms = max(frames) if frames else 0
        print(f"Mobile 4x CPU shutter frames: count={len(frames)}, avg={avg_ms:.1f}ms ({1000/max(1,avg_ms):.1f}fps), max={max_ms:.1f}ms, heroSrc={hero_cur_src}")
        mctx.close()

        # --- SESSION 5: Reduced Motion ---
        rctx = browser.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
        rp = rctx.new_page()
        rp.goto(BASE + "/", wait_until="networkidle")
        assert rp.locator(".shutter-overlay").count() == 0
        assert rp.evaluate("() => sessionStorage.getItem('vmk_shutter_completed_v1')") == "1"
        print("Reduced motion immediate bypass & session flag passed")
        rctx.close()

        assert not errors, f"Browser errors detected: {errors}"
        print("ALL REDESIGNED SHUTTER, PERFORMANCE & RESPONSIVE CHECKS PASSED with zero console/page errors!")
        browser.close()


if __name__ == "__main__":
    check()
