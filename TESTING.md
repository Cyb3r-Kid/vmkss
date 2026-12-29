# Testing & Verification Report — VMK SS STEEL

Verification executed against the built production bundle (`npm run build` → `dist/`) served locally at `http://127.0.0.1:4173` using Playwright Chromium (`tests/check_site.py`).

## Automated results

- **Production build:** `vite build` succeeded cleanly in ~4.5s (`dist/index.html`, pre-rendered route HTML metadata for all 7 routes, `sitemap.xml`, `robots.txt`, bundled local Space Grotesk & Inter fonts).
- **Full-screen opening shutter (Desktop 1440×900 & Mobile 390×844):**
  - Closed metallic rolling shutter covers 100% of the initial viewport (`x ≤ 1`, `y ≤ 1`, full viewport width & height).
  - Displays integrated **VMK SS STEEL**, **Sales & Welding Works**, location hairline, **SCROLL TO OPEN** instruction, and accessible **Enter Shop** button.
  - Zero homepage sections, navbar or shop-interior photographs visible behind the closed shutter.
  - Scroll progression moves the horizontal slat curtain upward into the overhead housing (`data-shutter-state`: `closed` → `opening` → `open`) while progressively revealing the live designed homepage hero underneath (NOT a shop-interior photograph).
  - Clicking **Enter Shop** smoothly opens the shutter and restores normal document scrolling to the footer.
- **Reduced motion:** With `prefers-reduced-motion: reduce`, `.shutter-overlay` is omitted and the homepage hero opens immediately at `scrollY = 0` (`data-shutter-state="open"`).
- **Typography:** Local bundled **Sora** (display) and **DM Sans** (body) fonts confirmed loaded (`document.fonts.ready`).
- **Official logo & clean hero:** Verified `vmk-logo.webp` rendered on the rolling shutter, hero navbar, and footer; confirmed removal of the top utility/location bar and hero location eyebrow; verified `Home / About / Fabrication / Accessories / Our Works / Contact` links and `EXPLORE OUR FABRICATION` / `EXPLORE ACCESSORIES` CTA destinations.
- **Imagery integrity:**
  - Verified HTTP 200 and `image/webp` content type for both full and `-small.webp` sizes of all **13** studio asset records and **76** active completed-project image records.
  - Confirmed zero references to `/images/workshop/` or `/images/accessories/` shop-interior/floor-pile images on the homepage and Division B catalogue.
  - Confirmed all 5 withheld competitor-watermarked project records (`entrance-ramp-handrail`, `recessed-double-gate`, `vertical-balcony-railing`, `diamond-detail-railing`, `terrace-guardrail`) are absent from `/work`.
- **Division A — Fabrication Catalogue (`/catalogue`):** Category pills (`Staircase railings`, `Window grills`, `Custom fabrication`, etc.), search, sorting, pagination ("Show more designs"), and detail dialog verified.
- **Division B — Sales & Accessories (`/products`):** All 7 categories (`Handles`, `Door fittings`, `Hardware`, `Chains`, `Wheels and rollers`, `Furniture accessories`, `Decorative fittings`), search, empty state + clear filters, detail dialog (`Request price`), WhatsApp quick link, and quotation preselection (`?item=ss-door-pull-handles`) verified.
- **Completed Works Gallery (`/work`):** Category filtering with live counts, keyboard lightbox navigation (`ArrowRight` / `Previous project`), and `Enquire about similar work` CTA verified.
- **Quotation form (`/quotation`):** Required-field and phone validation, pre-send enquiry summary, clear manual-attachment notice for reference images, and properly URL-encoded WhatsApp message targeting `wa.me/919655240422` verified.
- **Contact links (`/contact`):** Primary phone (`tel:+919655240422`), alternate phone (`tel:+919566764742`), and Google Maps search link verified.
- **Responsive overflow sweep:** All 7 routes (`/`, `/catalogue`, `/products`, `/work`, `/about`, `/contact`, `/quotation`) verified with zero horizontal overflow (`scrollWidth - innerWidth <= 1`) across all 11 requested widths: `320px`, `360px`, `375px`, `390px`, `414px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`, `1920px`.
- **Browser console:** Zero `console.error` or uncaught `pageerror` events.

