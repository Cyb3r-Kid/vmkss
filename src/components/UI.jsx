import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Phone,
  Menu,
  X,
  MessageCircle,
} from "lucide-react";
import { business, locality, telephone, wa, navigation } from "../data/site";
import { categories } from "../data/categories";
import { isAnalyticsEnabled } from "../services/analytics";

export const LOGO_SRC = "/images/brand/vmk-logo-256.webp";

export function BrandLogo({
  size = "nav",
  asLink = true,
  priority = false,
  withText = false,
  className = "",
}) {
  const showLockup = withText || size === "nav" || size === "menu";
  const content = (
    <>
      <img
        src={LOGO_SRC}
        width="256"
        height="256"
        alt={business.name + " — " + business.descriptor}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={`brand-logo-img brand-logo-img--${size} ${className}`.trim()}
      />
      {showLockup && (
        <span className={`brand-lockup brand-lockup--${size}`} aria-hidden="true">
          <strong className="brand-lockup-main">VMK</strong>
          <span className="brand-lockup-sub">SS STEEL</span>
          <small className="brand-lockup-desc">{business.descriptor}</small>
        </span>
      )}
    </>
  );

  if (!asLink) {
    return (
      <span className={`brand brand--${size} ${showLockup ? "has-lockup" : ""}`.trim()}>
        {content}
      </span>
    );
  }

  return (
    <a
      href="/"
      className={`brand brand--${size} ${showLockup ? "has-lockup" : ""}`.trim()}
      aria-label={business.name + " home"}
    >
      {content}
    </a>
  );
}

export function Action({
  href,
  children,
  secondary = false,
  ghost = false,
  icon: Icon = ArrowUpRight,
  className = "",
  ...rest
}) {
  const variant = ghost ? "ghost" : secondary ? "secondary" : "primary";
  return (
    <a className={`action ${variant} ${className}`.trim()} href={href} {...rest}>
      <span>{children}</span>
      {Icon && <Icon size={16} aria-hidden="true" />}
    </a>
  );
}

export function Dialog({
  children,
  onClose,
  label,
  className = "",
  onKeyDown,
}) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
      previous?.focus?.({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={className}
      onKeyDown={onKeyDown}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      {children}
    </dialog>
  );
}

export function Header({
  path,
  overHero = false,
  floating = false,
  visible = true,
}) {
  const [open, setOpen] = useState(false);
  const links = navigation.map(([label, href]) => (
    <a key={href} href={href} aria-current={path === href ? "page" : undefined}>
      {label}
    </a>
  ));

  const headerClass = [
    "site-header",
    overHero ? "site-header--hero" : "",
    floating ? "site-header--floating" : "",
    floating && !visible ? "is-hidden" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      {!floating && (
        <a href="#main" className="skip-link">
          Skip to content
        </a>
      )}
      <header
        className={headerClass}
        aria-hidden={floating && !visible ? "true" : undefined}
        inert={floating && !visible ? "" : undefined}
      >
        <div className="nav-shell">
          <div className="wrap navbar">
            <BrandLogo size="nav" priority />
            <nav className="desktop" aria-label="Main navigation">
              {links}
            </nav>
            <div className="nav-actions">
              <Action href="/quotation" className="nav-cta">
                <span className="nav-cta-long">GET A QUOTATION</span>
                <span className="nav-cta-short">QUOTE</span>
              </Action>
              <button
                type="button"
                className="mobile-toggle icon-btn"
                aria-label="Open navigation menu"
                aria-expanded={open}
                onClick={() => setOpen(true)}
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>
      </header>
      {open && (
        <Dialog
          label="Navigation menu"
          className="menu-dialog"
          onClose={() => setOpen(false)}
        >
          <div className="menu-box">
            <div className="menu-head">
              <BrandLogo size="menu" priority />
              <button
                type="button"
                className="icon-btn"
                aria-label="Close navigation menu"
                onClick={() => setOpen(false)}
              >
                <X size={22} />
              </button>
            </div>
            <nav aria-label="Mobile navigation">
              {links}
            </nav>
            <div className="menu-cta-wrap">
              <Action href="/quotation" className="menu-cta-btn">
                GET A QUOTATION
              </Action>
            </div>
            <div className="menu-footer">
              <a href={telephone(business.primaryPhone)}>
                <Phone size={15} aria-hidden="true" />
                {business.primaryPhone}
              </a>
              <a
                href={wa("Hello " + business.name + ", I have an enquiry.")}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={15} aria-hidden="true" />
                WhatsApp VMK
              </a>
            </div>
          </div>
        </Dialog>
      )}
    </>
  );
}

