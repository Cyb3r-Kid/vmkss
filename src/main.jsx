import React, { Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/sora/latin-500.css";
import "@fontsource/sora/latin-600.css";
import "@fontsource/sora/latin-700.css";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-500.css";
import "@fontsource/dm-sans/latin-700.css";
import { Header, Footer, Action, PageHeading } from "./components/UI";
import Home from "./components/Home";
import { Catalogue, Gallery } from "./components/Collection";
import { Workshop, Contact, ContactPanel } from "./components/Information";
import { business } from "./data/site";
import {
  initAnalytics,
  trackEvent,
  trackPageView,
  trackPhoneClick,
  trackWhatsAppClick,
} from "./services/analytics";
import "./styles.css";

const Quotation = lazy(() =>
  import("./components/Quotation").then((m) => ({ default: m.Quotation })),
);

const path = location.pathname.replace(/\/+$/, "") || "/";
for (const [name, value] of Object.entries(business.colours)) {
  document.documentElement.style.setProperty("--" + name, value);
}

// Initialize privacy-safe GA4 (no-op when VITE_GA_MEASUREMENT_ID is unset)
initAnalytics();
trackPageView(path);
if (path === "/catalogue") trackEvent("fabrication_catalogue_view");
if (path === "/products") trackEvent("accessories_catalogue_view");

// Single delegated listener for WhatsApp & phone click handoff tracking (no PII)
document.addEventListener("click", (e) => {
  const link = e.target.closest?.("a[href]");
  if (!link) return;
  const href = link.getAttribute("href") || "";
  if (href.startsWith("tel:")) {
    const clean = href.replace(/\D/g, "");
    const primary = business.primaryPhone.replace(/\D/g, "");
    trackPhoneClick(clean === primary ? "primary" : "alternate");
  } else if (href.startsWith("https://wa.me/")) {
    trackWhatsAppClick(path === "/" ? "home" : path.slice(1));
  }
});

const isHome = path === "/";

const routes = {
  "/": <Home />,
  "/products": (
    <>
      <Catalogue type="accessory" />
      <ContactPanel />
    </>
  ),
  "/catalogue": (
    <>
      <Catalogue type="fabrication" />
      <ContactPanel />
    </>
  ),
  "/work": (
    <>
      <Gallery />
      <ContactPanel />
    </>
  ),
  "/about": (
    <>
      <Workshop />
      <ContactPanel />
    </>
  ),
  "/contact": <Contact />,
  "/quotation": <Quotation />,
};

function RouteFallback() {
  return (
    <div className="route-fallback dark" aria-live="polite">
      <div className="wrap">Loading…</div>
    </div>
  );
}

function App() {
  return (
    <div id="top">
      {!isHome && <Header path={path} />}
      <main id="main">
        <Suspense fallback={<RouteFallback />}>
          {routes[path] || (
            <>
              <PageHeading eyebrow="Page unavailable" title="Page not found.">
                The page you requested could not be found. Browse our
                fabrication catalogue, accessories or completed works.
              </PageHeading>
              <div className="wrap section">
                <div className="actions">
                  <Action href="/">Return home</Action>
                  <Action href="/catalogue" secondary>
                    Browse catalogue
                  </Action>
                </div>
              </div>
            </>
          )}
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
