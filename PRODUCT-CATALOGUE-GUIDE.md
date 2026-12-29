# Product Catalogue Guide — VMK SS STEEL

All catalogue and gallery data lives in central files under `src/data/` so updates never require editing React components.

## File structure

- `src/data/categories.ts` — Official category names for **Division A (`fabrication`)** and **Division B (`accessory`)**.
- `src/data/products.ts` — Builds the live `fabricationCatalogue`, `accessories`, and `work` exports, and supports draft/unpublished items via `published: false`.
- `src/data/projects.json` — Genuine completed VMK project photographs displayed in **Our Work** and **Custom Fabrication** references.
- `src/data/studio.json` — Optimised local WebP studio/editorial visuals used for hero, staircase railings, custom structures, gas welding illustration, and sales accessory categories.

## Editing prices, specifications or publication status

Open `src/data/products.ts` and add an entry inside `ownerUpdates` keyed by the stable item `id`:

```ts
const ownerUpdates: Record<string, Partial<Omit<Product, "id" | "type">>> = {
  "ss-door-pull-handles": {
    price: 850,
    priceUnit: "pair",
    specifications: {
      Grade: "SS 304",
      Finish: "Brushed satin",
      Length: "12 inch",
    },
    published: true,
  },
  "curved-window-grill": {
    published: false, // Hides item from catalogue and gallery without deleting data
  },
};
```

## Rules for honesty & accuracy

- Never invent product prices, steel grades (e.g. 304 vs 202), dimensions, weights or stock counts.
- Leave `price: null` to display **"Request price"** (accessories) or **"Custom quotation"** (fabrication).
- Leave `specifications: {}` until the business owner confirms exact specs.

## Adding a new accessory SKU

1. Store optimised WebP images (`<slug>.webp` and `<slug>-small.webp`) in `public/images/studio/` (or an `accessories-confirmed/` folder when real studio photos of VMK stock are ready).
2. Add the image record to `src/data/studio.json` with exact `width`, `height`, and descriptive `alt` text.
3. Add a row to `accessoryCatalogEntries` in `src/data/products.ts` using an existing category from `src/data/categories.ts`.
4. Set `published: false` if drafting an item before launch.

## Adding a new completed project photo

1. Convert the approved, watermark-free project photograph to WebP (`<id>.webp` and `<id>-small.webp`) in `public/images/projects/`.
2. Add an entry to `src/data/projects.json` with `id`, `name`, `category`, and `images` array.
3. Record its original source filename and classification in `PROJECT-IMAGE-MANIFEST.md`.

## Missing real VMK product photos & data

The following sales accessory groups currently use clearly documented **illustrative studio product visuals** (`src/data/studio.json`) instead of the supplied shop-floor shelf photos:

- Handles (`ss-door-pull-handles`)
- Door fittings (`ss-door-hinges-fittings`)
- Hardware (`ss-railing-hardware`)
- Chains (`ss-welded-link-chains`)
- Wheels and rollers (`ss-gate-wheels-rollers`)
- Furniture accessories (`ss-furniture-fittings`)
- Decorative fittings (`ss-decorative-fittings`)

No prices, exact SKUs, stock counts, dimensions, or material grades are published for these items until confirmed by VMK SS STEEL.
