import React from "react";
import {
  ArrowUpRight,
  Compass,
  Flame,
  Hammer,
  MapPin,
  MessageCircle,
  Phone,
  Ruler,
  ShieldCheck,
  Store,
  Wrench,
} from "lucide-react";
import { Action, Photo, Kicker, PageHeading } from "./UI";
import { Reveal, Stagger, StaggerItem } from "./Motion";
import {
  business,
  locality,
  address,
  telephone,
  mapLink,
  wa,
} from "../data/site";
import studio from "../data/studio.json";

const processSteps = [
  [
    "01",
    "Understand customer requirements",
    "Share where the piece will be installed, its intended use, and any reference sketches or designs you prefer.",
  ],
  [
    "02",
    "Discuss design & measurements",
    "We review opening dimensions, panel layouts, rail profiles, infill style and finish before fabrication begins.",
  ],
  [
    "03",
    "Material preparation",
    "Stainless-steel pipes, sheets, bars and matching hardware fittings are cut, aligned and prepared in our workshop.",
  ],
  [
    "04",
    "Gas welding & fabrication",
    "Our fabricators join and assemble the structure using gas welding as part of the workshop build process.",
  ],
  [
    "05",
    "Finishing & inspection",
    "Joints are ground and finished, surfaces are cleaned, and dimensions and alignment are checked against the agreed brief.",
  ],
  [
    "06",
    "Delivery or installation",
    "Finished work is handed over or fitted on site where delivery or installation is confirmed for your project.",
  ],
];

const reasons = [
  {
    icon: Hammer,
    title: "Own fabrication workshop",
    copy: "Gates, doors, railings and grills are fabricated in-house by VMK SS STEEL — not brokered through third parties.",
  },
  {
    icon: Store,
    title: "Sales & hardware under one roof",
    copy: "Stainless-steel handles, hinges, fittings, chains, rollers and decorative accents are sourced right from our sales shop.",
  },
  {
    icon: Ruler,
    title: "Built to your measurements",
    copy: "Every custom fabrication job starts with the actual opening size, architectural context and design preference.",
  },
  {
    icon: MessageCircle,
    title: "Direct WhatsApp quotations",
    copy: "Send your measurements, selected design reference or product enquiry directly to the workshop team with zero middlemen.",
  },
];

