import React, { useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { BrandLogo, Photo } from "./UI";
import { business, locality, telephone, wa } from "../data/site";
import { published } from "../data/products";
import { categories } from "../data/categories";
import studio from "../data/studio.json";
import {
  buildEnquiryWhatsAppMessage,
  submitEnquiry,
} from "../services/enquiry";
import { trackEvent } from "../services/analytics";

const ENQUIRY_TYPES = {
  fabrication: "Custom Fabrication",
  accessory: "SS Products & Accessories",
  general: "General Enquiry",
};

const QUICK_SUGGESTIONS = {
  fabrication: categories.fabrication,
  accessory: categories.accessory,
  general: [
    "Workshop consultation",
    "Site visit enquiry",
    "Bulk order enquiry",
    "General question",
  ],
};

export function Quotation() {
  const preselected = useMemo(() => {
    const id = new URLSearchParams(location.search).get("item");
    return published.find((p) => p.id === id) || null;
  }, []);

  const [form, setForm] = useState({
    name: "",
    mobile: "",
    enquiryType: preselected?.type || "fabrication",
    requirement: preselected?.name || "",
    description: "",
    size: "",
    quantity: "",
    honeypot: "",
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const statusRef = useRef(null);
  const startedRef = useRef(false);

  const isFab = form.enquiryType === "fabrication";
  const isAcc = form.enquiryType === "accessory";
  const enquiryTypeLabel = ENQUIRY_TYPES[form.enquiryType];

  const whatsAppHref = wa(
    buildEnquiryWhatsAppMessage({
      ...form,
      enquiryTypeLabel,
    }),
  );

  const update = (key, value) => {
    if (!startedRef.current) {
      startedRef.current = true;
      trackEvent("quotation_start", { enquiry_type: form.enquiryType });
    }
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
    if (result && result.status !== "sent") {
      setResult(null);
    }
  };

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    const cleanedMobile = form.mobile.replace(/[\s()-]/g, "");
    if (!cleanedMobile) {
      next.mobile = "Please enter your mobile number.";
    } else if (!/^(?:\d{10}|\+[1-9]\d{7,14}|91\d{10})$/.test(cleanedMobile)) {
      next.mobile = "Enter a valid 10-digit mobile number (or include +91).";
    }
    if (!form.requirement.trim()) {
      next.requirement = "Please tell us which product or work you need.";
    }
    if (!form.description.trim()) {
      next.description = "Please add a short description of your requirement.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (submitting || result?.status === "sent") return;
    if (!validate()) return;

    setSubmitting(true);
    setResult(null);

    const outcome = await submitEnquiry({
      ...form,
      enquiryTypeLabel,
    });

    setSubmitting(false);
    setResult(outcome);
    if (outcome.status === "sent") {
      trackEvent("quotation_submit_success", { enquiry_type: form.enquiryType });
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  function resetForm() {
    setForm({
      name: "",
      mobile: "",
      enquiryType: "fabrication",
      requirement: "",
      description: "",
      size: "",
      quantity: "",
      honeypot: "",
    });
    setErrors({});
    setResult(null);
  }

  return (
    <section className="quote-page dark">
      <div className="wrap quote-split">
        {/* Left column — visual, brand identity & direct contact */}
        <aside className="quote-info">
          <div className="quote-visual">
            <Photo
              photo={preselected?.images[0] || studio["cat-custom-fabrication"]}
              large
              priority
            />
            <div className="quote-visual-shade" aria-hidden="true" />
          </div>

          <div className="quote-info-body">
            <div className="quote-brand-row">
              <BrandLogo size="footer" asLink={false} />
              <div>
                <strong>{business.name}</strong>
                <span>{business.descriptor}</span>
                <small>{locality} – {business.postalCode}</small>
              </div>
            </div>

            <p className="quote-info-copy">
              Speak directly with our fabrication workshop and sales shop for
              custom gates, railings, doors, grills, or stainless-steel
              accessories.
            </p>

            <div className="quote-direct-links">
              <a href={telephone(business.primaryPhone)}>
                <Phone size={17} aria-hidden="true" />
                <div>
                  <small className="mono">Primary / WhatsApp</small>
                  <strong>{business.primaryPhone}</strong>
                </div>
              </a>
              <a href={telephone(business.alternatePhone)}>
                <Phone size={17} aria-hidden="true" />
                <div>
                  <small className="mono">Alternate Phone</small>
                  <strong>{business.alternatePhone}</strong>
                </div>
              </a>
              <a
                href={wa(`Hello ${business.name}, I would like a quotation.`)}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={17} aria-hidden="true" />
                <div>
                  <small className="mono">Direct Chat</small>
                  <strong>Message on WhatsApp</strong>
                </div>
              </a>
            </div>
          </div>
        </aside>

        {/* Right column — simplified premium quotation form (first on mobile) */}
        <div className="quote-card-col">
          <div className="quote-card-head">
            <h1>LET&apos;S BUILD SOMETHING IN STEEL.</h1>
            <p>
              Tell us what you need. Our team will help you with your
              requirements and quotation.
            </p>
          </div>

          <div className="quote-card paper">
            {result?.status === "sent" ? (
              <div className="quote-success" role="status" tabIndex="-1" ref={statusRef}>
                <CheckCircle2 size={38} aria-hidden="true" />
                <h2>Enquiry sent.</h2>
                <p>{result.message}</p>
                <div className="quote-next-box">
                  <span className="mono">What happens next</span>
                  <p>
                    Our workshop reviews your details and reaches out to{" "}
                    <strong>{form.mobile}</strong>. If you have a site photo or
                    sketch, you can share it directly on WhatsApp below.
                  </p>
                </div>
                <div className="actions">
                  <a
                    className="action primary"
                    href={whatsAppHref}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle size={16} aria-hidden="true" />
                    <span>Also chat on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    className="action secondary"
                    onClick={resetForm}
                  >
                    Send another enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                className="simple-quote-form"
                onSubmit={handleSubmit}
                noValidate
              >
                {/* Honeypot spam trap */}
                <input
                  type="text"
                  name="_gotcha"
                  value={form.honeypot}
                  onChange={(e) => update("honeypot", e.target.value)}
                  tabIndex="-1"
                  autoComplete="off"
                  className="sr-only"
                  aria-hidden="true"
                />

                <div className="sq-row">
                  <div className="sq-field">
                    <label htmlFor="q-name">
                      Customer name <span className="req">*</span>
                    </label>
                    <input
                      id="q-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your full name"
                      value={form.name}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "err-name" : undefined}
                      onChange={(e) => update("name", e.target.value)}
                      required
                    />
                    {errors.name && (
                      <span id="err-name" className="sq-error" role="alert">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="sq-field">
                    <label htmlFor="q-mobile">
                      Mobile number <span className="req">*</span>
                    </label>
                    <input
                      id="q-mobile"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+91 98765 43210"
                      value={form.mobile}
                      aria-invalid={Boolean(errors.mobile)}
                      aria-describedby={errors.mobile ? "err-mobile" : undefined}
                      onChange={(e) => update("mobile", e.target.value)}
                      required
                    />
                    {errors.mobile && (
                      <span id="err-mobile" className="sq-error" role="alert">
                        {errors.mobile}
                      </span>
                    )}
                  </div>
                </div>

                <div className="sq-field">
                  <label htmlFor="q-type">
                    Enquiry type <span className="req">*</span>
                  </label>
                  <select
                    id="q-type"
                    value={form.enquiryType}
                    onChange={(e) => update("enquiryType", e.target.value)}
                  >
                    {Object.entries(ENQUIRY_TYPES).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sq-field">
                  <label htmlFor="q-req">
                    Product or fabrication requirement{" "}
                    <span className="req">*</span>
                  </label>
                  <input
                    id="q-req"
                    type="text"
                    list="vmk-req-suggestions"
                    placeholder={
                      isFab
                        ? "e.g. Stainless-steel main gate, balcony railing"
                        : isAcc
                          ? "e.g. Door pull handles, link chain, roller wheels"
                          : "e.g. Pricing query or workshop consultation"
                    }
                    value={form.requirement}
                    aria-invalid={Boolean(errors.requirement)}
                    aria-describedby={
                      errors.requirement ? "err-requirement" : undefined
                    }
                    onChange={(e) => update("requirement", e.target.value)}
                    required
                  />
                  <datalist id="vmk-req-suggestions">
                    {QUICK_SUGGESTIONS[form.enquiryType].map((opt) => (
                      <option key={opt} value={opt} />
                    ))}
                  </datalist>
                  {errors.requirement && (
                    <span id="err-requirement" className="sq-error" role="alert">
                      {errors.requirement}
                    </span>
                  )}
                </div>

                {isFab && (
                  <div className="sq-field">
                    <label htmlFor="q-size">
                      Approximate size or measurement{" "}
                      <span className="opt">(optional)</span>
                    </label>
                    <input
                      id="q-size"
                      type="text"
                      placeholder="e.g. 10 ft × 6 ft"
                      value={form.size}
                      onChange={(e) => update("size", e.target.value)}
                    />
                  </div>
                )}

                {isAcc && (
                  <div className="sq-field">
                    <label htmlFor="q-qty">
                      Quantity <span className="opt">(optional)</span>
                    </label>
                    <input
                      id="q-qty"
                      type="text"
                      inputMode="numeric"
                      placeholder="e.g. 4 pairs or 10 metres"
                      value={form.quantity}
                      onChange={(e) => update("quantity", e.target.value)}
                    />
                  </div>
                )}

                <div className="sq-field">
                  <label htmlFor="q-desc">
                    Short description <span className="req">*</span>
                  </label>
                  <textarea
                    id="q-desc"
                    rows={4}
                    maxLength={1200}
                    placeholder="Briefly describe your design preference, finish, or question. Reference photos can be shared directly on WhatsApp."
                    value={form.description}
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={
                      errors.description ? "err-description" : undefined
                    }
                    onChange={(e) => update("description", e.target.value)}
                    required
                  />
                  {errors.description && (
                    <span id="err-description" className="sq-error" role="alert">
                      {errors.description}
                    </span>
                  )}
                </div>

                {result && (result.status === "error" || result.status === "unconfigured") && (
                  <div
                    className={
                      "quote-alert " +
                      (result.status === "error" ? "is-error" : "is-info")
                    }
                    role="alert"
                    tabIndex="-1"
                    ref={statusRef}
                  >
                    <AlertCircle size={19} aria-hidden="true" />
                    <div>
                      <strong>
                        {result.status === "error"
                          ? "Submission could not be completed"
                          : "Direct WhatsApp submission available"}
                      </strong>
                      <p>{result.message}</p>
                      <a
                        className="action primary quote-fallback-wa"
                        href={whatsAppHref}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <MessageCircle size={16} aria-hidden="true" />
                        <span>Send pre-filled enquiry on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                )}

                <div className="sq-actions">
                  <button
                    type="submit"
                    className="action primary sq-submit"
                    disabled={submitting}
                  >
                    {submitting ? (
                      <>
                        <Loader2 size={16} className="spin" aria-hidden="true" />
                        <span>SENDING...</span>
                      </>
                    ) : (
                      <>
                        <span>SEND ENQUIRY</span>
                        <Send size={15} aria-hidden="true" />
                      </>
                    )}
                  </button>

                  <a
                    className="action secondary sq-wa-btn"
                    href={whatsAppHref}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle size={16} aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>
                </div>
                <p className="sq-note">
                  Have a reference image? You can share photos directly in our
                  WhatsApp chat anytime.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
