import React, { useRef, useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
  MessageCircle,
  ClipboardList,
  Phone,
  Upload,
} from "lucide-react";
import { PageHeading, Kicker, Photo } from "./UI";
import { business, telephone, wa } from "../data/site";
import { published } from "../data/products";
import { categories } from "../data/categories";

const types = {
  fabrication: "Custom fabrication",
  accessory: "SS products & accessories",
  general: "General enquiry",
};

const initial = published.find(
  (p) => p.id === new URLSearchParams(location.search).get("item"),
);

const initialForm = {
  name: "",
  mobile: "",
  city: "",
  type: initial?.type || "fabrication",
  category: initial?.category || "",
  item: initial?.id || "",
  description: "",
  quantity: "",
  measurements: "",
  material: "",
  installation: "",
  design: "",
  extra: "",
  preferred: "WhatsApp",
  reference: "",
};

export function Quotation() {
  const [form, setForm] = useState(initialForm);
  const [review, setReview] = useState(false);
  const [opened, setOpened] = useState(false);
  const heading = useRef(null);
  const editForm = useRef(null);

  const selected = published.find((p) => p.id === form.item);
  const fab = form.type === "fabrication";
  const general = form.type === "general";

  const change = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const updateType = (type) =>
    setForm((f) => ({
      ...initialForm,
      type,
      name: f.name,
      mobile: f.mobile,
      city: f.city,
      preferred: f.preferred,
      item: "",
      category: "",
    }));

  function textField(label, key, options = {}) {
    const {
      wide = false,
      multiline = false,
      required = false,
      ...attrs
    } = options;
    const Tag = multiline ? "textarea" : "input";
    return (
      <label className={wide ? "full" : ""}>
        <span>
          {label}
          {required ? " *" : ""}
        </span>
        <Tag
          {...attrs}
          required={required}
          value={form[key]}
          onChange={(e) => {
            e.target.setCustomValidity("");
            change(key, e.target.value);
          }}
        />
      </label>
    );
  }

  const rows = [
    ["Customer name", form.name],
    ["Phone number", form.mobile],
    ["Location", form.city],
    ["Enquiry category", types[form.type]],
    ["Work / product group", form.category],
    ["Selected product / project", selected?.name],
    ["Description", form.description],
    ["Quantity", form.quantity],
    ["Measurements / size", form.measurements],
    ["Material / grade (optional)", form.material],
    ["Installation location", form.installation],
    ["Design details", form.design],
    ["Additional requirements", form.extra],
    ["Preferred contact", form.preferred],
    ["Reference image (attach manually in WhatsApp)", form.reference],
  ].filter(([, v]) => v?.trim());

  const message =
    "Hello " +
    business.name +
    " — " +
    business.descriptor +
    ",\n\nI would like to request a quotation.\n\n" +
    rows.map(([k, v]) => k + ": " + v.trim()).join("\n") +
    "\n\nPlease share the details and quotation. Thank you.";

  function prepare(e) {
    e.preventDefault();
    const phone = e.currentTarget.elements.namedItem("mobile");
    if (
      !/^(?:\d{10}|\+[1-9]\d{7,14}|91\d{10})$/.test(
        form.mobile.replace(/[\s()-]/g, ""),
      )
    ) {
      phone.setCustomValidity(
        "Enter a valid 10-digit mobile number or include an international calling code.",
      );
      phone.reportValidity();
      return;
    }
    for (const input of e.currentTarget.querySelectorAll("[required]")) {
      if (!input.value.trim()) {
        input.setCustomValidity("Please complete this field.");
        input.reportValidity();
        return;
      }
    }
    setReview(true);
    setOpened(false);
    requestAnimationFrame(() => heading.current?.focus());
  }

  return (
    <>
      <PageHeading
        eyebrow="Quotation & Enquiries"
        title="Request a quotation."
      >
        Tell us what you need — custom fabrication or stainless-steel
        accessories. Review your enquiry summary and send it straight to{" "}
        {business.name} on WhatsApp.
      </PageHeading>
      <section className="paper section quote-section">
        <div className="wrap quotation-layout">
          <aside className="quote-aside">
            <Kicker>Enquiry Summary</Kicker>
            <h2>{types[form.type]}</h2>
            {selected && (
              <div className="quote-selected">
                <Photo photo={selected.images[0]} />
                <strong>{selected.name}</strong>
                <span className="mono">{selected.category}</span>
              </div>
            )}
            <p>
              {fab
                ? "Approximate dimensions, installation location and design preferences help our workshop prepare a clear estimate."
                : general
                  ? "Share your question and let us know whether you prefer a WhatsApp reply or phone call."
                  : "Include required size, finish preference and quantity so our sales shop can check availability and current pricing."}
            </p>
            <div className="quote-contacts">
              <a href={telephone(business.primaryPhone)}>
                <Phone size={15} aria-hidden="true" />
                <span>{business.primaryPhone} (Primary / WhatsApp)</span>
              </a>
              <a href={telephone(business.alternatePhone)}>
                <Phone size={15} aria-hidden="true" />
                <span>{business.alternatePhone} (Alternate)</span>
              </a>
            </div>
          </aside>

          <div>
            <form
              ref={editForm}
              hidden={review}
              className="quote-form"
              onSubmit={prepare}
            >
              <h2>Project or product details</h2>
              <p className="form-note">Fields marked * are required.</p>
              <div className="field-grid">
                <label className="full">
                  <span>Enquiry category *</span>
                  <select
                    value={form.type}
                    onChange={(e) => updateType(e.target.value)}
                  >
                    {Object.entries(types).map(([k, v]) => (
                      <option key={k} value={k}>
                        {v}
                      </option>
                    ))}
                  </select>
                </label>

                {!general && (
                  <>
                    <label>
                      <span>Fabrication or accessory group</span>
                      <select
                        value={form.category}
                        onChange={(e) =>
                          setForm((f) => ({
                            ...f,
                            category: e.target.value,
                            item: "",
                          }))
                        }
                      >
                        <option value="">Choose a category</option>
                        {categories[form.type].map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                    </label>
                    <label>
                      <span>Selected product / project</span>
                      <select
                        value={form.item}
                        onChange={(e) => {
                          const p = published.find(
                            (x) => x.id === e.target.value,
                          );
                          setForm((f) => ({
                            ...f,
                            item: p?.id || "",
                            category: p?.category || f.category,
                          }));
                        }}
                      >
                        <option value="">No specific item selected</option>
                        {published
                          .filter(
                            (p) =>
                              p.type === form.type &&
                              (!form.category || p.category === form.category),
                          )
                          .map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.name}
                            </option>
                          ))}
                      </select>
                    </label>
                  </>
                )}

                {textField("Describe your requirement", "description", {
                  wide: true,
                  multiline: true,
                  required: true,
                  rows: 3,
                  maxLength: 1200,
                  placeholder: fab
                    ? "e.g. Custom sliding main gate with horizontal steel slats..."
                    : general
                      ? "How can we help you?"
                      : "e.g. Brushed stainless-steel pull handles or link chain...",
                })}

                {!general && (
                  <>
                    {textField("Quantity", "quantity", {
                      type: "number",
                      min: 1,
                      step: 1,
                      placeholder: "e.g. 1",
                    })}
                    {textField(
                      fab ? "Measurements (approximate)" : "Measurements / size",
                      "measurements",
                      { placeholder: "Include units, e.g. 10 ft × 6 ft" },
                    )}
                    {textField("Material / grade (optional)", "material", {
                      wide: !fab,
                      placeholder: "Leave blank if unsure",
                    })}
                    {fab && (
                      <>
                        {textField("Installation location", "installation", {
                          placeholder: "e.g. Front entrance, 1st floor balcony",
                        })}
                        {textField("Design details", "design", {
                          wide: true,
                          placeholder:
                            "Pattern, wood-tone inset, glass panel, polished or matte finish...",
                        })}
                      </>
                    )}
                    <label className="full">
                      <span>
                        <Upload
                          size={13}
                          style={{ verticalAlign: "middle", marginRight: 6 }}
                          aria-hidden="true"
                        />
                        Reference image (optional)
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          change("reference", e.target.files[0]?.name || "")
                        }
                      />
                      <small>
                        Note: browsers cannot auto-attach files to WhatsApp
                        links. Selecting a file records its name in your summary
                        so you can attach it manually when WhatsApp opens.
                      </small>
                    </label>
                  </>
                )}

                {textField("Additional requirements", "extra", {
                  wide: true,
                  multiline: true,
                  rows: 2,
                  maxLength: 1200,
                  placeholder: "Preferred timeline, site access, delivery notes...",
                })}
              </div>

              <h2>Your contact details</h2>
              <div className="field-grid">
                {textField("Customer name", "name", {
                  required: true,
                  autoComplete: "name",
                })}
                {textField("Phone number", "mobile", {
                  required: true,
                  type: "tel",
                  name: "mobile",
                  autoComplete: "tel",
                  placeholder: "+91 ...",
                })}
                {textField("Location / city", "city", {
                  required: true,
                  autoComplete: "address-level2",
                  placeholder: "e.g. Ulundurpet",
                })}
                <label>
                  <span>Preferred contact</span>
                  <select
                    value={form.preferred}
                    onChange={(e) => change("preferred", e.target.value)}
                  >
                    <option>WhatsApp</option>
                    <option>Phone call</option>
                  </select>
                </label>
              </div>

              <button className="action primary" type="submit">
                <span>Review enquiry summary</span>
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </form>

            {review && (
              <div className="summary">
                <ClipboardList size={28} aria-hidden="true" />
                <h2 tabIndex="-1" ref={heading}>
                  Review your enquiry
                </h2>
                <p>
                  Confirm your details below, then open WhatsApp to send your
                  pre-filled quotation request to {business.primaryPhone}.
                </p>
                <dl>
                  {rows.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                {form.reference && (
                  <p className="summary-reminder">
                    Remember to attach <strong>{form.reference}</strong>{" "}
                    manually inside the WhatsApp chat before sending — it is not
                    uploaded automatically.
                  </p>
                )}
                <div className="actions">
                  <a
                    className="action primary"
                    href={wa(message)}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setOpened(true)}
                  >
                    <span>Send via WhatsApp</span>
                    <MessageCircle size={17} aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    className="action secondary"
                    onClick={() => {
                      setReview(false);
                      requestAnimationFrame(() =>
                        editForm.current?.querySelector("select")?.focus(),
                      );
                    }}
                  >
                    <ArrowLeft size={16} aria-hidden="true" />
                    <span>Edit enquiry</span>
                  </button>
                </div>
                {opened && (
                  <p className="summary-status" role="status">
                    WhatsApp opened with your prepared message. Press Send in
                    WhatsApp to deliver it to {business.name}.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