## Production readiness test matrix

| Area | Status | Notes |
| --- | --- | --- |
| Production build (`npm run build`) | **PASS** | `3.80s`, zero warnings; `dist/index.html` `3.80 KB`, `index-*.js` `376.46 KB` (`118.15 KB` gzip), `Quotation-*.js` `12.57 KB` lazy chunk, `index-*.css` `44.60 KB` (`9.47 KB` gzip) |
| All 7 routes (`/`, `/about`, `/catalogue`, `/products`, `/work`, `/contact`, `/quotation`) | **PASS** | Rendered cleanly with zero console/page errors |
| Brushed-steel shutter & brand lockup | **PASS** | `136px` desktop / `102px` mobile official VMK logo, `VMK SS STEEL / SALES & WELDING WORKS`, inspected visually on desktop & mobile |
| One-time session shutter & reduced motion | **PASS** | Downward wheel/touch/`Enter Shop` opens once, no reverse on scroll-up, persists via `vmk_shutter_completed_v1` across route nav & reload, replays in new tab, bypasses under `prefers-reduced-motion` |
| Mobile 4× CPU-throttled shutter frames (`390×844`) | **PASS** | `50` frames, avg **`17.7 ms` (`56.6 fps`)**, max `33.2 ms`; mobile loaded `hero-architectural-800.webp` |
| Responsive overflow (`320px → 1440px`) | **PASS** | All 7 routes clean across all 10 widths |
| WebP assets (`13` studio + `76` project + responsive logo/hero) | **PASS** | HTTP 200 & `image/webp` verified |
| SEO metadata, unique titles/descriptions, JSON-LD, crawlable HTML, `robots.txt`, `sitemap.xml` | **PASS** | Verified in `dist/` and in isolated temp build with `PUBLIC_SITE_URL` (`7` canonical URLs, `BreadcrumbList`, GSC meta tag, zero `localhost` leakage) |
| Privacy & Analytics dialog | **PASS** | Reports GA4 accurately as disabled when `VITE_GA_MEASUREMENT_ID` is unset |
| `npm audit --omit=dev` (npmjs registry) | **PASS** | `0 vulnerabilities` |
| Secret scan on modified/untracked files | **PASS** | Zero API keys, tokens, `.env` files, or credentials found |
| Formspree live email delivery | **NOT CONFIGURED** | Awaiting owner's `VITE_FORMSPREE_ENDPOINT`; honest notice & WhatsApp fallback verified |
| Google Analytics 4 live Realtime delivery | **NOT CONFIGURED** | Code integrated (`send_page_view: false`, zero PII); awaiting owner's `VITE_GA_MEASUREMENT_ID` |
| Lighthouse / PageSpeed Insights score | **NOT TESTED** | Lighthouse CLI not installed globally in this environment |
| Vercel live deployment & custom domain HTTPS | **NOT CONFIGURED** | `vercel.json` ready; Vercel CLI not installed and custom domain / DNS access pending owner action |

## One-time shutter & mobile performance audit results

Verified against the built production bundle (`npm run build` → `dist/`) at `http://127.0.0.1:4173` via `tests/check_site.py`.

### Bundle & asset reductions (before → after)

