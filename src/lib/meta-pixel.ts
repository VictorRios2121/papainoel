// Meta Pixel. Set VITE_META_PIXEL_ID (public ID, not a secret) to activate; without it nothing loads.
type Fbq = ((...args: unknown[]) => void) & { callMethod?: unknown; queue?: unknown[]; loaded?: boolean; version?: string; push?: unknown };
declare global { interface Window { fbq?: Fbq; _fbq?: Fbq } }

export const META_PIXEL_ID = (import.meta.env["VITE_META_PIXEL_ID"] as string | undefined) ?? "";

export function initMetaPixel() {
  if (typeof window === "undefined" || !META_PIXEL_ID || window.fbq) return;
  const q: unknown[] = [];
  const fbq = ((...args: unknown[]) => { q.push(args); }) as Fbq;
  fbq.queue = q; fbq.loaded = true; fbq.version = "2.0"; fbq.push = fbq;
  window.fbq = fbq; window._fbq = fbq;
  const s = document.createElement("script");
  s.async = true; s.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(s);
  fbq("init", META_PIXEL_ID);
  fbq("track", "PageView");
}

export function trackEvent(name: "ViewContent" | "InitiateCheckout", params?: Record<string, unknown>) {
  if (typeof window === "undefined" || !window.fbq) return;
  window.fbq("track", name, params);
}
