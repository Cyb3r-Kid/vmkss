/**
 * Privacy-safe Google Analytics 4 utility for VMK SS STEEL.
 *
 * - Completely disabled when VITE_GA_MEASUREMENT_ID is missing or invalid.
 * - Uses send_page_view: false to prevent duplicate SPA page views.
 * - Never sends personal information (names, phone numbers, emails or message text).
 */

const GA_ID_PATTERN = /^G-[A-Z0-9]+$/i;
let initialized = false;
let lastTrackedPath = null;

export function getMeasurementId() {
  const raw = (import.meta.env.VITE_GA_MEASUREMENT_ID || "").trim();
  return GA_ID_PATTERN.test(raw) ? raw : null;
}

export function isAnalyticsEnabled() {
  return Boolean(getMeasurementId());
}

export function initAnalytics() {
  if (typeof window === "undefined" || initialized) return false;
  const id = getMeasurementId();
  if (!id) return false;

  initialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag() {
      window.dataLayer.push(arguments);
    };

  window.gtag("js", new Date());
  window.gtag("config", id, {
    send_page_view: false,
    anonymize_ip: true,
  });

  if (!document.querySelector(`script[data-vmk-ga="${id}"]`)) {
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    script.dataset.vmkGa = id;
    document.head.appendChild(script);
  }
  return true;
}

export function trackEvent(eventName, params = {}) {
  if (typeof window === "undefined") return false;
  if (!getMeasurementId()) return false;
  if (!initialized) initAnalytics();
  if (typeof window.gtag !== "function") return false;

  // Strictly block accidental PII keys
  const blocked = new Set([
    "name",
    "customer_name",
    "phone",
    "mobile",
    "email",
    "address",
    "description",
    "message",
  ]);
  const safeParams = {};
  for (const [k, v] of Object.entries(params)) {
    if (!blocked.has(k.toLowerCase()) && v !== undefined && v !== null) {
      safeParams[k] = typeof v === "string" ? v.slice(0, 100) : v;
    }
  }

  window.gtag("event", eventName, safeParams);
  return true;
}

export function trackPageView(pathname = location.pathname) {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === lastTrackedPath) return false;
  lastTrackedPath = clean;
  return trackEvent("page_view", {
    page_path: clean,
    page_title: document.title,
    page_location: location.origin + clean,
  });
}

// Helper for delegated contact link tracking without sending actual numbers
export function trackPhoneClick(line = "primary") {
  return trackEvent("phone_click", { line });
}

export function trackWhatsAppClick(source = "general", division = "") {
  return trackEvent("whatsapp_click", {
    source,
    ...(division ? { division } : {}),
  });
}