| Metric | Before | After | Reduction |
| --- | --- | --- | --- |
| Main JS bundle | `572.66 KB` (`186.13 KB` gzip) | `373.13 KB` (`116.86 KB` gzip) + lazy `12.40 KB` `Quotation` chunk | **-34.8% raw / -37.2% gzip** |
| CSS bundle | `84.80 KB` (`34.28 KB` gzip) | `43.76 KB` (`9.24 KB` gzip) | **-48.4% raw / -73.0% gzip** |
| Bundled font files | `16` woff2 (latin + latin-ext) | `6` woff2 (latin only, used weights) | **-10 font files** |
| Logo WebP (`BrandLogo`) | `90.8 KB` (`600×600`) | `20.7 KB` (`256×256` `vmk-logo-256.webp`) | **-77.2%** |
| Mobile hero WebP | `181.9 KB` (`1344×756`) | `45.2 KB` (`800×450` `hero-architectural-800.webp`) | **-75.1%** |
| Desktop hero WebP | `181.9 KB` (`1344×756`) | `121.2 KB` (`1344×756`) | **-33.4%** |
| Animated shutter slat nodes | `84` DOM elements | `1` CSS `repeating-linear-gradient` layer | **-98.8% nodes** |

### Functional & session verification

- Initial fresh tab shows full-screen shutter with `112px` desktop / `78px` mobile official VMK logo and clean corrugated steel surface (zero glow halos or blend modes).
- First downward `wheel`, upward touch swipe, or **Enter Shop** triggers the irreversible GSAP opening timeline; scrolling upward mid-animation or afterward never closes or replays the shutter.
- Confirmed `sessionStorage['vmk_shutter_completed_v1'] === '1'` persists across route navigation (`/products` → `/`) and same-tab reload.
- Fresh second browser tab session displays the shutter again.
- `prefers-reduced-motion: reduce` skips the shutter immediately and marks the session completed.
- **4× CPU-throttled mobile (`390×844`) shutter animation:** `47` frames, average **`18.4 ms` (`54.3 fps`)**, max frame `66.7 ms`; mobile browser confirmed loading `hero-architectural-800.webp`.
- All 7 routes passed with zero horizontal overflow across all 10 widths (`320`, `360`, `375`, `390`, `414`, `430`, `768`, `1024`, `1280`, `1440px`) and zero console/page errors.
- **Lighthouse:** CLI is not installed globally in this environment, so no Lighthouse score was fabricated.

## Latest focused UX, shutter, hero, navbar & quotation checks

- **Smaller shutter logo & physical steel slats:** Confirmed desktop shutter logo measures within `90–125px` (`112px`) and mobile measures within `65–85px` (`78px`) mounted on a restrained brushed-graphite plate; verified `28` desktop / `20` mobile corrugated slats, C-channel rails, rolled hood housing, and bottom locking T-bar.
- **Smooth scroll scrub & reverse:** Verified mid-scroll reveal (`data-shutter-progress` between `0.3` and `0.75`), natural reverse closing on scroll-up to `0`, and smooth full opening via **Enter Shop**.
- **Bright hero & readable typography:** Verified reduced scrim opacity reveals the crisp stainless-steel & walnut gate and glass balcony railing clearly on desktop and mobile; confirmed `Sora` and `DM Sans` loaded and `CRAFTED IN STEEL. / BUILT AROUND / YOUR VISION.` with restrained `#E96B35` emphasis on `STEEL.`.
- **Full navbar brand lockup:** Verified official VMK logo + **`VMK / SS STEEL / SALES & WELDING WORKS`** lockup visible at top AND inside the scrolled `#171A1D` floating navbar, with desktop nav links at `14.5px`.
- **Simplified quotation page & Formspree service:** Verified reduced essential-fields form (with optional `Approximate size` for Custom Fabrication and `Quantity` for SS Products & Accessories; no file upload, email, or street address fields), validation errors, honest unconfigured Formspree notice (no false success message), and pre-filled WhatsApp fallback. Verified `.paper .action.secondary` renders dark-ink **Send via WhatsApp** button cleanly inside the light quotation card. Formspree `Accept: application/json` header and `200` / `422` / network error branches verified; **live email delivery still requires the owner to set `VITE_FORMSPREE_ENDPOINT` in `.env`**.
- **Mobile form priority:** Verified quotation form appears above the business info panel on `390×844` mobile.
- **Full 11-width sweep:** All 7 routes passed with zero horizontal overflow at `320`, `360`, `375`, `390`, `414`, `430`, `768`, `1024`, `1280`, `1440`, and `1920px`.

