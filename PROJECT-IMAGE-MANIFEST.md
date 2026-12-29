# Project image manifest

100 archive photographs and 10 starter JPEGs were visually reviewed. The archive originals are preserved in `public/images/originals/`. The starter originals remain in `public/images/`. Only optimized WebP derivatives appear in the interface.

## Refinement audit updates (December 2026)

- **Shop-interior / loose-accessory reference images removed from live UI:** Starter shop-interior photos (`workshop-front`, `door-handles`, `accessories-floor`, `fabrication-materials`, `steel-accessories`, `steel-display`, `steel-railings`, `workshop-storage`) and their floor crops (`link-chain`, `roller-wheels`, `ornamental-fittings`, `sphere-fittings`, `decorative-posts`) are NO longer used behind the shutter, in the hero, on division cards, in Contact/About hero slots, or as product-catalogue thumbnails. Bespoke local studio visuals in `public/images/studio/` replace them (see [ASSET-SOURCES.md](./ASSET-SOURCES.md)).
- **Third-party watermarked project photos withheld from active `src/data/projects.json`:**
  - `entrance-ramp-handrail` — carries third-party **"PATEL STEEL"** watermark.
  - `recessed-double-gate` — carries third-party **"Discoveries.com Engineering"** watermark.
  - `vertical-balcony-railing` — carries third-party **"@AaamWedling"** YouTube watermark.
  - `diamond-detail-railing` — carries third-party **"OnePlus 13R / Yeku Khan"** watermark.
  - `terrace-guardrail` — carries third-party **"MR STEEL 8880"** watermark.
- **Screenshot letterbox bars / camera border footers cleanly cropped (originals preserved):**
  - `horizontal-window-grill.webp` (720×1280 → 720×954)
  - `vertical-window-grill.webp` (736×1308 → 736×991)
  - `vertical-panel-street-gate.webp` & `-detail.webp` (1500×1285 → 1500×1199)
  - `decorative-double-gate.webp` (631×502 → 631×468)
  - `graphite-panel-driveway-gate.webp` (1080×667 → 1080×603)
- **Category reclassification:** Previous `Grills` items split into `Window grills` (4 items) and `Custom grills` (2 veranda enclosures) to match the updated division categories in `src/data/categories.ts`. Active completed project count: **68** (32 Gates, 14 Doors, 15 Balcony railings, 4 Window grills, 2 Custom grills, 1 Handrail).
- **Note on remaining phone camera stamps:** Some retained on-site photos include `Galaxy S24 Ultra`, `vivo V60e`, or `OPPO Reno3 Pro 4G · © vmk`. Owner should confirm authorship in [BUSINESS-VERIFICATION.md](./BUSINESS-VERIFICATION.md).

## Original archive table

