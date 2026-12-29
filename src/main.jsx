import React from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "framer-motion";
import "@fontsource/sora/400.css";
import "@fontsource/sora/500.css";
import "@fontsource/sora/600.css";
import "@fontsource/sora/700.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/dm-sans/700.css";
import { Header, Footer, Action, PageHeading } from "./components/UI";
import Home from "./components/Home";
import { Catalogue, Gallery } from "./components/Collection";
import { Workshop, Contact, ContactPanel } from "./components/Information";
import { Quotation } from "./components/Quotation";
import { business } from "./data/site";
import "./styles.css";

const path = location.pathname.replace(/\/+$/, "") || "/";
for (const [name, value] of Object.entries(business.colours)) {
  document.documentElement.style.setProperty("--" + name, value);
}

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

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div id="top">
        {!isHome && <Header path={path} />}
        <main id="main">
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
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

createRoot(document.getElementById("root")).render(<App />);
