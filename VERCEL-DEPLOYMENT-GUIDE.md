# Vercel Production Deployment Guide — VMK SS STEEL

Official reference: https://vercel.com/docs

## Included Configuration

[vercel.json](./vercel.json) is pre-configured with:
- Framework: **Vite**
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`
- Clean URLs enabled (`trailingSlash: false`) matching the prerendered `dist/<route>/index.html` directories
- Cache-Control headers for hashed `/assets/*` (1 year immutable) and `/images/*` (7 days + SWR)
- Security headers (`Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`, and a CSP allowing `'self'`, `formspree.io`, `googletagmanager.com`, and `google-analytics.com`)

## Deployment Steps (GitHub → Vercel)

1. Ensure latest verified code is pushed to `https://github.com/Cyb3r-Kid/vmkss.git` (branch `main`).
2. Sign in to [vercel.com](https://vercel.com/) with your GitHub account.
3. Check if a Vercel project for `vmkss` already exists before creating a new one (avoid duplicate projects).
4. If importing fresh: click **Add New → Project**, select `Cyb3r-Kid/vmkss`, confirm Vite defaults match `vercel.json`.
5. Under **Project Settings → Environment Variables**, configure for **Production** (and Preview if desired):

   | Variable | Example | Required |
   | --- | --- | --- |
   | `PUBLIC_SITE_URL` | `https://yourdomain.com` | Yes (for canonical URLs, `sitemap.xml`, `robots.txt`, JSON-LD) |
   | `VITE_SITE_URL` | `https://yourdomain.com` | Optional alias matching `PUBLIC_SITE_URL` |
   | `VITE_FORMSPREE_ENDPOINT` | `https://formspree.io/f/yourFormId` | Yes (for email quotation delivery) |
   | `VITE_GA_MEASUREMENT_ID` | `G-XXXXXXXXXX` | Optional (for GA4 analytics) |
   | `VITE_GOOGLE_SITE_VERIFICATION` | *(token from Search Console)* | Optional (prefer DNS TXT verification) |

6. Deploy a **Preview** build first and verify all 7 routes, Formspree test submission, WhatsApp links, and GA4 Realtime events.
7. Promote / deploy to **Production** (`main` branch).

## Security Rules

- Never commit `.env`, `.env.local`, `.env.production`, or private API tokens to GitHub.
- Confirm `.vercel/` remains ignored in `.gitignore`.
- If using the Vercel CLI locally, authenticate via `npx vercel login` — never store tokens inside project files.
