import { business } from "../data/site";

export const getFormspreeEndpoint = () => {
  const raw = (import.meta.env.VITE_FORMSPREE_ENDPOINT || "").trim();
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:") return null;
    return parsed.toString();
  } catch {
    return null;
  }
};

export function buildEnquiryWhatsAppMessage(payload) {
  const lines = [
    ["Name", payload.name],
    ["Mobile", payload.mobile],
    ["Enquiry type", payload.enquiryTypeLabel],
    ["Requirement", payload.requirement],
    ["Description", payload.description],
  ];

  if (payload.enquiryType === "fabrication" && payload.size?.trim()) {
    lines.push(["Approximate size", payload.size.trim()]);
  }
  if (payload.enquiryType === "accessory" && payload.quantity?.trim()) {
    lines.push(["Quantity", payload.quantity.trim()]);
  }

  return (
    `Hello ${business.name} — ${business.descriptor},\n\n` +
    `I would like to request a quotation.\n\n` +
    lines.map(([label, value]) => `${label}: ${value.trim()}`).join("\n") +
    `\n\nPlease contact me with details and quotation. Thank you.`
  );
}

export async function submitEnquiry(payload) {
  const endpoint = getFormspreeEndpoint();
  if (!endpoint) {
    return {
      status: "unconfigured",
      message:
        "Online email submission is not configured yet for this site. Please send your enquiry directly on WhatsApp below so our team receives it right away.",
    };
  }

  const body = {
    _subject: `VMK Quotation Enquiry — ${payload.enquiryTypeLabel}: ${payload.requirement}`,
    name: payload.name.trim(),
    mobile: payload.mobile.trim(),
    enquiryType: payload.enquiryTypeLabel,
    requirement: payload.requirement.trim(),
    description: payload.description.trim(),
    ...(payload.enquiryType === "fabrication" && payload.size?.trim()
      ? { approximateSize: payload.size.trim() }
      : {}),
    ...(payload.enquiryType === "accessory" && payload.quantity?.trim()
      ? { quantity: payload.quantity.trim() }
      : {}),
    _gotcha: payload.honeypot || "",
  };

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    if (response.ok) {
      return {
        status: "sent",
        message:
          "Your enquiry has been received by our team. We will contact you shortly with the quotation details.",
      };
    }

    let detail = "";
    try {
      const data = await response.json();
      if (Array.isArray(data?.errors) && data.errors.length > 0) {
        detail = data.errors
          .map((err) => err.message)
          .filter(Boolean)
          .join(" ");
      } else if (typeof data?.error === "string") {
        detail = data.error;
      }
    } catch {
      // Ignore JSON parse issues on non-JSON error responses
    }

    if (response.status === 429) {
      return {
        status: "error",
        message:
          "Too many submissions were sent recently. Please wait a moment or send your enquiry directly on WhatsApp below.",
      };
    }

    return {
      status: "error",
      message:
        detail ||
        "We could not submit your enquiry right now. Please try again or send your details directly on WhatsApp below.",
    };
  } catch {
    return {
      status: "error",
      message:
        "Network error while sending your enquiry. Please check your connection or send it directly on WhatsApp below.",
    };
  }
}
