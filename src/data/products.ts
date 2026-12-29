import projects from "./projects.json";
import studio from "./studio.json";

export type Photo = {
  src: string;
  small: string;
  width: number;
  height: number;
  alt: string;
};

export interface Product {
  id: string;
  name: string;
  category: string;
  type: "fabrication" | "accessory";
  description: string;
  images: Photo[];
  price: number | null;
  priceUnit: string | null;
  specifications: Record<string, string>;
  featured: boolean;
  published: boolean;
  illustrative?: boolean;
}

const descriptions: Record<string, string> = {
  Gates:
    "A custom-fabricated entrance gate from VMK's completed work. Share your opening width, height, panel layout and preferred finish to request a quotation.",
  Doors:
    "A custom stainless-steel entrance or grille door. Share your doorway dimensions, opening direction and design preference to discuss fabrication.",
  "Balcony railings":
    "An architectural balcony railing installation. Share your balcony layout, approximate run and preferred infill (tube, bar or glass) for a tailored quotation.",
  "Staircase railings":
    "A custom stainless-steel staircase railing built to follow the flight and landing geometry of your home or building.",
  Handrails:
    "A fabricated stainless-steel handrail suited to stairs, landings or ramps. Send site measurements and a reference photo to discuss your requirement.",
  "Window grills":
    "A protective stainless-steel window grill built to suit the opening dimensions, bar spacing and pattern you prefer.",
  "Custom grills":
    "A custom enclosure or decorative stainless-steel grill tailored to your porch, veranda or elevation opening.",
  "Custom fabrication":
    "Custom stainless-steel protective structures, canopies, louvers and tailored metalwork fabricated in our workshop.",
};

// Best clean, watermark-free completed VMK projects featured on the homepage mosaic
const featuredIds = [
  "floral-band-driveway-gate",
  "scrollwork-double-door",
  "curved-window-grill",
  "polished-band-double-gate",
  "recessed-glass-balcony",
  "curved-panel-courtyard-gate",
];

// Additional custom fabrication capability cards so every Fabrication category
// in /catalogue is accurately represented (kept separate from the genuine
// Completed Works Gallery in /work).
const fabricationCapabilityRows: Array<{
  id: string;
  name: string;
  category: string;
  description: string;
  imageKey: keyof typeof studio;
}> = [
  {
    id: "custom-staircase-railing",
    name: "Modern Staircase Railing System",
    category: "Staircase railings",
    description:
      "Illustrative brushed stainless-steel staircase railing with square balusters and slim horizontal infill rods. Fabricated to exact tread geometry in our workshop.",
    imageKey: "cat-staircase-railing",
  },
  {
    id: "custom-protective-canopy",
    name: "Protective Steel Canopy & Louvers",
    category: "Custom fabrication",
    description:
      "Illustrative stainless-steel structural canopy and protective louver grill frame. Share site dimensions and mounting context to request a custom quotation.",
    imageKey: "cat-custom-fabrication",
  },
];

// Division B — SS Products & Accessories
// Note: Images are illustrative local studio visuals (see ASSET-SOURCES.md).
// No prices, grades, dimensions or stock quantities are published until
// confirmed by the business owner via ownerUpdates below.
const accessoryCatalogEntries: Array<{
  id: string;
  name: string;
  category: string;
  description: string;
  imageKey: keyof typeof studio;
}> = [
  {
    id: "ss-door-pull-handles",
    name: "Stainless-Steel Door Pull Handles",
    category: "Handles",
    description:
      "Tubular bar pulls, rectangular offset handles and minimalist lever handles for main doors and gates. Enquire to confirm available lengths, finishes and current prices.",
    imageKey: "acc-door-handles",
  },
  {
    id: "ss-door-hinges-fittings",
    name: "Door Hinges, Bolts & Fittings",
    category: "Door fittings",
    description:
      "Stainless-steel butt hinges, barrel bolt latches, lock faceplates and mounting hardware. Share door type and quantity for pricing and sizing.",
    imageKey: "acc-door-fittings",
  },
  {
    id: "ss-railing-hardware",
    name: "Railing Brackets, Clamps & Flanges",
    category: "Hardware",
    description:
      "Handrail wall brackets, glass spigot clamps, round floor flange base covers and tube saddle connectors. Confirm tube diameter and grade when enquiring.",
    imageKey: "acc-steel-hardware",
  },
  {
    id: "ss-welded-link-chains",
    name: "Welded Stainless-Steel Link Chains",
    category: "Chains",
    description:
      "Interlocking stainless-steel link chain for gates, partitions and utility applications. Specify required length and preferred link thickness when requesting a quote.",
    imageKey: "acc-link-chains",
  },
  {
    id: "ss-gate-wheels-rollers",
    name: "Gate Roller Wheels & Casters",
    category: "Wheels and rollers",
    description:
      "V-groove sliding gate roller wheels with mounting brackets and heavy-duty caster assemblies. Share wheel diameter, bore size and quantity needed.",
    imageKey: "acc-wheels-rollers",
  },
  {
    id: "ss-furniture-fittings",
    name: "Furniture Pulls, Knobs & Brackets",
    category: "Furniture accessories",
    description:
      "Brushed stainless-steel drawer pulls, cylindrical cabinet knobs, L-brackets and adjustable furniture legs. Contact the shop for available sizes and rates.",
    imageKey: "acc-furniture-fittings",
  },
  {
    id: "ss-decorative-fittings",
    name: "Ornamental Spheres, Caps & Rosettes",
    category: "Decorative fittings",
    description:
      "Polished steel ball finials, fluted post caps, base collars and decorative laser-cut rosette motifs for railings and gates. Confirm pattern and diameter directly.",
    imageKey: "acc-decorative-fittings",
  },
];

