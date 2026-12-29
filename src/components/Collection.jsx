import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Search,
  X,
} from "lucide-react";
import {
  accessories,
  fabricationCatalogue,
  work,
  priceLabel,
} from "../data/products";
import { categories } from "../data/categories";
import { business, wa, quoteLink } from "../data/site";
import { trackEvent } from "../services/analytics";
import { Action, Dialog, Kicker, PageHeading, Photo } from "./UI";
import { Reveal } from "./Motion";

function Detail({ item, setItem, close }) {
  const [index, setIndex] = useState(0);
  const pool = item.type === "fabrication" ? fabricationCatalogue : accessories;
  const related = pool
    .filter((p) => p.id !== item.id)
    .sort(
      (a, b) =>
        Number(b.category === item.category) -
        Number(a.category === item.category),
    )
    .slice(0, 3);
  const specs = Object.entries(item.specifications || {});
  const isFab = item.type === "fabrication";

  return (
    <Dialog label={item.name} onClose={close} className="detail-dialog">
      <div className="detail-content">
        <button
          type="button"
          className="icon-btn close"
          onClick={close}
          aria-label="Close details"
        >
          <X size={20} />
        </button>
        <div className="detail-image">
          <Photo photo={item.images[index] || item.images[0]} large priority />
          {item.images.length > 1 && (
            <div className="thumbs" aria-label="Additional views">
              {item.images.map((photo, i) => (
                <button
                  type="button"
                  key={photo.src}
                  aria-label={"Show photo " + (i + 1)}
                  aria-pressed={index === i}
                  onClick={() => setIndex(i)}
                >
                  <Photo photo={photo} />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="detail-copy">
          <Kicker>{item.category}</Kicker>
          <h2>{item.name}</h2>
          <p>{item.description}</p>
          <dl>
            <div>
              <dt>{isFab ? "Build type" : "Division"}</dt>
              <dd>
                {isFab
                  ? "Custom made in VMK workshop"
                  : "Sales shop · SS products & accessories"}
              </dd>
            </div>
            <div>
              <dt>{isFab ? "Pricing" : "Price"}</dt>
              <dd>{priceLabel(item)}</dd>
            </div>
            {specs.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <p className="detail-note">
            {isFab
              ? "Dimensions, pattern, finish and installation details are discussed directly based on your site measurements."
              : "Size, material grade, finish and availability are confirmed directly by our shop when you enquire."}
          </p>
          <div className="actions">
            <Action href={quoteLink(item)}>Request a Quotation</Action>
            <a
              className="text-link"
              href={wa(
                "Hello " +
                  business.name +
                  ", please share details and " +
                  (isFab ? "quotation" : "price") +
                  " for " +
                  item.name +
                  ".",
              )}
              target="_blank"
              rel="noreferrer"
            >
              Ask on WhatsApp <ArrowUpRight size={15} />
            </a>
          </div>
          {related.length > 0 && (
            <div className="related">
              <h3>
                Related {isFab ? "fabrication designs" : "products"}
              </h3>
              {related.map((p) => (
                <button
                  type="button"
                  key={p.id}
                  onClick={() => {
                    setIndex(0);
                    setItem(p);
                  }}
                >
                  <span>{p.name}</span>
                  <ArrowRight size={15} />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </Dialog>
  );
}

function ProductCard({ item, onDetail }) {
  const isFab = item.type === "fabrication";
  const specs = Object.entries(item.specifications || {});
  return (
    <article className="product-card">
      <button
        type="button"
        className="card-photo"
        onClick={() => onDetail(item)}
        aria-label={"View details for " + item.name}
      >
        <Photo photo={item.images[0]} />
        <span className="photo-arrow" aria-hidden="true">
          <ArrowUpRight size={17} />
        </span>
      </button>
      <div className="card-body">
        <span className="mono card-cat">{item.category}</span>
        <h3>
          <button type="button" onClick={() => onDetail(item)}>
            {item.name}
          </button>
        </h3>
        <p>{item.description}</p>
        {specs.length > 0 && (
          <div className="card-specs">
            {specs.slice(0, 2).map(([k, v]) => (
              <span key={k}>
                {k}: {v}
              </span>
            ))}
          </div>
        )}
        <div className="card-footer">
          <strong className="card-price">
            {isFab ? "Custom quotation" : priceLabel(item)}
          </strong>
          <div className="card-links">
            <button type="button" onClick={() => onDetail(item)}>
              <span>View details</span>
              <ArrowRight size={14} />
            </button>
            <a href={quoteLink(item)}>
              <span>{isFab ? "Request a Quotation" : "Get quotation"}</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export function Catalogue({ type }) {
  const isWork = type === "fabrication";
  const initialCat = useMemo(() => {
    const param = new URLSearchParams(location.search).get("category");
    return param && categories[type].includes(param) ? param : "All categories";
  }, [type]);

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(initialCat);
  const [sort, setSort] = useState("Featured");
  const [limit, setLimit] = useState(12);
  const [item, setItem] = useState(null);

  const all = isWork ? fabricationCatalogue : accessories;
  const filtered = all.filter(
    (p) =>
      (category === "All categories" || category === p.category) &&
      (p.name + " " + p.category + " " + p.description)
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  if (sort !== "Featured") {
    filtered.sort(
      (a, b) => a.name.localeCompare(b.name) * (sort === "Name A–Z" ? 1 : -1),
    );
  }

  const reset = () => {
    setQuery("");
    setCategory("All categories");
    setLimit(12);
    setSort("Featured");
  };

  return (
    <>
      <PageHeading
        eyebrow={isWork ? "Division A · Own Workshop" : "Division B · Sales Shop"}
        title={isWork ? "Custom fabrication." : "SS products & accessories."}
        action={<Action href="/quotation">Request a Quotation</Action>}
      >
        {isWork
          ? "Explore gates, doors, balcony and staircase railings, handrails and custom grills crafted in our own workshop. Every build is quoted to your dimensions."
          : "Browse stainless-steel handles, door fittings, hardware, chains, rollers, furniture accessories and decorative steel fittings. Request current pricing and sizing directly from our shop."}
      </PageHeading>
      <section className="paper collection">
        <div className="wrap">
          <nav className="type-tabs" aria-label="Business divisions">
            <a href="/catalogue" aria-current={isWork ? "page" : undefined}>
              <span>01</span> Fabrication Works
            </a>
            <a href="/products" aria-current={!isWork ? "page" : undefined}>
              <span>02</span> Products &amp; Accessories
            </a>
          </nav>

          <div
            className="category-pills"
            role="group"
            aria-label="Filter by category"
          >
            {["All categories", ...categories[type]].map((c) => (
              <button
                type="button"
                key={c}
                aria-pressed={category === c}
                onClick={() => {
                  setCategory(c);
                  setLimit(12);
                  trackEvent("category_select", { division: type, category: c });
                }}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="tools">
            <label className="search">
              <span>Search {isWork ? "fabrication designs" : "products"}</span>
              <div>
                <Search size={17} aria-hidden="true" />
                <input
                  type="search"
                  placeholder={
                    isWork
                      ? "Search gates, doors, railings, grills..."
                      : "Search handles, hinges, chains, rollers..."
                  }
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setLimit(12);
                  }}
                />
              </div>
            </label>
            <label>
              Category
              <select
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setLimit(12);
                }}
              >
                {["All categories", ...categories[type]].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            <label>
              Sort by
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                {["Featured", "Name A–Z", "Name Z–A"].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="result-count mono" aria-live="polite">
            Showing {Math.min(limit, filtered.length)} of {filtered.length}{" "}
            {isWork ? "design" : "product"}
            {filtered.length === 1 ? "" : "s"}
            {category !== "All categories" ? ` · ${category}` : ""}
          </div>

          {filtered.length ? (
            <>
              <div className="product-grid">
                {filtered.slice(0, limit).map((p) => (
                  <ProductCard
                    item={p}
                    onDetail={(selected) => {
                      setItem(selected);
                      trackEvent("product_view", {
                        division: selected.type,
                        category: selected.category,
                        item_id: selected.id,
                      });
                    }}
                    key={p.id}
                  />
                ))}
              </div>
              {limit < filtered.length && (
                <button
                  type="button"
                  className="load-more action secondary"
                  onClick={() => setLimit(limit + 12)}
                >
                  <span>
                    Show more {isWork ? "designs" : "products"} (
                    {filtered.length - limit} remaining)
                  </span>
                  <ArrowRight size={16} />
                </button>
              )}
            </>
          ) : (
            <div className="empty">
              <Search size={28} aria-hidden="true" />
              <h2>No matching items</h2>
              <p>
                Try clearing your search or choosing another category. You can
                also enquire directly about custom specifications.
              </p>
              <div className="actions" style={{ justifyContent: "center" }}>
                <button
                  type="button"
                  className="action secondary"
                  onClick={reset}
                >
                  Clear filters
                </button>
                <Action href="/quotation">Request a Quotation</Action>
              </div>
            </div>
          )}

          {item && (
            <Detail
              key={item.id}
              item={item}
              setItem={setItem}
              close={() => setItem(null)}
            />
          )}
        </div>
      </section>
    </>
  );
}

export function Gallery({ preview = false }) {
  const [category, setCategory] = useState("All work");
  const [limit, setLimit] = useState(preview ? 6 : 12);
  const [index, setIndex] = useState(null);

  const categoriesPresent = useMemo(
    () => ["All work", ...new Set(work.map((p) => p.category))],
    [],
  );

  const list = preview
    ? work.filter((p) => p.featured).slice(0, 6)
    : work.filter((p) => category === "All work" || p.category === category);

  const item = index === null ? null : list[index];
  const move = (step) =>
    setIndex((i) => (i + step + list.length) % list.length);

  return (
    <>
      {!preview && (
        <PageHeading
          eyebrow="Completed Projects"
          title="Our fabrication work."
          action={<Action href="/quotation">Request a Quotation</Action>}
        >
          Photographed gates, doors, balcony railings, window grills and custom
          works completed for homes and properties. Separate from our sales
          accessories catalogue.
        </PageHeading>
      )}
      <section
        className={"gallery-section section " + (preview ? "dark" : "paper")}
      >
        <div className="wrap">
          {preview ? (
            <Reveal className="section-heading">
              <div>
                <Kicker light>Completed Works Gallery</Kicker>
                <h2>Built in our workshop.</h2>
              </div>
              <div className="section-heading-aside">
                <p>
                  Selected on-site photographs of gates, doors, railings and
                  grills fabricated by VMK SS STEEL.
                </p>
                <Action href="/work" secondary>
                  View all {work.length} projects
                </Action>
              </div>
            </Reveal>
          ) : (
            <>
              <div
                className="filter-row"
                role="group"
                aria-label="Filter project gallery"
              >
                {categoriesPresent.map((c) => {
                  const count =
                    c === "All work"
                      ? work.length
                      : work.filter((p) => p.category === c).length;
                  return (
                    <button
                      type="button"
                      key={c}
                      aria-pressed={c === category}
                      onClick={() => {
                        setCategory(c);
                        setLimit(12);
                        trackEvent("category_select", {
                          division: "completed_work",
                          category: c,
                        });
                      }}
                    >
                      {c} <span className="pill-count">{count}</span>
                    </button>
                  );
                })}
              </div>
              <div className="result-count mono" aria-live="polite">
                {list.length} completed project{list.length === 1 ? "" : "s"}
                {category !== "All work" ? ` · ${category}` : ""}
              </div>
            </>
          )}

          <div
            className={
              "gallery-grid " + (preview ? "preview-mosaic" : "editorial-grid")
            }
          >
            {list.slice(0, limit).map((p, i) => (
              <button
                type="button"
                className={
                  "project " +
                  (preview && i === 0
                    ? "project--hero"
                    : preview && i === 3
                      ? "project--wide"
                      : "")
                }
                key={p.id}
                onClick={() => setIndex(i)}
              >
                <div className="project-photo">
                  <Photo photo={p.images[0]} />
                  <span className="photo-arrow" aria-hidden="true">
                    <Maximize2 size={15} />
                  </span>
                </div>
                <div className="project-meta">
                  <span className="mono">{p.category}</span>
                  <h3>{p.name}</h3>
                </div>
              </button>
            ))}
          </div>

          {!preview && limit < list.length && (
            <button
              type="button"
              className="action secondary load-more"
              onClick={() => setLimit(limit + 12)}
            >
              <span>
                Show more work ({list.length - limit} remaining)
              </span>
              <ArrowRight size={16} />
            </button>
          )}
        </div>
      </section>

      {item && (
        <Dialog
          label="Completed project viewer"
          className="lightbox"
          onClose={() => setIndex(null)}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") move(-1);
            if (e.key === "ArrowRight") move(1);
          }}
        >
          <div className="lightbox-inner">
            <div className="lightbox-tools">
              <span className="mono">
                {index + 1} / {list.length} · {item.category}
              </span>
              <button
                type="button"
                className="icon-btn"
                aria-label="Close gallery viewer"
                onClick={() => setIndex(null)}
              >
                <X size={20} />
              </button>
            </div>
            <div className="lightbox-photo">
              <Photo key={item.id} photo={item.images[0]} priority large />
              <button
                type="button"
                aria-label="Previous project"
                className="icon-btn prev"
                onClick={() => move(-1)}
              >
                <ChevronLeft size={24} />
              </button>
              <button
                type="button"
                aria-label="Next project"
                className="icon-btn next"
                onClick={() => move(1)}
              >
                <ChevronRight size={24} />
              </button>
            </div>
            <div className="lightbox-caption">
              <div aria-live="polite">
                <span className="mono">{item.category}</span>
                <h2>{item.name}</h2>
              </div>
              <Action href={quoteLink(item)}>Enquire about similar work</Action>
            </div>
          </div>
        </Dialog>
      )}
    </>
  );
}
