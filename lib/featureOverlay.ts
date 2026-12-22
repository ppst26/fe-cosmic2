import { parseOverlayLayer } from "./overlayUrl";

const hubs = new Map([
  ["profile", "account"], ["vip", "vip"], ["held", "held"],
  ["shop", "gems-store"], ["transactions", "transactions"],
  ["check-in", "check-in"], ["referral", "referral"], ["cashback", "cashback"],
]);
const modals = new Map([...hubs].map(([modal, id]) => [id, modal]));

// Translate staging links only on feature pages. Home retains its existing URL contract.
export function featureParams(path: string, source: URLSearchParams) {
  if (path === "/" || !source.has("modal")) return source;
  const modal = source.get("modal");
  const params = new URLSearchParams(source);
  const hub = hubs.get(modal ?? "");
  if (hub) {
    params.set("layer", "hub");
    params.set("hub", hub);
  } else if (modal && parseOverlayLayer(modal)) {
    params.set("layer", modal);
  } else return source;
  params.delete("modal");
  return params;
}

export function featureHref(path: string, source: URLSearchParams) {
  const params = new URLSearchParams(source);
  const layer = params.get("layer");
  if (path !== "/" && layer) {
    const hub = params.get("hub");
    const modal = modals.get(hub ?? "");
    if (layer === "hub" && modal) {
      params.set("modal", modal);
      params.delete("hub");
      params.delete("layer");
    } else if (layer === "menu" || layer === "language" || layer === "deposit" || layer === "withdraw" || layer === "coupon" || layer === "profile" || layer === "vip") {
      params.set("modal", layer);
      params.delete("layer");
    }
  }
  const query = params.toString();
  return query ? path + "?" + query : path;
}
