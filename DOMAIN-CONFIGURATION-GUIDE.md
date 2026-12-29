# Custom Domain Configuration Guide — VMK SS STEEL

Official reference: https://vercel.com/docs/domains/working-with-domains/add-a-domain

> No domain name has been assumed or invented. Replace `<your-domain>` below with the client's actual purchased domain.

## 1. Add Domain in Vercel

1. Open the VMK Vercel project → **Settings → Domains**.
2. Add the apex domain (`<your-domain>`) and `www.<your-domain>`.
3. Choose **one canonical version** (recommended: `https://<your-domain>` or `https://www.<your-domain>` — keep it identical to `PUBLIC_SITE_URL`) and configure Vercel to **308 redirect** the alternate variant to the canonical version.

## 2. Configure DNS at the Registrar

1. Copy the **exact DNS records displayed inside your Vercel project dashboard** (do NOT guess IP addresses or CNAME targets — Vercel displays the exact project-specific values).
   - Typically an **A** record for `@` (apex) pointing to Vercel's recommended IP.
   - Typically a **CNAME** record for `www` pointing to Vercel's recommended target.
2. **CRITICAL DNS safety rules:**
   - **Never delete or alter existing `MX` records** (email delivery depends on them).
   - **Never delete existing unrelated `TXT` records** (SPF, DKIM, DMARC, or verification records).
   - Only update the website routing `A` / `CNAME` records needed for Vercel.

## 3. Verify Propagation & SSL

1. Wait for Vercel **Settings → Domains** to display **Valid Configuration** with active SSL certificate (HTTPS).
2. Verify both `http://` and the non-canonical `www`/apex variant redirect cleanly to the single canonical `https://` URL.

## 4. Update Canonical SEO Output

1. Set `PUBLIC_SITE_URL` (and optionally `VITE_SITE_URL`) in Vercel Environment Variables to the exact canonical origin (`https://<your-domain>`, no trailing slash).
2. Trigger a **Production Redeploy** so `dist/sitemap.xml`, `dist/robots.txt`, `<link rel="canonical">`, Open Graph `og:url` / `og:image`, and JSON-LD `url` / `logo` / `image` all use the live production domain.
3. Submit `https://<your-domain>/sitemap.xml` in Google Search Console (see [GOOGLE-SEARCH-CONSOLE-GUIDE.md](./GOOGLE-SEARCH-CONSOLE-GUIDE.md)).
