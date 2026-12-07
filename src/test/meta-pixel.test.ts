import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

beforeEach(() => {
  vi.resetModules();
  delete window.fbq; delete window._fbq;
  document.querySelectorAll('script[src*="connect.facebook.net"]').forEach((script) => script.remove());
});
afterEach(() => { vi.unstubAllEnvs(); delete window.fbq; delete window._fbq; });

describe("Meta Pixel", () => {
  it("falls back to the owner's Pixel ID when no override is set", async () => {
    vi.stubEnv("VITE_META_PIXEL_ID", "");
    const pixel = await import("@/lib/meta-pixel");
    pixel.initMetaPixel();
    expect(window.fbq?.queue?.[0]).toEqual(["init", "1497856795775201"]);
  });
  it("queues PageView once, and forwards events after the runtime loads", async () => {
    // Test-only synthetic identifier, never configured in the app.
    vi.stubEnv("VITE_META_PIXEL_ID", "123456789012345");
    const pixel = await import("@/lib/meta-pixel");
    pixel.initMetaPixel(); pixel.initMetaPixel();
    expect(window.fbq?.queue).toEqual([["init", "123456789012345"], ["track", "PageView"]]);
    expect(document.querySelectorAll('script[src*="connect.facebook.net"]')).toHaveLength(1);
    const dispatch = vi.fn();
    window.fbq!.callMethod = dispatch;
    pixel.trackEvent("ViewContent"); pixel.trackEvent("ViewContent");
    expect(dispatch).toHaveBeenCalledExactlyOnceWith("track", "ViewContent", undefined);
    pixel.trackEvent("InitiateCheckout", { value: 19.9, currency: "BRL" });
    expect(dispatch).toHaveBeenLastCalledWith("track", "InitiateCheckout", { value: 19.9, currency: "BRL" });
  });
});