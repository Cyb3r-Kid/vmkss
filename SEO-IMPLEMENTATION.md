# Technical & Local SEO Implementation — VMK SS STEEL

Implemented directly in the React + Vite application (`vite.config.js`) so every route produces unique, crawlable static HTML metadata and fallback content in `dist/`.

## 1. Unique Route Metadata

| Route | Title | Search Intent Focus |
| --- | --- | --- |
| `/` | `VMK SS STEEL — Stainless Steel Fabrication & Sales in Ulundurpet` | Brand + primary local fabrication & sales |
| `/about` | `About VMK SS STEEL — Sales & Welding Works in Ulundurpet` | Workshop credibility + gas welding works |
| `/catalogue` | `Stainless Steel Gates, Doors, Railings & Fabrication Works \| VMK SS STEEL` | Division A fabrication categories |
| `/products` | `Stainless Steel Products & Hardware Accessories \| VMK SS STEEL` | Division B hardware & accessories |
| `/work` | `Stainless Steel Fabrication Projects & Completed Works \| VMK SS STEEL` | Project portfolio & proof of work |
| `/contact` | `Contact VMK SS STEEL — Ulundurpet, Tamil Nadu` | Local contact & phone discovery |
| `/quotation` | `Request a Quotation — VMK SS STEEL Ulundurpet` | Conversion / enquiry intent |

Every route includes:
- Unique `<title>` and `<meta name="description">`.
- `<meta name="robots" content="index, follow">`.
- Open Graph (`og:type`, `og:locale`, `og:site_name`, `og:title`, `og:description`, plus `og:url` and `og:image` when `PUBLIC_SITE_URL` / `VITE_SITE_URL` is configured).
- Twitter Card metadata (`summary_large_image`).
- Optional `<meta name="google-site-verification">` emitted only when `VITE_GOOGLE_SITE_VERIFICATION` is configured.
- Crawlable semantic HTML fallback inside `<div id="root">` (`<h1>`, summary copy, navigation links) replaced smoothly by React on load.

## 2. Canonical URLs, `sitemap.xml` & `robots.txt`

- Driven by **`PUBLIC_SITE_URL`** (or `VITE_SITE_URL`) at build time — no domain is guessed or hardcoded.
- When `PUBLIC_SITE_URL` is set (e.g. `https://yourdomain.com`):
  - `<link rel="canonical">` is added to all 7 routes.
  - `dist/sitemap.xml` is populated with all 7 canonical production URLs.
  - `dist/robots.txt` appends `Sitemap: <origin>/sitemap.xml`.
- When unset, `sitemap.xml` stays intentionally empty with an explanatory XML comment so placeholder `localhost` URLs are never indexed.
- `robots.txt` allows crawling of public pages and disallows archived reference directories (`/images/originals/`, `/images/workshop/`, `/images/accessories/`).

## 3. Structured Data (Schema.org JSON-LD `@graph`)

- **`LocalBusiness`**: uses only confirmed facts — name (`VMK SS STEEL — Sales & Welding Works`), telephone (`+91 96552 40422`), `PostalAddress` (`Ulundurpet`, `Tamil Nadu`, `606107`, `IN`), and `hasOfferCatalog` listing both divisions.
  - `url`, `logo`, and `image` are emitted when `PUBLIC_SITE_URL` / `VITE_SITE_URL` is set.
  - `sameAs` is emitted only if verified social URLs are added to `src/data/business.json`.
  - No fabricated street addresses, coordinates, opening hours, ratings, or reviews.
- **`BreadcrumbList`**: emitted on sub-routes when canonical origin is configured.
- **Validation after domain launch:** Test live URLs with Google's Rich Results Test (`https://search.google.com/test/rich-results`) and Schema Markup Validator (`https://validator.schema.org/`).

## 4. Natural Keyword Alignment

Target terms incorporated naturally in headings, descriptions, and metadata without keyword stuffing:
- Stainless steel fabrication in Ulundurpet / SS fabrication works Ulundurpet
- Stainless steel gates, doors, balcony railings, staircase railings, handrails, window grills
- SS welding works (gas welding accurately described without rust-proof guarantees)
- Stainless steel products & hardware accessories

## 5. Google Business Profile Recommendations (Owner Action)

1. Confirm the primary category (e.g. Metal Fabricator / Stainless Steel Supplier) and secondary category matching both divisions.
2. Ensure Business Name, Phone (`+91 96552 40422`), and Ulundurpet address match the website footer and `/contact` exactly.
3. Upload genuine completed-work photographs (gates, doors, railings, grills) — avoid watermarked images.
4. Add services matching Division A and products matching Division B.
5. Add verified business hours and the final canonical website URL once live.
6. Invite real customers to leave honest reviews; never create duplicate profiles or fake reviews.
