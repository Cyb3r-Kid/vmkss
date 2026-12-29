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

## Visual inspection notes & refinements made during review

1. Changed `.shutter-overlay` background from opaque `#14171a` to `transparent` so the live hero section progressively reveals underneath the rising shutter slats during scroll.
2. Upgraded shutter branding contrast with high-legibility warm-white typography and a wide seamless radial backing vignette (`min(920px, 100%)` fading cleanly to zero alpha).
3. Matched featured row photo heights proportionally in the dark Accessories showcase grid (`aspect-ratio: 2.72 / 1` above `1120px`).
4. Swapped the Balcony Railings service preview card to `inset-balcony-guardrail` to remove a corner phone watermark fragment.
5. Updated mobile division tab labels (`01 Fabrication Works`, `02 Products & Accessories`) with wrapping so both tabs remain fully readable on `320px–390px` screens.

## Re-run tests

```bash
npm run build
npm run preview -- --port 4173
python tests/check_site.py
```
