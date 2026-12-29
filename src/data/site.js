import business from "./business.json";

export { business };
export const locality = [business.town, business.region].join(", ");
export const address = locality + " – " + business.postalCode;
export const telephone = (number) => "tel:" + number.replace(/\s/g, "");
export const wa = (message) =>
  "https://wa.me/" +
  business.whatsApp.replace(/\D/g, "") +
  "?text=" +
  encodeURIComponent(message);
export const mapLink =
  business.mapsUrl ||
  "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(business.name + " " + address);
export const quoteLink = (item) =>
  "/quotation" + (item ? "?item=" + encodeURIComponent(item.id) : "");

export const navigation = [
  ["Home", "/"],
  ["About", "/about"],
  ["Fabrication", "/catalogue"],
  ["Accessories", "/products"],
  ["Our Works", "/work"],
  ["Contact", "/contact"],
];
