import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

const b = JSON.parse(
  readFileSync(new URL("./src/data/business.json", import.meta.url), "utf8"),
);

const pages = {
  "/": {
    title: `${b.name} — Stainless Steel Fabrication & Sales in ${b.town}`,
    heading: `${b.name} — ${b.descriptor}`,
    description: `Custom stainless-steel fabrication in ${b.town}, ${b.region}. Main gates, doors, balcony and staircase railings, handrails, window grills and quality SS accessories.`,
    breadcrumb: "Home",
    fallback: `<p>Custom stainless-steel fabrication, architectural railings, gates, doors, grills and quality steel accessories in ${b.town}, ${b.region} – ${b.postalCode}. Call ${b.primaryPhone} or explore <a href="/catalogue">Own Fabrication Works</a> and <a href="/products">SS Products &amp; Accessories</a>.</p>`,
  },
  "/about": {
    title: `About ${b.name} — ${b.descriptor} in ${b.town}`,
    heading: `About ${b.name}`,
    description: `Learn about ${b.name} (${b.descriptor}) in ${b.town}, ${b.region} — our stainless-steel fabrication workshop, sales shop and six-step gas welding workflow.`,
    breadcrumb: "About",
    fallback: `<p>${b.name} operates both an in-house stainless-steel fabrication workshop using gas welding and a dedicated sales shop supplying SS fittings and accessories in ${b.town}, ${b.region}.</p>`,
  },
  "/catalogue": {
    title: `Stainless Steel Gates, Doors, Railings & Fabrication Works | ${b.name}`,
    heading: "Custom Stainless-Steel Fabrication Works",
    description: `Explore custom stainless-steel main gates, doors, balcony railings, staircase railings, handrails, window grills and custom structures fabricated in ${b.town}.`,
    breadcrumb: "Fabrication",
    fallback: `<p>Division A — Own Fabrication Works: custom stainless-steel gates, doors, balcony railings, staircase railings, handrails, window grills and custom grills crafted to your measurements.</p>`,
  },
  "/products": {
    title: `Stainless Steel Products & Hardware Accessories | ${b.name}`,
    heading: "Stainless-Steel Products & Accessories",
    description: `Browse stainless-steel door handles, hinges, door fittings, hardware accessories, welded link chains, wheels and rollers, furniture fittings and decorative accessories in ${b.town}.`,
    breadcrumb: "Accessories",
    fallback: `<p>Division B — Sales &amp; Accessories: handles, door fittings, hardware, chains, wheels and rollers, furniture accessories and decorative steel fittings. Contact ${b.primaryPhone} to confirm sizing and pricing.</p>`,
  },
  "/work": {
    title: `Stainless Steel Fabrication Projects & Completed Works | ${b.name}`,
    heading: "Completed Stainless-Steel Fabrication Works",
    description: `View completed stainless-steel gates, doors, balcony railings, window grills and handrails fabricated by ${b.name} in and around ${b.town}.`,
    breadcrumb: "Our Works",
    fallback: `<p>Photographed completed gates, doors, balcony railings, window grills, custom grills and handrails fabricated by ${b.name}.</p>`,
  },
  "/contact": {
    title: `Contact ${b.name} — ${b.town}, ${b.region}`,
    heading: `Contact ${b.name}`,
    description: `Call ${b.primaryPhone} or ${b.alternatePhone}, or send a WhatsApp enquiry to ${b.name} in ${b.town}, ${b.region} – ${b.postalCode}.`,
    breadcrumb: "Contact",
    fallback: `<p>${b.name} — ${b.descriptor}. ${b.town}, ${b.region} – ${b.postalCode}. Phone: ${b.primaryPhone} / ${b.alternatePhone}.</p>`,
  },
  "/quotation": {
    title: `Request a Quotation — ${b.name} ${b.town}`,
    heading: "Request a Stainless-Steel Quotation",
    description: `Request a quotation from ${b.name} for custom stainless-steel fabrication or hardware accessories in ${b.town}. Send your enquiry online or via WhatsApp.`,
    breadcrumb: "Quotation",
    fallback: `<p>Submit your stainless-steel gate, railing, door, grill or accessory enquiry directly to ${b.name} or message us on WhatsApp (${b.primaryPhone}).</p>`,
  },
};

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function normalizeOrigin(raw) {
  if (!raw || !raw.trim()) return null;
  try {
    return new URL(raw.trim()).origin;
  } catch {
    return null;
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const origin = normalizeOrigin(env.PUBLIC_SITE_URL || env.VITE_SITE_URL);
  const gscVerification = (env.VITE_GOOGLE_SITE_VERIFICATION || "").trim();

  const buildJsonLd = (path, page) => {
    const graph = [
      {
        "@type": "LocalBusiness",
        name: `${b.name} — ${b.descriptor}`,
        description: pages["/"].description,
        telephone: b.primaryPhone,
        address: {
          "@type": "PostalAddress",
          addressLocality: b.town,
          addressRegion: b.region,
          postalCode: b.postalCode,
          addressCountry: b.country,
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${b.name} Divisions`,
          itemListElement: [
            {
              "@type": "OfferCatalog",
              name: "Own Fabrication Works",
              description:
                "Custom stainless-steel gates, doors, balcony railings, staircase railings, handrails, window grills and custom grills.",
            },
            {
              "@type": "OfferCatalog",
              name: "SS Products & Accessories",
              description:
                "Stainless-steel handles, door fittings, hardware, chains, wheels and rollers, furniture accessories and decorative fittings.",
            },
          ],
        },
        ...(origin
          ? {
              url: origin,
              logo: `${origin}/images/brand/vmk-logo.png`,
              image: `${origin}/images/studio/hero-architectural.webp`,
            }
          : {}),
        ...(Array.isArray(b.social) && b.social.length > 0
          ? { sameAs: b.social }
          : {}),
      },
    ];

    if (origin && path !== "/") {
      graph.push({
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: page.breadcrumb,
            item: `${origin}${path}`,
          },
        ],
      });
    }

    return {
      "@context": "https://schema.org",
      "@graph": graph,
    };
  };

  const meta = (path) => {
    const page = pages[path] || pages["/"];
    const heroPreload =
      path === "/"
        ? `<link rel="preload" as="image" href="/images/studio/hero-architectural.webp" imagesrcset="/images/studio/hero-architectural-800.webp 800w, /images/studio/hero-architectural.webp 1344w" imagesizes="100vw" fetchpriority="high"><link rel="preload" as="image" href="/images/brand/vmk-logo-256.webp" fetchpriority="high">`
        : "";
    const verificationTag = gscVerification
      ? `<meta name="google-site-verification" content="${escapeHtml(gscVerification)}">`
      : "";
    const canonicalTags = origin
      ? `<link rel="canonical" href="${origin}${path}"><meta property="og:url" content="${origin}${path}"><meta property="og:image" content="${origin}/images/studio/hero-architectural.webp"><meta name="twitter:image" content="${origin}/images/studio/hero-architectural.webp">`
      : "";

    return (
      `<title>${escapeHtml(page.title)}</title>` +
      `<meta name="description" content="${escapeHtml(page.description)}">` +
      `<meta name="robots" content="index, follow">` +
      verificationTag +
      `<meta property="og:type" content="website">` +
      `<meta property="og:locale" content="en_IN">` +
      `<meta property="og:site_name" content="${escapeHtml(b.name)}">` +
      `<meta property="og:title" content="${escapeHtml(page.title)}">` +
      `<meta property="og:description" content="${escapeHtml(page.description)}">` +
      `<meta name="twitter:card" content="summary_large_image">` +
      `<meta name="twitter:title" content="${escapeHtml(page.title)}">` +
      `<meta name="twitter:description" content="${escapeHtml(page.description)}">` +
      canonicalTags +
      heroPreload +
      `<script type="application/ld+json">${JSON.stringify(buildJsonLd(path, page))}</script>`
    );
  };

  const fallbackHtml = (path) => {
    const page = pages[path] || pages["/"];
    return `<div class="prerender-shell"><h1>${escapeHtml(page.heading)}</h1>${page.fallback}<nav><a href="/">Home</a> · <a href="/about">About</a> · <a href="/catalogue">Fabrication</a> · <a href="/products">Accessories</a> · <a href="/work">Our Works</a> · <a href="/contact">Contact</a> · <a href="/quotation">Get a Quotation</a></nav></div>`;
  };

  return {
    plugins: [
      react(),
      {
        name: "local-business-pages",
        transformIndexHtml(html, ctx) {
          const path =
            (ctx.originalUrl || "/").split("?")[0].replace(/\/$/, "") || "/";
          return html
            .replace("<!--vmk-meta-->", () => meta(path))
            .replace(
              '<div id="root"></div>',
              () => `<div id="root">${fallbackHtml(path)}</div>`,
            );
        },
        writeBundle(options) {
          const dist = resolve(options.dir || "dist");
          const home = readFileSync(resolve(dist, "index.html"), "utf8");
          const homeMeta = meta("/");
          const homeFallback = fallbackHtml("/");

          for (const path of Object.keys(pages).slice(1)) {
            const dir = resolve(dist, path.slice(1));
            mkdirSync(dir, { recursive: true });
            const pageHtml = home
              .replace(homeMeta, () => meta(path))
              .replace(homeFallback, () => fallbackHtml(path));
            writeFileSync(resolve(dir, "index.html"), pageHtml);
          }

          if (origin) {
            writeFileSync(
              resolve(dist, "sitemap.xml"),
              `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(
                pages,
              )
                .map((p) => `  <url><loc>${origin}${p}</loc></url>`)
                .join("\n")}\n</urlset>\n`,
            );
          } else {
            writeFileSync(
              resolve(dist, "sitemap.xml"),
              `<?xml version="1.0" encoding="UTF-8"?>\n<!-- Set PUBLIC_SITE_URL (or VITE_SITE_URL) in Vercel/build environment to populate canonical production URLs. -->\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>\n`,
            );
          }

          writeFileSync(
            resolve(dist, "robots.txt"),
            [
              "User-agent: *",
              "Allow: /",
              "Disallow: /images/originals/",
              "Disallow: /images/workshop/",
              "Disallow: /images/accessories/",
              ...(origin ? [`Sitemap: ${origin}/sitemap.xml`] : []),
              "",
            ].join("\n"),
          );
        },
      },
    ],
  };
});
