// Meta Pixel (public ID). VITE_META_PIXEL_ID overrides the default owner-provided ID.
type Fbq = ((...args: unknown[]) => void) & { callMethod?: (...args: unknown[]) => void; queue?: unknown[]; loaded?: boolean; version?: string; push?: unknown };
declare global { interface Window { fbq?: Fbq; _fbq?: Fbq } }

export const META_PIXEL_ID = (import.meta.env["VITE_META_PIXEL_ID"] as string | undefined) || "1497856795775201";
let initialized = false;
let viewedContent = false;

export function initMetaPixel() {
  if (typeof window === "undefined" || !/^\d+$/.test(META_PIXEL_ID) || initialized) return;
  initialized = true;
  let fbq = window.fbq;
  if (!fbq) {
    const queued = function (...args: unknown[]) {
      if (queued.callMethod) queued.callMethod.apply(queued, args);
      else queued.queue?.push(args);
    } as Fbq;
    queued.queue = []; queued.loaded = true; queued.version = "2.0"; queued.push = queued;
    fbq = queued;
    window.fbq = fbq; window._fbq = fbq;
    const s = document.createElement("script");
    s.async = true; s.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(s);
  }
  fbq("init", META_PIXEL_ID);
  fbq("track", "PageView");
}

export function trackEvent(name: "ViewContent" | "InitiateCheckout", params?: Record<string, unknown>) {
  if (typeof window === "undefined" || !initialized || !window.fbq) return;
  if (name === "ViewContent") {
    if (viewedContent) return;
    viewedContent = true;
  }
  window.fbq("track", name, params);
}
