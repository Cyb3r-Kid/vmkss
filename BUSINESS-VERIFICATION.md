# Business Verification Checklist — VMK SS STEEL

Items below should be confirmed by the business owner before publishing the website to a production domain.

## Confirmed from provided brief / business card

- Business name: **VMK SS STEEL**
- Descriptor: **Sales & Welding Works**
- Primary phone / WhatsApp: **+91 96552 40422**
- Alternate phone: **+91 95667 64742**
- Town / Region / Postal code: **Ulundurpet, Tamil Nadu – 606107**
- Fabrication process: **Gas welding** used in workshop fabrication (no claim that gas welding alone makes steel permanently rust-proof).
- Brand accent colours from visiting card: Orange (`#E96B35`) and Green (`#23784D`), balanced with primary charcoal/silver/warm-white theme.

## Pending owner confirmation

| Item | Current website behaviour | Action needed |
| --- | --- | --- |
| Exact street address & landmark | Shows `Ulundurpet, Tamil Nadu – 606107` and opens a Google Maps search query | Provide exact door number, street name, and Google Maps share link (`mapsUrl` in `src/data/business.json`) |
| Business email address | Omitted (not shown) | Confirm active email address if required |
| Opening hours | Omitted (notes hours are confirmed via phone/WhatsApp) | Provide daily shop & workshop timings |
| Social media links | Omitted | Provide Instagram / Facebook / YouTube URLs if active |
| Individual accessory SKUs, prices, dimensions & SS grades | Shown as `"Request price"` with no invented specs | Supply confirmed product list, grades (e.g. 202/304), sizes, finishes and unit prices for `src/data/products.ts` |
| Completed project authorship | 5 third-party watermarked photos removed from live gallery; remaining 68 photos retained in `src/data/projects.json` | Confirm all remaining photos in `PROJECT-IMAGE-MANIFEST.md` (especially photos carrying phone watermarks such as `Galaxy S24 Ultra` or `vivo V60e`) are VMK's own work |
| Replacement photos for shop accessories & staircase railings | Uses bespoke illustrative studio visuals stored locally in `public/images/studio/` | Optionally replace with official VMK studio photos or confirmed supplier catalogue photos |
| Delivery / installation coverage area | Phrased conditionally as `"where delivery or installation is confirmed"` | Confirm service radius / districts covered around Ulundurpet |
| Official custom fabrication lead times & warranty terms | Not stated | Provide verified lead time / warranty text if you wish to display it |
