# Google Search Console Setup Guide — VMK SS STEEL

Official reference: https://search.google.com/search-console/about

## 1. Create a Domain Property

1. Sign in to Google Search Console using the business Google account.
2. Click **Add property**.
3. Choose **Domain** (covers `https://`, `http://`, apex and `www` variants together).
4. Enter your actual purchased domain (without `https://` or trailing `/`).

## 2. Verify Ownership via DNS TXT Record

1. Google displays a TXT verification record (`google-site-verification=...`).
2. Open your domain registrar / DNS provider panel.
3. **Do NOT remove or edit existing MX, A, CNAME or unrelated TXT records** (especially email records).
4. Add a new **TXT** record:
   - **Host / Name:** `@` (or blank, depending on provider)
   - **Value:** exact `google-site-verification=...` string copied from Google Search Console
   - **TTL:** Auto / 3600
5. Return to Search Console and click **Verify** (DNS propagation may take a few minutes to 24 hours).

*Alternative HTML tag method (if DNS access is delayed):* set `VITE_GOOGLE_SITE_VERIFICATION=<token>` in Vercel Environment Variables and redeploy. `vite.config.js` automatically injects `<meta name="google-site-verification" content="...">` into every page.

## 3. Submit `sitemap.xml`

1. Confirm `PUBLIC_SITE_URL` is configured in Vercel and the production site has been rebuilt.
2. Open `https://<your-domain>/sitemap.xml` and confirm it lists the 7 canonical URLs (not empty and not `localhost`).
3. In Search Console, go to **Indexing → Sitemaps**.
4. Enter `sitemap.xml` and click **Submit**.

## 4. Inspect Key URLs

Use **URL Inspection** to check and optionally request indexing for:
- `/`
- `/catalogue`
- `/products`
- `/work`
- `/about`
- `/contact`
- `/quotation`

## 5. Ongoing Monitoring

- **Indexing → Pages:** watch for `404`, duplicate canonical, or crawl errors.
- **Experience → Core Web Vitals:** monitor mobile & desktop LCP, INP, and CLS once field data accumulates.
- **Performance → Search results:** review queries, impressions, clicks, and CTR for Ulundurpet fabrication searches.