export function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const scrollToTop = (e) => {
    const heroAnchor = document.getElementById("homepage-hero");
    if (heroAnchor) {
      e.preventDefault();
      heroAnchor.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <BrandLogo size="footer" />
          <p>
            Stainless-steel fabrication workshop and architectural hardware
            sales shop in {locality}. Built to your design and measurements.
          </p>
          <div className="footer-actions">
            <Action href="/quotation">GET A QUOTATION</Action>
          </div>
        </div>

        <div className="footer-col">
          <h3 className="mono">Fabrication Works</h3>
          <ul>
            {categories.fabrication.slice(0, 7).map((c) => (
              <li key={c}>
                <a href={"/catalogue?category=" + encodeURIComponent(c)}>{c}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="mono">Sales &amp; Accessories</h3>
          <ul>
            {categories.accessory.map((c) => (
              <li key={c}>
                <a href={"/products?category=" + encodeURIComponent(c)}>{c}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="mono">Workshop &amp; Contact</h3>
          <ul>
            <li>
              <a href="/work">Completed Works Gallery</a>
            </li>
            <li>
              <a href="/about">About &amp; Gas Welding Process</a>
            </li>
            <li>
              <a href="/quotation">Get a Quotation</a>
            </li>
            <li>
              <a href={telephone(business.primaryPhone)}>
                {business.primaryPhone}
              </a>
            </li>
            <li>
              <a href={telephone(business.alternatePhone)}>
                {business.alternatePhone} (Alt)
              </a>
            </li>
            <li>
              <a
                href={wa(
                  "Hello " + business.name + ", I would like to enquire.",
                )}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp Enquiry
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="wrap footer-bottom">
        <span>
          © {new Date().getFullYear()} {business.name} — {business.descriptor}.{" "}
          {locality} – {business.postalCode}.
        </span>
        <div className="footer-bottom-links">
          <button
            type="button"
            className="footer-privacy-btn"
            onClick={() => setPrivacyOpen(true)}
          >
            Privacy &amp; Analytics
          </button>
          <a href="#top" onClick={scrollToTop} className="back-to-top">
            <span>Back to top</span>
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
      {privacyOpen && (
        <Dialog
          label="Privacy and analytics notice"
          className="privacy-dialog"
          onClose={() => setPrivacyOpen(false)}
        >
          <div className="privacy-dialog-head">
            <h2>Privacy &amp; Analytics</h2>
            <button
              type="button"
              className="icon-btn"
              aria-label="Close privacy notice"
              onClick={() => setPrivacyOpen(false)}
            >
              <X size={20} />
            </button>
          </div>
          <p>
            This website stores a temporary flag in your browser tab&apos;s{" "}
            <code>sessionStorage</code> (<code>vmk_shutter_completed_v1</code>)
            solely so the opening shutter runs only once per visit. It clears
            automatically when you close the tab.
          </p>
          <p>
            {isAnalyticsEnabled()
              ? "Anonymous usage statistics are enabled via Google Analytics 4 to understand popular pages and enquiry clicks. Names, phone numbers and enquiry descriptions are never sent to analytics."
              : "Google Analytics is currently disabled because no measurement ID is configured for this deployment."}
          </p>
          <p>
            Quotation details submitted through the form are sent only to the
            configured Formspree endpoint for {business.name} to respond to your
            enquiry, or opened in WhatsApp when you choose to message us
            directly.
          </p>
        </Dialog>
      )}
    </footer>
  );
}

export function Kicker({ children, light = false }) {
  return (
    <span className={"kicker" + (light ? " kicker--light" : "")}>
      <i aria-hidden="true" />
      {children}
    </span>
  );
}

export function Photo({
  photo,
  large = false,
  priority = false,
  fetchPriority,
  srcSetOverride,
  sizesOverride,
  ...rest
}) {
  if (!photo) return null;
  const thumbWidth = Math.min(
    photo.width || 650,
    Math.round(
      650 * Math.min(1, (photo.width || 4) / Math.max(1, photo.height || 3)),
    ),
  );
  const srcSet =
    srcSetOverride ||
    (large || !photo.small || thumbWidth === photo.width
      ? undefined
      : photo.small +
        " " +
        thumbWidth +
        "w, " +
        photo.src +
        " " +
        photo.width +
        "w");
  const sizes =
    sizesOverride ||
    (large
      ? undefined
      : "(max-width:600px) 95vw, (max-width:960px) 48vw, 34vw");
  return (
    <img
      src={large ? photo.src : photo.small || photo.src}
      srcSet={srcSet}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={photo.alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={fetchPriority}
      {...rest}
    />
  );
}

export function PageHeading({ eyebrow, title, children, action }) {
  return (
    <div className="page-intro">
      <div className="wrap page-intro-inner">
        <div>
          <Kicker light>{eyebrow}</Kicker>
          <h1>{title}</h1>
          {children && <p>{children}</p>}
        </div>
        {action && <div className="page-intro-action">{action}</div>}
      </div>
    </div>
  );
}
