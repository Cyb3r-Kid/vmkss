# Asset Sources Manifest — VMK SS STEEL

All images, textures and fonts used by the website are stored **locally** inside `public/` or bundled from npm packages (`@fontsource/space-grotesk`, `@fontsource/inter`). There are **no remote hotlink dependencies**.

## 1. Bespoke illustrative studio & editorial visuals (`public/images/studio/`)

Because the supplied shop-interior / shelf / loose-accessory photos were reference shots only (not suitable as clean catalogue thumbnails, hero backgrounds or shutter reveals), the following 12 visuals were generated bespoke via Nano Banana (`image-generator`) and converted to optimised local WebP derivatives (full + `-small.webp` thumbnail).

> [!NOTE]
> These studio visuals illustrate product categories and craftsmanship style. They do **not** represent exact SKU stock, dimensions, steel grades or pricing. Replace individual visuals with official VMK studio photography or authorised supplier imagery whenever confirmed.

| Asset slug | Local path | Dimensions | File size (full) | Usage | Provenance |
| --- | --- | --- | --- | --- | --- |
| `hero-architectural` | `/images/studio/hero-architectural.webp` | 1344×756 | 181 KB | Homepage Hero & Contact visual | Generated illustrative architectural visual (no watermarks) |
| `division-accessories` | `/images/studio/division-accessories.webp` | 1344×756 | 168 KB | Division B banner on homepage | Generated illustrative studio flat-lay |
| `cat-staircase-railing` | `/images/studio/cat-staircase-railing.webp` | 1152×864 | 65 KB | Staircase railings category & catalogue card | Generated illustrative architectural visual |
| `cat-custom-fabrication` | `/images/studio/cat-custom-fabrication.webp` | 1152×864 | 98 KB | Custom structures & canopy capability card | Generated illustrative architectural visual |
| `acc-door-handles` | `/images/studio/acc-door-handles.webp` | 1152×864 | 84 KB | Division B — Handles | Generated illustrative studio product visual |
| `acc-door-fittings` | `/images/studio/acc-door-fittings.webp` | 1152×864 | 85 KB | Division B — Door fittings | Generated illustrative studio product visual |
| `acc-steel-hardware` | `/images/studio/acc-steel-hardware.webp` | 1152×864 | 122 KB | Division B — Hardware | Generated illustrative studio product visual |
| `acc-link-chains` | `/images/studio/acc-link-chains.webp` | 1152×864 | 110 KB | Division B — Chains | Generated illustrative studio product visual |
| `acc-wheels-rollers` | `/images/studio/acc-wheels-rollers.webp` | 1152×864 | 48 KB | Division B — Wheels and rollers | Generated illustrative studio product visual |
| `acc-furniture-fittings` | `/images/studio/acc-furniture-fittings.webp` | 1152×864 | 53 KB | Division B — Furniture accessories | Generated illustrative studio product visual |
| `acc-decorative-fittings` | `/images/studio/acc-decorative-fittings.webp` | 1152×864 | 119 KB | Division B — Decorative fittings | Generated illustrative studio product visual |
| `process-gas-welding` | `/images/studio/process-gas-welding.webp` | 1152×864 | 93 KB | Fabrication Process section | Generated illustrative welding visual |

## 2. Genuine completed project photography (`public/images/projects/`)

- 68 retained, watermark-free completed-work photographs sourced from the supplied VMK project archive (`public/images/originals/`).
- Full file-by-file mapping, classifications, letterbox crops, and withheld competitor-watermarked files are documented in [PROJECT-IMAGE-MANIFEST.md](./PROJECT-IMAGE-MANIFEST.md).
- `dark-panel-entrance-gate.webp` is also featured in the **About VMK** section to showcase authentic on-site gas-welded main-gate installation.

## 3. Metallic surface texture (`public/images/metal-grain.webp`)

- Existing local brushed-metal surface grain WebP overlay used subtly inside the rolling shutter shading layer.

## 4. Official Brand Identity & Typography

- **Official VMK SS STEEL logo (`public/images/brand/`):**
  - Source archive copy: `public/images/brand/vmk-logo-original.jpg` (untouched supplied emblem).
  - Transparent circular cutout masters: `public/images/brand/vmk-logo.webp` (`600×600`, `90 KB`) and `public/images/brand/vmk-logo.png` (`600×600`, used for `og:image`).
  - Browser & touch icons: `public/favicon.png` (`64×64`) and `public/apple-touch-icon.png` (`180×180`).
  - Rendered across the rolling shutter, navbar, mobile drawer, and footer via a single reusable `BrandLogo` component in `src/components/UI.jsx`.
- **Sora** (weights 400–700 display): bundled locally via `@fontsource/sora`.
- **DM Sans** (weights 400–700 body): bundled locally via `@fontsource/dm-sans`.

## 5. Archived reference-only photos (NOT rendered in live UI)

- Shop-interior photos (`public/images/workshop/`) and floor-pile accessory crops (`public/images/accessories/`) remain archived solely for internal owner reference and are excluded from the shutter, hero, homepage, division cards, and catalogues.
