import { gsap, ScrollTrigger, registerGsapPlugins, prefersReducedMotion } from "./gsapConfig";

/**
 * Subtle 16-20px fade/translate section reveal with stagger, wrapped in gsap.context()
 * and gsap.matchMedia() so desktop (>=1024px) gets full stagger while smaller screens get
 * a lighter reveal and prefers-reduced-motion disables motion completely.
 */
export function animateSectionReveal(container: HTMLElement | null) {
  if (!container) return () => {};
  registerGsapPlugins();

  if (prefersReducedMotion()) {
    return () => {};
  }

  const mm = gsap.matchMedia();

  mm.add(
    {
      isDesktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      isMobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
    },
    (context) => {
      const { isDesktop } = context.conditions as { isDesktop: boolean; isMobile: boolean };
      const items = container.querySelectorAll("[data-gsap-reveal]");

      if (items.length > 0) {
        gsap.fromTo(
          items,
          { y: isDesktop ? 20 : 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: isDesktop ? 0.65 : 0.45,
            stagger: isDesktop ? 0.08 : 0.04,
            ease: "power3.out",
            scrollTrigger: {
              trigger: container,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    },
    container
  );

  // Refresh ScrollTrigger after web fonts finish loading
  if (typeof document !== "undefined" && "fonts" in document) {
    document.fonts.ready.then(() => {
      ScrollTrigger.refresh();
    });
  }

  return () => {
    mm.revert();
  };
}

export function refreshScrollTriggers() {
  registerGsapPlugins();
  ScrollTrigger.refresh();
}