| Source | Assignment | Website image |
| --- | --- | --- |
| WhatsApp Image 2026-12-29 at 2.15.54 PM.jpeg | Gates / Rose-panel entrance gate | /images/projects/rose-panel-entrance-gate.webp |
| WhatsApp Image 2026-12-29 at 2.15.55 PM.jpeg | Gates / Diamond-inlay entrance gate | /images/projects/diamond-inlay-entrance-gate.webp |
| WhatsApp Image 2026-12-29 at 2.15.55 PM (1).jpeg | Gates / Green-panel entry gate | /images/projects/green-panel-entry-gate.webp |
| WhatsApp Image 2026-12-29 at 2.15.56 PM.jpeg | Gates / Three-panel grille gate | /images/projects/three-panel-grille-gate.webp |
| WhatsApp Image 2026-12-29 at 2.15.56 PM (1).jpeg | Gates / Red-inset courtyard gate | /images/projects/red-inset-courtyard-gate.webp |
| WhatsApp Image 2026-12-29 at 2.15.57 PM.jpeg | Reference screenshot | Withheld |
| WhatsApp Image 2026-12-29 at 2.15.57 PM (1).jpeg | Gates / Four-panel floral gate | /images/projects/four-panel-floral-gate.webp |
| WhatsApp Image 2026-12-29 at 2.15.58 PM.jpeg | Doors / Orange-panel grille door | /images/projects/orange-panel-grille-door.webp |
| WhatsApp Image 2026-12-29 at 2.15.58 PM (1).jpeg | Doors / Floral-medallion double door | /images/projects/floral-medallion-double-door.webp |
| WhatsApp Image 2026-12-29 at 2.15.58 PM (2).jpeg | Gates / Rose-panel frontage gate | /images/projects/rose-panel-frontage-gate.webp |
| WhatsApp Image 2026-12-29 at 2.15.59 PM.jpeg | Doors / Twin-medallion entry door | /images/projects/twin-medallion-entry-door.webp |
| WhatsApp Image 2026-12-29 at 2.15.59 PM (1).jpeg | Promotional alternate of veranda enclosure | Withheld |
| WhatsApp Image 2026-12-29 at 2.15.59 PM (2).jpeg | Custom grills / Veranda enclosure | /images/projects/veranda-enclosure.webp |
| WhatsApp Image 2026-12-29 at 2.16.00 PM.jpeg | Design reference, authorship unclear | Withheld |
| WhatsApp Image 2026-12-29 at 2.16.00 PM (1).jpeg | Design reference, authorship unclear | Withheld |
| WhatsApp Image 2026-12-29 at 2.16.01 PM.jpeg | Doors / Rose-panel grille door | /images/projects/rose-panel-grille-door.webp |
| WhatsApp Image 2026-12-29 at 2.16.01 PM (1).jpeg | Doors / Rose-panel grille door | /images/projects/rose-panel-grille-door-detail.webp |
| WhatsApp Image 2026-12-29 at 2.16.01 PM (2).jpeg | Promotional collage | Withheld |
| WhatsApp Image 2026-12-29 at 2.16.02 PM.jpeg | Promotional exterior, work unclear | Withheld |
| WhatsApp Image 2026-12-29 at 2.16.02 PM (1).jpeg | Unclassified — Review Required | Withheld |
| WhatsApp Image 2026-12-29 at 2.16.03 PM.jpeg | Promotional alternate of entry door | Withheld |
| WhatsApp Image 2026-12-29 at 2.16.04 PM.jpeg | Promotional graphic | Withheld |
| WhatsApp Image 2026-12-29 at 2.16.04 PM (1).jpeg | Doors / Vertical wood-tone entry door | /images/projects/vertical-wood-tone-entry-door.webp |
| WhatsApp Image 2026-12-29 at 2.16.05 PM.jpeg | Duplicate of WhatsApp Image 2026-12-29 at 2.16.00 PM.jpeg | Withheld |
| WhatsApp Image 2026-12-29 at 2.16.05 PM (1).jpeg | Doors / Scrollwork double door | /images/projects/scrollwork-double-door.webp |
| WhatsApp Image 2026-12-29 at 2.16.05 PM (2).jpeg | Doors / Two-tone grille door | /images/projects/two-tone-grille-door.webp |
| WhatsApp Image 2026-12-29 at 2.16.05 PM (3).jpeg | Custom grills / Corner veranda enclosure | /images/projects/corner-veranda-enclosure.webp |
| WhatsApp Image 2026-12-29 at 2.16.06 PM.jpeg | Doors / Tiled-porch entry door | /images/projects/tiled-porch-entry-door.webp |
| WhatsApp Image 2026-12-29 at 2.16.06 PM (1).jpeg | Doors / Diamond-pattern double door | /images/projects/diamond-pattern-double-door.webp |
| WhatsApp Image 2026-12-29 at 2.16.06 PM (2).jpeg | Gates / Golden-panel entrance gate | /images/projects/golden-panel-entrance-gate.webp |
| WhatsApp Image 2026-12-29 at 2.16.07 PM.jpeg | Doors / Horizontal-inset entry door | /images/projects/horizontal-inset-entry-door.webp |
| WhatsApp Image 2026-12-29 at 2.16.07 PM (1).jpeg | Doors / Open grille entry door | /images/projects/open-grille-entry-door.webp |
| WhatsApp Image 2026-12-29 at 2.16.07 PM (2).jpeg | Doors / Stone-porch entry door | /images/projects/stone-porch-entry-door.webp |
| WhatsApp Image 2026-12-29 at 2.16.08 PM.jpeg | Gates / Blue-panel frontage gate | /images/projects/blue-panel-frontage-gate.webp |
| WhatsApp Image 2026-12-29 at 2.16.08 PM (1).jpeg | Doors / Green grille door | /images/projects/green-grille-door.webp |
| WhatsApp Image 2026-12-29 at 2.16.08 PM (2).jpeg | Gates / Striped frontage gate | /images/projects/striped-frontage-gate.webp |
| WhatsApp Image 2026-12-29 at 2.16.08 PM (3).jpeg | Gates / Striped frontage gate | /images/projects/striped-frontage-gate-detail.webp |
| WhatsApp Image 2026-12-29 at 2.16.09 PM.jpeg | Window grills / Horizontal window grill (letterbox cropped) | /images/projects/horizontal-window-grill.webp |
| WhatsApp Image 2026-12-29 at 2.16.09 PM (1).jpeg | Window grills / Fan-pattern window grill | /images/projects/fan-pattern-window-grill.webp |
| WhatsApp Image 2026-12-29 at 2.16.09 PM (2).jpeg | Window grills / Curved window grill | /images/projects/curved-window-grill.webp |
| WhatsApp Image 2026-12-29 at 2.16.10 PM.jpeg | Window grills / Horizontal window grill | /images/projects/horizontal-window-grill-detail.webp |
| WhatsApp Image 2026-12-29 at 2.16.10 PM (1).jpeg | Window grills / Vertical window grill (letterbox cropped) | /images/projects/vertical-window-grill.webp |
| WhatsApp Image 2026-12-29 at 2.16.10 PM (2).jpeg | Gates / Full-width porch gate | /images/projects/full-width-porch-gate.webp |
| WhatsApp Image 2026-12-29 at 2.16.11 PM.jpeg | Gates / Rose-panel entrance gate | /images/projects/rose-panel-entrance-gate-detail.webp |
| WhatsApp Image 2026-12-29 at 2.16.11 PM (1).jpeg | Gates / Recessed porch gate | /images/projects/recessed-porch-gate.webp |
| WhatsApp Image 2026-12-29 at 2.16.11 PM (2).jpeg | Gates / Wide veranda gate | /images/projects/wide-veranda-gate.webp |
| WhatsApp Image 2026-12-29 at 2.16.11 PM (3).jpeg | Doors / Two-tone porch enclosure | /images/projects/two-tone-porch-enclosure.webp |
| WhatsApp Image 2026-12-29 at 2.16.12 PM.jpeg | Balcony railings / Diamond-detail railing (OnePlus 13R / Yeku Khan watermark) | Withheld |
| WhatsApp Image 2026-12-29 at 2.16.12 PM (1).jpeg | Balcony railings / Continuous balcony rails | /images/projects/continuous-balcony-rails.webp |
| WhatsApp Image 2026-12-29 at 2.16.12 PM (2).jpeg | Balcony railings / Terrace guardrail (MR STEEL 8880 watermark) | Withheld |
| WhatsApp Image 2026-12-29 at 2.16.13 PM.jpeg | Handrails / Landing handrail | /images/projects/landing-handrail.webp |
| WhatsApp Image 2026-12-29 at 2.16.13 PM (1).jpeg | Balcony railings / Horizontal terrace railing | /images/projects/horizontal-terrace-railing.webp |
| WhatsApp Image 2026-12-29 at 2.16.13 PM (2).jpeg | Balcony railings / Vertical balcony railing (@AaamWedling watermark) | Withheld |
| WhatsApp Image 2026-12-29 at 2.16.13 PM (3).jpeg | Balcony railings / Baluster balcony railing | /images/projects/baluster-balcony-railing.webp |
| WhatsApp Image 2026-12-29 at 2.16.14 PM.jpeg | Social screenshot | Withheld |
| WhatsApp Image 2026-12-29 at 2.16.14 PM (1).jpeg | Balcony railings / Glass-panel balcony railing | /images/projects/glass-panel-balcony-railing.webp |
| WhatsApp Image 2026-12-29 at 2.16.14 PM (2).jpeg | Balcony railings / Recessed glass balcony | /images/projects/recessed-glass-balcony.webp |
| WhatsApp Image 2026-12-29 at 2.16.15 PM.jpeg | Balcony railings / Etched-glass corner railing | /images/projects/etched-glass-corner-railing.webp |
| WhatsApp Image 2026-12-29 at 2.16.15 PM (1).jpeg | Balcony railings / Upper-floor glass railing | /images/projects/upper-floor-glass-railing.webp |
| WhatsApp Image 2026-12-29 at 2.16.15 PM (2).jpeg | Unclassified — Review Required | Withheld |
| WhatsApp Image 2026-12-29 at 2.16.15 PM (3).jpeg | Balcony railings / Floral glass terrace railing | /images/projects/floral-glass-terrace-railing.webp |
| WhatsApp Image 2026-12-29 at 2.16.16 PM.jpeg | Balcony railings / Roof terrace rails | /images/projects/roof-terrace-rails.webp |
| WhatsApp Image 2026-12-29 at 2.16.16 PM (1).jpeg | Duplicate of WhatsApp Image 2026-12-29 at 2.16.15 PM (2).jpeg | Withheld |
| WhatsApp Image 2026-12-29 at 2.16.16 PM (2).jpeg | Duplicate of WhatsApp Image 2026-12-29 at 2.16.02 PM.jpeg | Withheld |
| WhatsApp Image 2026-12-29 at 2.16.17 PM.jpeg | Scaffolded exterior, work unclear | Withheld |
| WhatsApp Image 2026-12-29 at 2.16.17 PM (1).jpeg | Balcony railings / Inset balcony guardrail | /images/projects/inset-balcony-guardrail.webp |
| WhatsApp Image 2026-12-29 at 2.16.17 PM (2).jpeg | Balcony railings / Polished horizontal railing | /images/projects/polished-horizontal-railing.webp |
| WhatsApp Image 2026-12-29 at 2.16.17 PM (3).jpeg | Handrails / Entrance ramp handrail (PATEL STEEL watermark) | Withheld |
| WhatsApp Image 2026-12-29 at 2.16.18 PM.jpeg | Duplicate of WhatsApp Image 2026-12-29 at 2.16.13 PM (1).jpeg | Withheld |
| WhatsApp Image 2026-12-29 at 2.16.18 PM (1).jpeg | Balcony railings / Tinted balcony panels | /images/projects/tinted-balcony-panels.webp |
| WhatsApp Image 2026-12-29 at 2.16.18 PM (2).jpeg | Balcony railings / Frosted glass balcony | /images/projects/frosted-glass-balcony.webp |
| WhatsApp Image 2026-12-29 at 2.16.19 PM.jpeg | Balcony railings / Full-width glass balcony | /images/projects/full-width-glass-balcony.webp |
| WhatsApp Image 2026-12-29 at 2.16.19 PM (1).jpeg | Balcony railings / Geometric corner railing | /images/projects/geometric-corner-railing.webp |
| WhatsApp Image 2026-12-29 at 2.16.19 PM (2).jpeg | Duplicate of WhatsApp Image 2026-12-29 at 2.16.04 PM (1).jpeg | Withheld |
| WhatsApp Image 2026-12-29 at 2.16.19 PM (3).jpeg | Gates / Inset-panel driveway gate | /images/projects/inset-panel-driveway-gate.webp |
| WhatsApp Image 2026-12-29 at 2.16.20 PM.jpeg | Gates / Orange frontage gate | /images/projects/orange-frontage-gate.webp |
| WhatsApp Image 2026-12-29 at 2.16.20 PM (1).jpeg | Gates / Floral-panel courtyard gate | /images/projects/floral-panel-courtyard-gate.webp |
| WhatsApp Image 2026-12-29 at 2.16.20 PM (2).jpeg | Gates / Compact front gate | /images/projects/compact-front-gate.webp |
| WhatsApp Image 2026-12-29 at 2.16.21 PM.jpeg | Duplicate of WhatsApp Image 2026-12-29 at 2.16.01 PM (2).jpeg | Withheld |
| WhatsApp Image 2026-12-29 at 2.16.21 PM (1).jpeg | Duplicate of WhatsApp Image 2026-12-29 at 2.16.05 PM (1).jpeg | Withheld |
| WhatsApp Image 2026-12-29 at 2.16.21 PM (2).jpeg | Gates / Wood-tone driveway gate | /images/projects/wood-tone-driveway-gate.webp |
| WhatsApp Image 2026-12-29 at 2.16.21 PM (3).jpeg | Gates / Vertical-panel street gate | /images/projects/vertical-panel-street-gate.webp |
| WhatsApp Image 2026-12-29 at 2.16.22 PM.jpeg | Gates / Garden entrance gate | /images/projects/garden-entrance-gate.webp |
| WhatsApp Image 2026-12-29 at 2.16.22 PM (1).jpeg | Gates / Vertical-panel street gate | /images/projects/vertical-panel-street-gate-detail.webp |
| WhatsApp Image 2026-12-29 at 2.16.22 PM (2).jpeg | Gates / Horizontal-panel gate leaves | /images/projects/horizontal-panel-gate-leaves.webp |
| WhatsApp Image 2026-12-29 at 2.16.23 PM.jpeg | Gates / Horizontal-panel gate leaves | /images/projects/horizontal-panel-gate-leaves-detail.webp |
| WhatsApp Image 2026-12-29 at 2.16.23 PM (1).jpeg | Gates / Linear courtyard gate | /images/projects/linear-courtyard-gate-detail.webp |
| WhatsApp Image 2026-12-29 at 2.16.23 PM (2).jpeg | Gates / Linear courtyard gate | /images/projects/linear-courtyard-gate.webp |
| WhatsApp Image 2026-12-29 at 2.16.24 PM.jpeg | Gates / Floral-band driveway gate | /images/projects/floral-band-driveway-gate.webp |
| WhatsApp Image 2026-12-29 at 2.16.24 PM (1).jpeg | Gates / Green-inlay gate panel | /images/projects/green-inlay-gate-panel.webp |
| WhatsApp Image 2026-12-29 at 2.16.24 PM (2).jpeg | Gates / Slatted driveway gate | /images/projects/slatted-driveway-gate.webp |
| WhatsApp Image 2026-12-29 at 2.16.24 PM (3).jpeg | Gates / Decorative double gate | /images/projects/decorative-double-gate.webp |
| WhatsApp Image 2026-12-29 at 2.16.25 PM.jpeg | Gates / Horizontal-slat entrance gate | /images/projects/horizontal-slat-entrance-gate.webp |
| WhatsApp Image 2026-12-29 at 2.16.25 PM (1).jpeg | Gates / Recessed double gate (Discoveries.com Engineering watermark) | Withheld |
| WhatsApp Image 2026-12-29 at 2.16.25 PM (2).jpeg | Gates / Polished-band double gate | /images/projects/polished-band-double-gate.webp |
| WhatsApp Image 2026-12-29 at 2.16.26 PM.jpeg | Gates / Curved-panel courtyard gate | /images/projects/curved-panel-courtyard-gate.webp |
| WhatsApp Image 2026-12-29 at 2.16.26 PM (1).jpeg | Gates / Amber-panel street gate | /images/projects/amber-panel-street-gate.webp |
| WhatsApp Image 2026-12-29 at 2.16.26 PM (2).jpeg | Gates / Dark-panel entrance gate | /images/projects/dark-panel-entrance-gate.webp |
| WhatsApp Image 2026-12-29 at 2.16.26 PM (3).jpeg | Gates / Amber-panel street gate | /images/projects/amber-panel-street-gate-detail.webp |
| WhatsApp Image 2026-12-29 at 2.16.27 PM.jpeg | Gates / Graphite-panel driveway gate | /images/projects/graphite-panel-driveway-gate.webp |
| accessories-floor.jpeg | Workshop / shop inventory | /images/workshop/accessories-floor.webp |
| business-card.jpeg | Business card / private reference | Withheld |
| door-handles.jpeg | Workshop / shop inventory | /images/workshop/door-handles.webp |
| fabrication-materials.jpeg | Workshop / shop inventory | /images/workshop/fabrication-materials.webp |
| project-collage.jpeg | Project collage / review | Withheld |
| steel-accessories.jpeg | Workshop / shop inventory | /images/workshop/steel-accessories.webp |
| steel-display.jpeg | Workshop / shop inventory | /images/workshop/steel-display.webp |
| steel-railings.jpeg | Workshop / shop inventory | /images/workshop/steel-railings.webp |
| workshop-front.jpeg | Workshop / shop inventory | /images/workshop/workshop-front.webp |
| workshop-storage.jpeg | Workshop / shop inventory | /images/workshop/workshop-storage.webp |

## Inventory details (superseded in live UI)

The close crops below remain archived in `public/images/accessories/` for owner reference only and are **not** used as product thumbnails in the redesigned website. Bespoke studio visuals in `public/images/studio/` replace them — see [ASSET-SOURCES.md](./ASSET-SOURCES.md).

- link-chain from accessories-floor.jpeg (reference only)
- roller-wheels from fabrication-materials.jpeg (reference only)
- ornamental-fittings from door-handles.jpeg (reference only)
- decorative-posts from door-handles.jpeg (reference only)
- sphere-fittings from accessories-floor.jpeg (reference only)
