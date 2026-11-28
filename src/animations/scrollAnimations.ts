import { gsap, ScrollTrigger, registerGsapPlugins, prefersReducedMotion } from "./gsapConfig";

export function animateSectionReveal(container: HTMLElement | null) {
  if (!container) return () => {};
  registerGsapPlugins();

  if (prefersReducedMotion()) {
    return () => {};
  }

  const ctx = gsap.context(() => {
    const items = container.querySelectorAll("[data-gsap-reveal]");
    if (items.length > 0) {
      gsap.fromTo(
        items,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: container,
            start: "top 82%",
            toggleActions: "play none none none",
          },
        }
      );
    }

    const parallaxItems = container.querySelectorAll("[data-gsap-parallax]");
    parallaxItems.forEach((el) => {
      gsap.fromTo(
        el,
        { y: 20 },
        {
          y: -20,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });
  }, container);

  return () => ctx.revert();
}

export function refreshScrollTriggers() {
  registerGsapPlugins();
  ScrollTrigger.refresh();
}
