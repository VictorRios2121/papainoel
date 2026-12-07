import { CHECKOUT_URL, PRICE_VALUE, PRODUCT_NAME } from "@/lib/offer";
import { trackEvent } from "@/lib/meta-pixel";
import { cn } from "@/lib/utils";

export function BuyButton({ children, className, size = "lg" }: { children: React.ReactNode; className?: string; size?: "lg" | "xl" }) {
  return (
    <a
      href={CHECKOUT_URL}
      target="_blank"
      rel="noopener"
      data-testid="buy-button"
      onClick={() => trackEvent("InitiateCheckout", { content_name: PRODUCT_NAME, value: PRICE_VALUE, currency: "BRL" })}
      className={cn(
        "buy-button inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-gold font-semibold uppercase tracking-wide text-navy shadow-checkout transition-all motion-safe:hover:-translate-y-0.5 active:scale-[0.98] hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold",
        size === "xl" ? "px-10 py-5 text-base sm:text-lg" : "px-8 py-4 text-sm sm:text-base",
        className,
      )}
    >
      {children}
      <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
    </a>
  );
}
