import React, { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Compass,
  Hammer,
  MessageCircle,
  Store,
} from "lucide-react";
import { Action, Header, Kicker, Photo } from "./UI";
import RollingShutter from "./RollingShutter";
import { Gallery } from "./Collection";
import {
  ContactPanel,
  FabricationProcess,
  WhyChooseVMK,
  Workshop,
} from "./Information";
import { Reveal, Stagger, StaggerItem } from "./Motion";
import { business, locality, wa } from "../data/site";
import { work } from "../data/products";
import studio from "../data/studio.json";

const heroEase = [0.22, 1, 0.36, 1];

function Hero({ revealReady, onExplore }) {
  return (
    <section
      id="homepage-hero"
      className="hero"
      aria-label="VMK SS STEEL homepage hero"
    >
      <div className="hero-media" aria-hidden="true">
        <Photo
          photo={studio["hero-architectural"]}
          large
          priority
          className="hero-bg-img"
        />
        <div className="hero-scrim" />
      </div>

      <div className="wrap hero-inner">
        <div className="hero-copy">
          <h1 tabIndex="-1">
            <motion.span
              className="hero-line"
              initial={false}
              animate={
                revealReady
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0.15, y: 20 }
              }
              transition={{ duration: 0.65, ease: heroEase }}
            >
              CRAFTED IN STEEL.
            </motion.span>
            <motion.span
              className="hero-line hero-line--accent"
              initial={false}
              animate={
                revealReady
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0.1, y: 24 }
              }
              transition={{ duration: 0.7, delay: 0.08, ease: heroEase }}
            >
              BUILT AROUND
            </motion.span>
            <motion.span
              className="hero-line hero-line--silver"
              initial={false}
              animate={
                revealReady
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0.1, y: 24 }
              }
              transition={{ duration: 0.72, delay: 0.16, ease: heroEase }}
            >
              YOUR VISION.
            </motion.span>
          </h1>

          <motion.p
            className="hero-sub"
            initial={false}
            animate={
              revealReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }
            }
            transition={{ duration: 0.65, delay: 0.22, ease: heroEase }}
          >
            From custom stainless-steel gates and architectural railings to
            precision-fabricated doors, grills and quality steel accessories,
            VMK brings craftsmanship and fabrication together.
          </motion.p>

          <motion.div
            className="actions hero-actions"
            initial={false}
            animate={
              revealReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
            }
            transition={{ duration: 0.65, delay: 0.3, ease: heroEase }}
          >
            <Action href="/catalogue" className="hero-cta-primary">
              EXPLORE OUR FABRICATION
            </Action>
            <Action href="/products" secondary className="hero-cta-secondary">
              EXPLORE ACCESSORIES
            </Action>
          </motion.div>
        </div>

        <motion.button
          type="button"
          onClick={onExplore}
          className="hero-scroll-indicator"
          aria-label="Scroll to explore divisions"
          initial={false}
          animate={revealReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.6, delay: 0.38, ease: heroEase }}
        >
          <span>SCROLL</span>
          <ArrowDown size={14} aria-hidden="true" />
        </motion.button>
      </div>
    </section>
  );
}