// Central owner-editable overrides table keyed by stable item ID.
// Populate confirmed prices, dimensions, steel grade or set published: false
// to keep drafts hidden without removing records.
const ownerUpdates: Record<string, Partial<Omit<Product, "id" | "type">>> = {};

const completedProjects: Product[] = projects.map((p) => ({
  ...p,
  type: "fabrication" as const,
  description:
    descriptions[p.category] ||
    "Custom stainless-steel fabrication completed by VMK SS STEEL.",
  featured: featuredIds.includes(p.id),
  price: null,
  priceUnit: null,
  specifications: {},
  published: true,
  illustrative: false,
}));

const capabilityEntries: Product[] = fabricationCapabilityRows.map((row) => ({
  id: row.id,
  name: row.name,
  category: row.category,
  type: "fabrication" as const,
  description: row.description,
  images: [studio[row.imageKey]],
  price: null,
  priceUnit: null,
  specifications: {},
  featured: false,
  published: true,
  illustrative: true,
}));

const accessoryItems: Product[] = accessoryCatalogEntries.map((row) => ({
  id: row.id,
  name: row.name,
  category: row.category,
  type: "accessory" as const,
  description: row.description,
  images: [studio[row.imageKey]],
  price: null,
  priceUnit: null,
  specifications: {},
  featured: true,
  published: true,
  illustrative: true,
}));

export const products: Product[] = [
  ...completedProjects,
  ...capabilityEntries,
  ...accessoryItems,
].map((p) => ({
  ...p,
  ...ownerUpdates[p.id],
}));

export const published = products.filter((p) => p.published);

// Strictly genuine completed VMK project photographs (used in /work & homepage gallery)
export const work = published
  .filter((p) => p.type === "fabrication" && !p.illustrative)
  .sort((a, b) => {
    const ai = featuredIds.indexOf(a.id);
    const bi = featuredIds.indexOf(b.id);
    if (ai !== -1 && bi !== -1) return ai - bi;
    if (ai !== -1) return -1;
    if (bi !== -1) return 1;
    return 0;
  });

// Division A catalogue (/catalogue) — real completed works + capability references
export const fabricationCatalogue = published
  .filter((p) => p.type === "fabrication")
  .sort((a, b) => {
    const ai = featuredIds.indexOf(a.id);
    const bi = featuredIds.indexOf(b.id);
    if (ai !== -1 && bi !== -1) return ai - bi;
    if (ai !== -1) return -1;
    if (bi !== -1) return 1;
    if (a.illustrative && !b.illustrative) return -1;
    if (!a.illustrative && b.illustrative) return 1;
    return 0;
  });

// Division B catalogue (/products) — sales products & accessories
export const accessories = published.filter((p) => p.type === "accessory");

export function priceLabel(p: Product) {
  return p.price === null
    ? p.type === "fabrication"
      ? "Get quotation"
      : "Request price"
    : new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
      }).format(p.price) + (p.priceUnit ? " / " + p.priceUnit : "");
}
