import { useEffect, useState, type RefObject } from "react";

// Native observers keep motion and checkout visibility off React's scroll path.
export function useLandingMotion(ref: RefObject<HTMLElement | null>) {
  const [showSticky, setShowSticky] = useState(false);
  useEffect(() => {
    const main = ref.current;
    const hero = main?.querySelector<HTMLElement>("[data-hero]");
    if (!main || !hero) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sections = main.querySelectorAll<HTMLElement>("section:not([data-hero])");
    const reveal = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          reveal.unobserve(entry.target);
        }
      }
    }, { rootMargin: "0px 0px 80px 0px", threshold: 0.05 });
    if (!motion.matches) sections.forEach((section) => {
      section.classList.add("reveal-section");
      reveal.observe(section);
    });
    const inlineButtons = main.querySelectorAll<HTMLElement>("a[data-testid='buy-button']:not(.mobile-checkout a)");
    const updateCheckout = () => {
      const height = window.innerHeight;
      const hasVisibleButton = Array.from(inlineButtons).some((button) => {
        const rect = button.getBoundingClientRect();
        return rect.top < height && rect.bottom > 0;
      });
      setShowSticky(hero.getBoundingClientRect().bottom <= 0 && !hasVisibleButton);
    };
    const checkout = new IntersectionObserver(updateCheckout, { threshold: [0, 1] });
    checkout.observe(hero);
    inlineButtons.forEach((button) => checkout.observe(button));
    updateCheckout();
    let frame = 0;
    const snow = hero.querySelector<HTMLElement>(".snow-field");
    const onScroll = () => {
      if (frame || motion.matches || !snow) return;
      frame = requestAnimationFrame(() => {
        snow.style.transform = `translateY(${Math.min(window.scrollY * 0.035, 18)}px)`;
        frame = 0;
      });
    };
    const onMotionChange = () => {
      if (motion.matches) {
        sections.forEach((section) => section.classList.add("is-revealed"));
        if (snow) snow.style.transform = "none";
      }
    };
    motion.addEventListener("change", onMotionChange);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateCheckout);
    return () => {
      reveal.disconnect(); checkout.disconnect(); cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateCheckout);
      motion.removeEventListener("change", onMotionChange);
      sections.forEach((section) => section.classList.remove("reveal-section", "is-revealed"));
    };
  }, [ref]);
  return showSticky;
}