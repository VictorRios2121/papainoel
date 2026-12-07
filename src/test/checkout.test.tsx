import { fireEvent, render, cleanup, renderHook, act } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { BuyButton } from "@/components/landing/BuyButton";
import { useLandingMotion } from "@/hooks/use-landing-motion";
import { trackEvent } from "@/lib/meta-pixel";

vi.mock("@/lib/meta-pixel", () => ({ trackEvent: vi.fn() }));
afterEach(() => { cleanup(); vi.unstubAllGlobals(); vi.clearAllMocks(); });

describe("Checkout requirements", () => {
  it("keeps the exact affiliate URL and opens a new tab", () => {
    const { getByRole } = render(<BuyButton>Comprar</BuyButton>);
    const link = getByRole("link");
    expect(link).toHaveAttribute("href", "https://payment.ticto.app/O163F623E?pid=AF195B0538");
    expect(link).toHaveAttribute("target", "_blank");
  });
  it("counts checkout clicks with the real price, not purchases", () => {
    const { getByRole } = render(<BuyButton>Comprar</BuyButton>);
    fireEvent.click(getByRole("link"));
    expect(trackEvent).toHaveBeenCalledExactlyOnceWith("InitiateCheckout", {
      content_name: "Cartinhas do Papai Noel", value: 19.9, currency: "BRL",
    });
  });
});

describe("Mobile checkout visibility", () => {
  const callbacks: (() => void)[] = [];
  beforeEach(() => {
    callbacks.length = 0;
    vi.stubGlobal("IntersectionObserver", class {
      constructor(callback: () => void) { callbacks.push(callback); }
      observe() {} unobserve() {} disconnect() {}
    });
  });
  it("appears only after the hero exits and hides when an inline CTA is visible", () => {
    const main = document.createElement("main");
    main.innerHTML = '<section data-hero></section><a data-testid="buy-button"></a>';
    document.body.appendChild(main);
    const hero = main.querySelector("section")!;
    const button = main.querySelector("a")!;
    let heroBottom = 500;
    let buttonTop = 2000;
    vi.spyOn(hero, "getBoundingClientRect").mockImplementation(() => ({ bottom: heroBottom } as DOMRect));
    vi.spyOn(button, "getBoundingClientRect").mockImplementation(() => ({ top: buttonTop, bottom: buttonTop + 54 } as DOMRect));
    const { result, unmount } = renderHook(() => useLandingMotion({ current: main }));
    expect(result.current).toBe(false);
    heroBottom = -1;
    act(() => callbacks[1]?.());
    expect(result.current).toBe(true);
    buttonTop = 100;
    act(() => callbacks[1]?.());
    expect(result.current).toBe(false);
    heroBottom = 1; buttonTop = 2000;
    act(() => callbacks[1]?.());
    expect(result.current).toBe(false);
    unmount(); main.remove();
  });
});