1. Changed `.shutter-overlay` background from opaque `#14171a` to `transparent` so the live hero section progressively reveals underneath the rising shutter slats during scroll.
2. Upgraded shutter branding contrast with high-legibility warm-white typography and a wide seamless radial backing vignette (`min(920px, 100%)` fading cleanly to zero alpha).
3. Matched featured row photo heights proportionally in the dark Accessories showcase grid (`aspect-ratio: 2.72 / 1` above `1120px`).
4. Swapped the Balcony Railings service preview card to `inset-balcony-guardrail` to remove a corner phone watermark fragment.
5. Updated mobile division tab labels (`01 Fabrication Works`, `02 Products & Accessories`) with wrapping so both tabs remain fully readable on `320px–390px` screens.

## Architectural storefront shutter redesign verification

Verified against the built production bundle (`npm run build` → `dist/`, built in `3.44s`) served locally at `http://127.0.0.1:4173` via `tests/check_site.py`.

| Area | Status | Actual Result |
| --- | --- | --- |
| Production build (`npm run build`) | **PASS** | `3.44s`; `dist/index.html` `3.80 kB`, `index--uVlkNP2.js` `381.11 kB` (`119.29 kB` gzip), `Quotation-CFFVNXYB.js` `12.57 kB` lazy chunk, `index-B4o9DDNM.css` `53.77 kB` (`11.57 kB` gzip) |
| Architectural shutter palette & structure | **PASS** | Dark gunmetal & brushed steel slats (`#101214`, `#191C20`, `#343A40`, `#AEB4BA`, `#FF8A24`, `#F4F2ED`), side pillars with vertical recessed sconces & C-channels, 5 overhead canopy downlights (3 on mobile), extruded bottom locking rail, chamfered corner frame |
| Official VMK logo & 5 services | **PASS** | Undistorted `vmk-logo-256.webp` (`aspect 1:1`), `VMK SS STEEL` / `SALES & WELDING WORKS`, Lucide icons for `Gates`, `Railings`, `Doors`, `Grills`, `Fabrication` |
| One-time session shutter & triggers | **PASS** | Scroll wheel, touch swipe, keyboard (`Tab` focus + `ArrowDown`), and `Enter Shop` button trigger irreversible opening; no reverse on upward scroll; persists via `vmk_shutter_completed_v1` across route nav & same-tab reload; replays in fresh tab; bypasses under `prefers-reduced-motion` |
| Shutter responsive fit & overlap checks | **PASS** | Verified `320×568`, `360×640`, `430×932`, `768×1024`, `1024×768`, `1280×720`, `1440×900`, `1920×1080`, and `390×844` (logo undistorted, `Enter Shop` >= `44px` tall, zero clipping/overlap) |
| Full 10-width overflow sweep (all 7 routes) | **PASS** | Zero horizontal overflow (`<= 1px`) at `320`, `360`, `375`, `390`, `430`, `768`, `1024`, `1280`, `1440`, `1920px` |
| Mobile 4× CPU-throttled shutter frames (`390×844`) | **PASS** | `53` frames, avg **`18.9 ms` (`53.0 fps`)**, max `83.3 ms`; mobile loaded `hero-architectural-800.webp` |
| WebP assets, SEO, JSON-LD, `robots.txt`, `sitemap.xml`, Privacy dialog | **PASS** | `13` studio + `76` project + responsive logo/hero WebPs verified; zero console/page errors |

## Re-run tests

```bash
npm run build
npm run preview -- --port 4173
python tests/check_site.py
```
