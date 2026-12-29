# Google Analytics 4 (GA4) Setup Guide — VMK SS STEEL

Official reference: https://support.google.com/analytics/answer/9539598

## Implementation Status

- Code integration is complete in [src/services/analytics.js](./src/services/analytics.js) and wired into [src/main.jsx](./src/main.jsx), [RollingShutter.jsx](./src/components/RollingShutter.jsx), [Collection.jsx](./src/components/Collection.jsx), and [Quotation.jsx](./src/components/Quotation.jsx).
- **Currently inactive** until `VITE_GA_MEASUREMENT_ID` is provided. Zero tracking requests are sent when empty or invalid.

## Tracked Events (Zero PII)

| Event | Trigger | Safe Parameters |
| --- | --- | --- |
| `page_view` | Once per route load (`send_page_view: false` prevents duplicates) | `page_path`, `page_title`, `page_location` |
| `shutter_open` | First opening of the one-time shutter | `trigger` (`scroll`, `button`, `keyboard`) |
| `fabrication_catalogue_view` | Opening `/catalogue` | — |
| `accessories_catalogue_view` | Opening `/products` | — |
| `product_view` | Opening a product/project detail dialog | `division`, `category`, `item_id` |
| `category_select` | Selecting a category filter pill | `division`, `category` |
| `whatsapp_click` | Clicking any `wa.me` link *(enquiry handoff — NOT a confirmed sale)* | `source` |
| `phone_click` | Clicking a `tel:` link | `line` (`primary`, `alternate`) |
| `quotation_start` | First interaction with the quotation form | `enquiry_type` |
| `quotation_submit_success` | Only after a verified HTTP 2xx Formspree response | `enquiry_type` |

Names, phone numbers, email addresses, street addresses, and form descriptions are explicitly blocked from ever being sent to GA4.

## Owner Setup Steps

1. Sign in to [analytics.google.com](https://analytics.google.com/) and create a GA4 property for **VMK SS STEEL**.
2. Create a **Web** data stream using your final canonical HTTPS domain.
3. In **Enhanced measurement → Page views → Show advanced settings**, turn **OFF** *"Page changes based on browser history events"* so manual SPA `page_view` calls are never double-counted.
4. Copy the **Measurement ID** (`G-XXXXXXXXXX`).
5. Add it to Vercel Environment Variables (and local `.env` if testing):
   ```env
   VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
   ```
6. Redeploy the site.

## Post-Deployment Verification

1. Open the live site in a fresh browser tab.
2. Confirm in DevTools Network tab that `googletagmanager.com/gtag/js?id=G-...` loads without CSP blocks.
3. Check **GA4 → Reports → Realtime** for `page_view` (exactly 1 per load).
4. Click `Enter Shop`, browse `/catalogue`, click a category pill, click a product card, and click WhatsApp / phone links — verify each event arrives with no PII parameters.
5. In **Admin → Events**, optionally mark `quotation_submit_success` as a **Key Event**.