function BusinessIntro() {
  const gatePhoto =
    work.find((p) => p.id === "floral-band-driveway-gate")?.images[0] ||
    work[0]?.images[0];

  const divisions = [
    {
      index: "01",
      tag: "Own Workshop · Division A",
      title: "Own Fabrication Works",
      desc: "Custom stainless-steel main gates, doors, balcony and staircase railings, handrails, window grills and custom structures built in our own workshop.",
      photo: gatePhoto,
      href: "/catalogue",
      cta: "Explore fabrication",
      items: "Gates · Doors · Railings · Grills",
    },
    {
      index: "02",
      tag: "Sales Shop · Division B",
      title: "Sales & Accessories",
      desc: "Quality stainless-steel handles, door fittings, hardware accessories, chains, wheels and rollers, furniture fittings and decorative steel components.",
      photo: studio["division-accessories"],
      href: "/products",
      cta: "Browse accessories",
      items: "Handles · Fittings · Chains · Rollers",
    },
  ];

  return (
    <section id="business-intro" className="paper section intro-section">
      <div className="wrap">
        <Reveal className="section-heading">
          <div>
            <Kicker>Two Disciplines · One Roof</Kicker>
            <h2>
              Fabrication workshop.
              <br />
              <em>Stainless-steel sales.</em>
            </h2>
          </div>
          <div className="section-heading-aside">
            <p>
              VMK SS STEEL builds custom metalwork in-house and supplies
              stainless-steel fittings and accessories from our sales shop in{" "}
              {locality}.
            </p>
            <Action href="/quotation" secondary>
              Request a Quotation
            </Action>
          </div>
        </Reveal>

        <div className="trust-strip">
          <div>
            <Hammer size={19} strokeWidth={1.6} aria-hidden="true" />
            <span>In-house fabrication &amp; gas welding</span>
          </div>
          <div>
            <Compass size={19} strokeWidth={1.6} aria-hidden="true" />
            <span>Made to your site measurements</span>
          </div>
          <div>
            <Store size={19} strokeWidth={1.6} aria-hidden="true" />
            <span>Dedicated SS products &amp; hardware shop</span>
          </div>
          <div>
            <MessageCircle size={19} strokeWidth={1.6} aria-hidden="true" />
            <span>
              <a
                href={wa("Hello " + business.name + ", I have an enquiry.")}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp {business.primaryPhone}
              </a>
            </span>
          </div>
        </div>

        <Stagger className="division-grid">
          {divisions.map((d) => (
            <StaggerItem key={d.href}>
              <a className="division" href={d.href}>
                <Photo photo={d.photo} />
                <div className="division-shade" aria-hidden="true" />
                <div className="division-body">
                  <div className="division-top">
                    <span className="mono">{d.tag}</span>
                    <span className="mono division-num">{d.index}</span>
                  </div>
                  <h3>{d.title}</h3>
                  <p>{d.desc}</p>
                  <div className="division-bottom">
                    <span className="division-items mono">{d.items}</span>
                    <span className="division-cta">
                      {d.cta} <ArrowUpRight size={17} aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function FabricationServices() {
  const find = (id) => work.find((p) => p.id === id)?.images[0];
  const services = [
    {
      title: "Stainless-Steel Gates",
      cat: "Gates",
      desc: "Modern main entrance gates, sliding and decorative gates fabricated to your opening.",
      photo:
        find("polished-band-double-gate") || find("floral-band-driveway-gate"),
    },
    {
      title: "Stainless-Steel Doors",
      cat: "Doors",
      desc: "Safety and entrance doors with custom panels, grilles and laser-cut accents.",
      photo: find("scrollwork-double-door"),
    },
    {
      title: "Balcony Railings",
      cat: "Balcony railings",
      desc: "Architectural glass-and-steel and horizontal tube railings tailored to balcony elevations.",
      photo: find("inset-balcony-guardrail") || find("recessed-glass-balcony"),
    },
    {
      title: "Staircase Railings",
      cat: "Staircase railings",
      desc: "Clean brushed stainless-steel handrails and rod or baluster stair rail systems.",
      photo: studio["cat-staircase-railing"],
    },
    {
      title: "Window Grills & Frames",
      cat: "Window grills",
      desc: "Protective stainless-steel window grills, curved accents and custom frame installations.",
      photo: find("curved-window-grill"),
    },
    {
      title: "Custom Grills & Structures",
      cat: "Custom fabrication",
      desc: "Protective covers, veranda enclosures, decorative grills and tailored steel metalwork.",
      photo: studio["cat-custom-fabrication"],
    },
  ];

  return (
    <section className="paper section services-section">
      <div className="wrap">
        <Reveal className="section-heading">
          <div>
            <Kicker>Division A · Own Fabrication Works</Kicker>
            <h2>Built in our workshop.</h2>
          </div>
          <div className="section-heading-aside">
            <p>
              Every piece is fabricated to your dimensions. Custom designs are
              quoted individually rather than fixed retail prices.
            </p>
            <Action href="/catalogue" secondary>
              View fabrication catalogue
            </Action>
          </div>
        </Reveal>

        <Stagger className="services-grid">
          {services.map((s) => (
            <StaggerItem key={s.title}>
              <a
                className="service-card"
                href={"/catalogue?category=" + encodeURIComponent(s.cat)}
              >
                <div className="service-photo">
                  <Photo photo={s.photo} />
                  <span className="photo-arrow" aria-hidden="true">
                    <ArrowUpRight size={16} />
                  </span>
                </div>
                <div className="service-body">
                  <span className="mono">{s.cat}</span>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function AccessoriesShowcase() {
  const groups = [
    {
      title: "Door Handles",
      cat: "Handles",
      desc: "Tubular bar pulls, offset handles and lever handles in brushed or mirror finishes.",
      photo: studio["acc-door-handles"],
    },
    {
      title: "Door Fittings",
      cat: "Door fittings",
      desc: "Butt hinges, barrel bolts, latches and mounting plates for doors and gates.",
      photo: studio["acc-door-fittings"],
    },
    {
      title: "Hardware Accessories",
      cat: "Hardware",
      desc: "Handrail brackets, glass spigot clamps, flange bases and tube connectors.",
      photo: studio["acc-steel-hardware"],
    },
    {
      title: "Steel Chains",
      cat: "Chains",
      desc: "Interlocking stainless-steel welded link chains supplied by required length.",
      photo: studio["acc-link-chains"],
    },
    {
      title: "Wheels & Rollers",
      cat: "Wheels and rollers",
      desc: "Sliding gate V-groove roller wheels and bearing caster assemblies.",
      photo: studio["acc-wheels-rollers"],
    },
    {
      title: "Furniture Fittings",
      cat: "Furniture accessories",
      desc: "Drawer pulls, cabinet knobs, shelf brackets and adjustable steel legs.",
      photo: studio["acc-furniture-fittings"],
    },
    {
      title: "Decorative Fittings",
      cat: "Decorative fittings",
      desc: "Polished ball finials, post caps, base collars and ornamental medallions.",
      photo: studio["acc-decorative-fittings"],
    },
  ];

  return (
    <section className="dark section accessories-section">
      <div className="wrap">
        <Reveal className="section-heading">
          <div>
            <Kicker light>Division B · Sales &amp; Accessories</Kicker>
            <h2>Stainless-steel hardware &amp; fittings.</h2>
          </div>
          <div className="section-heading-aside">
            <p>
              Separate from our custom fabrication work, our shop supplies
              components and accessories for gates, railings, doors and
              furniture. Confirm sizes and pricing directly with us.
            </p>
            <Action href="/products">Browse accessories catalogue</Action>
          </div>
        </Reveal>

        <Stagger className="acc-showcase-grid">
          {groups.map((g, idx) => (
            <StaggerItem
              key={g.title}
              className={idx === 0 ? "acc-card-wrap--featured" : ""}
            >
              <a
                className="acc-card"
                href={"/products?category=" + encodeURIComponent(g.cat)}
              >
                <div className="acc-photo">
                  <Photo photo={g.photo} />
                </div>
                <div className="acc-body">
                  <span className="mono">{g.cat}</span>
                  <h3>{g.title}</h3>
                  <p>{g.desc}</p>
                  <span className="acc-link">
                    <span>Request price</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export default function Home() {
  const [shutterOpen, setShutterOpen] = useState(false);
  const [revealReady, setRevealReady] = useState(false);
  const [showFloatingNav, setShowFloatingNav] = useState(false);

  const handleStateChange = useCallback((isOpen, _progress, ready) => {
    setShutterOpen(isOpen);
    setRevealReady(Boolean(ready || isOpen));
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById("homepage-hero");
      const intro = document.getElementById("business-intro");
      if (!intro) return;
      const pastHero = intro.getBoundingClientRect().top <= 120;
      setShowFloatingNav(shutterOpen && pastHero && !!hero);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [shutterOpen]);

  const scrollToIntro = () => {
    document
      .getElementById("business-intro")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Header path="/" floating visible={showFloatingNav} />

      <RollingShutter onStateChange={handleStateChange}>
        <div className="hero-shell">
          <Header path="/" overHero />
          <Hero revealReady={revealReady} onExplore={scrollToIntro} />
        </div>
      </RollingShutter>

      <BusinessIntro />
      <FabricationServices />
      <AccessoriesShowcase />
      <Gallery preview />
      <FabricationProcess compact />
      <Workshop preview />
      <WhyChooseVMK />
      <ContactPanel />
    </>
  );
}
