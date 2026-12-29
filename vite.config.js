import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

const b = JSON.parse(
  readFileSync(new URL("./src/data/business.json", import.meta.url), "utf8"),
);

const pages = {
  "/": [
    "Custom stainless-steel fabrication & accessories",
    "Custom stainless-steel gates, doors, balcony and staircase railings, grills and architectural hardware from " +
      b.name +
      " in " +
      b.town +
      ", " +
      b.region +
      ".",
  ],
  "/catalogue": [
    "Fabrication catalogue",
    "Explore custom stainless-steel gates, doors, balcony railings, staircase railings, handrails and grills made in our " +
      b.town +
      " workshop.",
  ],
  "/products": [
    "SS products & accessories",
    "Browse stainless-steel handles, door fittings, hardware, chains, wheels and rollers, furniture accessories and decorative fittings.",
  ],
  "/work": [
    "Completed fabrication works",
    "Explore completed stainless-steel gates, doors, railings and grills fabricated by VMK SS STEEL.",
  ],
  "/about": [
    "About VMK & fabrication process",
    "Learn about our stainless-steel fabrication workshop, sales shop and gas welding workflow in " +
      b.town +
      ".",
  ],
  "/contact": [
    "Contact VMK SS STEEL",
    "Call our workshop or send a WhatsApp enquiry for stainless-steel fabrication or accessories in " +
      b.town +
      ".",
  ],
  "/quotation": [
    "Request a quotation",
    "Prepare a custom stainless-steel fabrication or accessories quotation enquiry for VMK SS STEEL on WhatsApp.",
  ],
};

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const origin = env.VITE_SITE_URL ? new URL(env.VITE_SITE_URL).origin : null;
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: b.name + " — " + b.descriptor,
    telephone: b.primaryPhone,
    address: {
      "@type": "PostalAddress",
      addressLocality: b.town,
      addressRegion: b.region,
      postalCode: b.postalCode,
      addressCountry: b.country,
    },
    ...(origin ? { url: origin } : {}),
  };

  const meta = (path) => {
    const [heading, description] = pages[path] || pages["/"];
    const title = heading + " | " + b.name + " · " + b.town;
    return `<title>${title}</title><meta name="description" content="${description}"><meta property="og:type" content="website"><meta property="og:site_name" content="${b.name}"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}">${
      origin
        ? `<link rel="canonical" href="${origin + path}"><meta property="og:url" content="${origin + path}"><meta property="og:image" content="${origin}/images/brand/vmk-logo.png">`
        : ""
    }<script type="application/ld+json">${JSON.stringify(schema)}</script>`;
  };

  return {
    plugins: [
      react(),
      {
        name: "local-business-pages",
        transformIndexHtml(html, ctx) {
          return html.replace(
            "<!--vmk-meta-->",
            meta(
              (ctx.originalUrl || "/").split("?")[0].replace(/\/$/, "") || "/",
            ),
          );
        },
        writeBundle(options) {
          const dist = resolve(options.dir || "dist");
          const home = readFileSync(resolve(dist, "index.html"), "utf8");
          for (const path of Object.keys(pages).slice(1)) {
            const dir = resolve(dist, path.slice(1));
            mkdirSync(dir, { recursive: true });
            writeFileSync(
              resolve(dir, "index.html"),
              home.replace(meta("/"), () => meta(path)),
            );
          }
          const base = origin || "http://localhost:4173";
          writeFileSync(
            resolve(dist, "sitemap.xml"),
            `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.keys(
              pages,
            )
              .map((p) => "<url><loc>" + base + p + "</loc></url>")
              .join("")}</urlset>`,
          );
          writeFileSync(
            resolve(dist, "robots.txt"),
            "User-agent: *\nAllow: /\nDisallow: /images/originals/\n" +
              (origin ? "Sitemap: " + origin + "/sitemap.xml\n" : ""),
          );
        },
      },
    ],
  };
});