export function FabricationProcess({ compact = false }) {
  return (
    <section className="section dark process-section">
      <div className="wrap">
        <div className="process-header">
          <Reveal className="process-intro">
            <Kicker light>Our Fabrication Process</Kicker>
            <h2>Gas welding &amp; workshop craft.</h2>
            <p>
              Every gate, door, railing and grill moves through a clear
              six-stage workflow inside our {business.town} workshop — from
              initial discussion and measurements to gas welding, finishing and
              final inspection.
            </p>
            <p className="process-note">
              We focus on careful fitment, clean joints and surface finishing
              appropriate to each project’s material grade and environment.
            </p>
          </Reveal>
          <Reveal className="process-visual" delay={0.1}>
            <div className="process-photo-frame">
              <Photo photo={studio["process-gas-welding"]} />
            </div>
            <div className="process-caption mono">
              <Flame size={13} aria-hidden="true" />
              <span>Illustrative workshop welding process · Gas welding fabrication</span>
            </div>
          </Reveal>
        </div>

        <Stagger className={"process-grid" + (compact ? " is-compact" : "")}>
          {processSteps.map(([num, title, copy]) => (
            <StaggerItem key={num}>
              <article className="process-card">
                <span className="mono process-num">{num}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export function WhyChooseVMK() {
  return (
    <section className="section paper why-section">
      <div className="wrap">
        <Reveal className="section-heading">
          <div>
            <Kicker>Why Choose VMK</Kicker>
            <h2>
              Craftsmanship meets <em>practical supply.</em>
            </h2>
          </div>
          <p>
            A dependable local partner in {locality} for both custom
            stainless-steel fabrication and hardware sales.
          </p>
        </Reveal>
        <Stagger className="why-grid">
          {reasons.map(({ icon: Icon, title, copy }) => (
            <StaggerItem key={title}>
              <article className="why-card">
                <div className="why-icon" aria-hidden="true">
                  <Icon size={22} strokeWidth={1.6} />
                </div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export function Workshop({ preview = false }) {
  return (
    <>
      {!preview && (
        <PageHeading
          eyebrow="About VMK SS STEEL"
          title="Workshop & sales shop."
          action={<Action href="/quotation">Request a Quotation</Action>}
        >
          Independent stainless-steel fabrication and hardware sales in{" "}
          {locality}.
        </PageHeading>
      )}
      <section className="paper section about-section">
        <div className="wrap workshop-grid">
          <Reveal className="workshop-photo-wrap">
            <div className="workshop-photo">
              <Photo photo={studio["onsite-welding-gate"]} />
              <span className="mono photo-badge">
                <MapPin size={12} aria-hidden="true" />
                On-site gas welding · {business.town}
              </span>
            </div>
            <p className="photo-caption">
              VMK fabrication team completing gas-welded installation on a
              custom stainless-steel main gate.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Kicker>About VMK</Kicker>
            <h2>
              Built in our workshop.
              <br />
              <em>Supplied from our shop.</em>
            </h2>
            <p>
              <strong>
                {business.name} ({business.descriptor})
              </strong>{" "}
              operates across two clear divisions in {locality}: custom
              stainless-steel fabrication made in our own workshop, and a
              dedicated sales shop supplying stainless-steel hardware, fittings
              and accessories.
            </p>
            <p>
              Whether you are commissioning a custom main gate, staircase or
              balcony railing, window grill, or picking up handles, hinges,
              chains and rollers for an ongoing build, you speak directly with
              the workshop team.
            </p>
            <div className="about-highlights">
              <div>
                <Wrench size={18} aria-hidden="true" />
                <span>Gas welding fabrication</span>
              </div>
              <div>
                <Compass size={18} aria-hidden="true" />
                <span>Made to site measurements</span>
              </div>
              <div>
                <ShieldCheck size={18} aria-hidden="true" />
                <span>Direct owner quotations</span>
              </div>
            </div>
            <div className="actions">
              <Action href={preview ? "/about" : "/catalogue"} secondary>
                {preview ? "Explore our process" : "Browse fabrication"}
              </Action>
              <Action href="/quotation">Request a Quotation</Action>
            </div>
          </Reveal>
        </div>
      </section>
      {!preview && (
        <>
          <FabricationProcess />
          <WhyChooseVMK />
        </>
      )}
    </>
  );
}

export function ContactPanel() {
  return (
    <section className="contact-panel">
      <div className="wrap contact-panel-inner">
        <div>
          <Kicker light>Speak with VMK SS STEEL</Kicker>
          <h2>Have a gate, railing or hardware requirement?</h2>
          <p>
            Share your measurements, design reference or product list to receive
            a tailored quotation directly on WhatsApp.
          </p>
        </div>
        <div className="actions">
          <Action href="/quotation">Request a Quotation</Action>
          <Action
            secondary
            href={wa("Hello " + business.name + ", I have an enquiry.")}
            target="_blank"
            rel="noreferrer"
            icon={MessageCircle}
          >
            WhatsApp Now
          </Action>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <>
      <PageHeading
        eyebrow="Contact & Location"
        title="Speak with the workshop."
        action={<Action href="/quotation">Request a Quotation</Action>}
      >
        Call us directly, visit us in {locality}, or prepare your enquiry via
        WhatsApp.
      </PageHeading>
      <section className="paper section">
        <div className="wrap contact-grid">
          <div className="contact-visual-col">
            <Kicker>{business.descriptor}</Kicker>
            <h2>{business.name}</h2>
            <p className="contact-address">{address}</p>
            <p className="contact-note">
              Exact street landmark and opening hours are confirmed directly by
              phone or WhatsApp before your visit.
            </p>
            <div className="contact-photo">
              <Photo photo={studio["hero-architectural"]} />
            </div>
          </div>
          <div className="contact-list">
            {[
              [
                Phone,
                "Primary Phone & WhatsApp",
                business.primaryPhone,
                telephone(business.primaryPhone),
              ],
              [
                Phone,
                "Alternate Phone",
                business.alternatePhone,
                telephone(business.alternatePhone),
              ],
              [
                MessageCircle,
                "WhatsApp Enquiry",
                "Chat with " + business.name,
                wa("Hello " + business.name + ", I have an enquiry."),
              ],
              [
                MapPin,
                business.mapsUrl ? "Workshop Directions" : "Search on Google Maps",
                address,
                mapLink,
              ],
            ].map(([Icon, label, value, href]) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
              >
                <span className="contact-icon" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <div>
                  <small className="mono">{label}</small>
                  <strong>{value}</strong>
                </div>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            ))}
            <div className="contact-cta-row">
              <Action href="/quotation">Request a Quotation</Action>
              <Action href="/catalogue" secondary>
                Browse Catalogue
              </Action>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
