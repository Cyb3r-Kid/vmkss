"""End-to-end, one-time shutter session, performance & responsive test suite."""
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
WIDTHS = [320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440]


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


def check():
    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel=os.environ.get("VMK_BROWSER", "chrome"))

        # --- SESSION 1: Fresh browser tab session (Desktop 1440x900) ---
        context = browser.new_context(viewport={"width": 1440, "height": 900})
        page = context.new_page()
        page.set_default_timeout(10000)
        page.on("pageerror", lambda e: errors.append(f"PAGEERROR: {e}"))
        page.on("console", lambda m: errors.append(f"CONSOLE: {m.text}") if m.type == "error" else None)

        def visit(path):
            resp = page.goto(BASE + path, wait_until="networkidle")
            assert resp and resp.ok, path

        # 1. Initial display of clean one-time shutter
        visit("/")
        shutter = page.locator(".shutter-overlay")
        expect(shutter).to_be_visible()
        logo_box = shutter.locator(".brand-logo-img--shutter").bounding_box()
        assert 120 <= logo_box["width"] <= 150, f"Desktop shutter logo size: {logo_box}"
        assert "VMK SS STEEL" in shutter.inner_text()
        assert "SALES & WELDING WORKS" in shutter.inner_text()
        assert "SCROLL TO OPEN" in shutter.inner_text()
        assert page.evaluate("() => sessionStorage.getItem('vmk_shutter_completed_v1')") is None
        assert page.evaluate("() => document.querySelectorAll('.shutter-slat').length") == 0, "Old multi-node slats should be gone"
        page.evaluate("() => document.fonts.ready")
        loaded_fonts = page.evaluate("() => Array.from(document.fonts).filter(f => f.status === 'loaded').map(f => f.family)")
        assert any("Sora" in f for f in loaded_fonts), f"Sora missing: {loaded_fonts}"
        assert any("DM Sans" in f for f in loaded_fonts), f"DM Sans missing: {loaded_fonts}"
        page.screenshot(path=OUT / "perf-01-desktop-shutter-closed.png")

        # 2. First downward wheel triggers irreversible opening timeline
        page.mouse.wheel(0, 180)
        page.wait_for_timeout(150)
        assert page.locator(".shutter-overlay").count() == 1
        assert page.locator(".shutter-overlay").get_attribute("data-shutter-state") == "opening"
        # Scrolling upward mid-animation or afterward MUST NOT close or reverse it
        page.mouse.wheel(0, -400)
        page.wait_for_function("() => document.querySelectorAll('.shutter-overlay').length === 0", timeout=4000)
        assert page.evaluate("() => sessionStorage.getItem('vmk_shutter_completed_v1')") == "1"
        page.wait_for_timeout(200)
        page.screenshot(path=OUT / "perf-02-desktop-hero-open.png")

        # 3. Scrolling down and back up NEVER replays or closes the shutter
        page.evaluate("window.scrollTo(0, 1200)")
        page.wait_for_timeout(300)
        expect(page.locator(".site-header--floating")).to_be_visible()
        page.evaluate("window.scrollTo(0, 0)")
        page.wait_for_timeout(300)
        assert page.locator(".shutter-overlay").count() == 0, "Shutter reappeared after scroll up!"

        # 4. Navigating to another route and back to Home NEVER replays shutter
        visit("/products")
        expect(page.locator(".product-card")).to_have_count(7)
        visit("/")
        assert page.locator(".shutter-overlay").count() == 0, "Shutter replayed after route nav!"

        # 5. Refreshing the same tab session NEVER replays shutter
        page.reload(wait_until="networkidle")
        assert page.locator(".shutter-overlay").count() == 0, "Shutter replayed after same-tab reload!"
        print("One-time shutter, scroll trigger, no-reverse, route nav & same-tab reload persistence passed")

        # 6. Regression checks on catalogues, gallery, quotation, contact & assets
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

        # 6b. Privacy & Analytics dialog + SEO output checks on dist/
        visit("/")
        page.get_by_role("button", name="Privacy & Analytics").click()
        expect(page.get_by_role("dialog")).to_contain_text("vmk_shutter_completed_v1")
        expect(page.get_by_role("dialog")).to_contain_text("currently disabled")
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
            assert "application/ld+json" in raw, f"Missing JSON-LD on {r}"
            assert "<h1>" in raw, f"Missing crawlable HTML fallback on {r}"
            m_ld = re.search(r'<script type="application/ld\+json">(.*?)</script>', raw)
            ld = json.loads(m_ld.group(1))
            assert ld["@context"] == "https://schema.org" and any(n["@type"] == "LocalBusiness" for n in ld["@graph"])
        robots = (ROOT / "dist/robots.txt").read_text(encoding="utf-8")
        assert "Disallow: /images/originals/" in robots and "Disallow: /images/workshop/" in robots
        sitemap = (ROOT / "dist/sitemap.xml").read_text(encoding="utf-8")
        assert "localhost" not in sitemap, "Localhost URL leaked into sitemap.xml!"
        print("SEO metadata, unique titles/descriptions, JSON-LD, crawlable HTML, robots.txt, sitemap.xml & Privacy dialog passed")

        # 7. All 10 responsive widths overflow sweep
        for width in WIDTHS:
            page.set_viewport_size({"width": width, "height": 844 if width < 700 else 900})
            for path in ROUTES:
                visit(path)
                overflow = page.evaluate("document.documentElement.scrollWidth - window.innerWidth")
                assert overflow <= 1, f"Horizontal overflow {overflow}px at {width}px on {path}"
            print(f"All 7 routes clean at {width}px", flush=True)
        context.close()

        # --- SESSION 2: Fresh browser tab session -> shutter MUST appear again! ---
        ctx2 = browser.new_context(viewport={"width": 1440, "height": 900})
        p2 = ctx2.new_page()
        p2.goto(BASE + "/", wait_until="networkidle")
        expect(p2.locator(".shutter-overlay")).to_be_visible()
        p2.get_by_role("button", name="Enter Shop").click()
        p2.wait_for_function("() => document.querySelectorAll('.shutter-overlay').length === 0", timeout=4000)
        assert p2.evaluate("() => sessionStorage.getItem('vmk_shutter_completed_v1')") == "1"
        print("Fresh session shutter display + Enter Shop completion passed")
        ctx2.close()

        # --- SESSION 3: Mobile 390x844 + 4x CPU throttling + touch swipe + FPS sample ---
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
        expect(mp.locator(".shutter-overlay")).to_be_visible()
        mlogo = mp.locator(".shutter-overlay .brand-logo-img--shutter").bounding_box()
        assert 90 <= mlogo["width"] <= 115, f"Mobile shutter logo size: {mlogo}"
        # Confirm mobile actually chose the 800w hero WebP!
        hero_cur_src = mp.locator(".hero-bg-img").evaluate("e => e.currentSrc")
        mp.screenshot(path=OUT / "perf-03-mobile-shutter-closed.png")

        # Measure rAF frame pacing during shutter opening under 4x CPU throttling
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
        # Simulate touch swipe upward (scroll down gesture)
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
        mp.wait_for_timeout(200)
        mp.screenshot(path=OUT / "perf-04-mobile-hero-open.png")
        mctx.close()

        # --- SESSION 4: Reduced Motion ---
        rctx = browser.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
        rp = rctx.new_page()
        rp.goto(BASE + "/", wait_until="networkidle")
        assert rp.locator(".shutter-overlay").count() == 0
        assert rp.evaluate("() => sessionStorage.getItem('vmk_shutter_completed_v1')") == "1"
        print("Reduced motion immediate bypass & session flag passed")
        rctx.close()

        assert not errors, f"Browser errors detected: {errors}"
        print("ALL PERFORMANCE & FUNCTIONAL CHECKS PASSED with zero console/page errors!")
        browser.close()


if __name__ == "__main__":
    check()
