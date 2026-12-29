# Production Launch Checklist — VMK SS STEEL

Track every remaining owner action honestly. Items marked **OWNER ACTION** require account access outside this repository.

## Codebase & Build (Ready)

- [x] Official VMK circular logo integrated across shutter (`136px` desktop / `102px` mobile), navbar lockup, menu drawer, footer, favicon, and apple-touch-icon
- [x] One-time session-persisted brushed-steel shutter (`vmk_shutter_completed_v1`), no reverse, `prefers-reduced-motion` bypass
- [x] Lightweight GPU animations (`GSAP` core only, zero `ScrollTrigger`, zero `framer-motion`)
- [x] Responsive optimised WebP imagery (`20.7 KB` logo, `45.2 KB` mobile hero, `121.2 KB` desktop hero, 68 clean watermark-free completed works, 12 cohesive studio visuals)
- [x] Locally bundled `Sora` & `DM Sans` fonts (6 Latin woff2 files)
- [x] Two clearly separated divisions (`Own Fabrication Works` & `SS Products & Accessories`)
- [x] Simplified quotation form with Formspree service + honest unconfigured/error WhatsApp fallback
- [x] Privacy-safe GA4 utility (`VITE_GA_MEASUREMENT_ID`, `send_page_view: false`, zero PII) + footer Privacy & Analytics dialog
- [x] Per-route unique SEO metadata, JSON-LD `@graph`, crawlable HTML fallback, configurable `sitemap.xml` & `robots.txt`
- [x] `vercel.json` with security headers (CSP compatible with Formspree & GA4) and asset caching
- [x] `.gitignore` hardened (`.env`, `.env.local`, `.env.production`, `.vercel/`, `dist/`, `node_modules/`)
- [x] `npm audit --omit=dev` → `0 vulnerabilities`

## Owner Actions Required Before Public Launch

- [ ] **GitHub push** (if `git push` prompts for login): push `main` to `https://github.com/Cyb3r-Kid/vmkss.git`
- [ ] **Vercel project & deploy**: connect `Cyb3r-Kid/vmkss` on Vercel (see [VERCEL-DEPLOYMENT-GUIDE.md](./VERCEL-DEPLOYMENT-GUIDE.md))
- [ ] **Custom domain & DNS**: attach purchased domain, add exact Vercel DNS records (preserve MX/email TXT!), verify HTTPS & redirect (see [DOMAIN-CONFIGURATION-GUIDE.md](./DOMAIN-CONFIGURATION-GUIDE.md))
- [ ] **Set `PUBLIC_SITE_URL`** in Vercel & redeploy to populate canonical tags, `sitemap.xml`, `robots.txt`, and JSON-LD URLs
- [ ] **Set `VITE_FORMSPREE_ENDPOINT`** in Vercel & run one live test enquiry to confirm email delivery
- [ ] **Set `VITE_GA_MEASUREMENT_ID`** in Vercel, disable Enhanced Measurement history `page_view`, and verify Realtime events (see [GOOGLE-ANALYTICS-GUIDE.md](./GOOGLE-ANALYTICS-GUIDE.md))
- [ ] **Google Search Console**: verify domain ownership via DNS TXT and submit `sitemap.xml` (see [GOOGLE-SEARCH-CONSOLE-GUIDE.md](./GOOGLE-SEARCH-CONSOLE-GUIDE.md))
- [ ] **Business verification**: confirm items in [BUSINESS-VERIFICATION.md](./BUSINESS-VERIFICATION.md) (exact street address, Maps URL, hours, SKU prices/grades, authorship of camera-stamped photos, optional replacement of illustrative studio visuals)
- [ ] **Live Lighthouse / PageSpeed Insights**: run mobile & desktop audits on the deployed custom domain URL and verify LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1
