import React, { useEffect, useRef } from "react";
import { usePortfolioData } from "../hooks/usePortfolioData";
import { gsap, registerGsapPlugins, prefersReducedMotion } from "../animations/gsapConfig";

export const Timeline: React.FC = () => {
  const { timeline } = usePortfolioData();
  const sectionRef = useRef<HTMLElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = sectionRef.current;
    if (!container) return;
    registerGsapPlugins();

    if (prefersReducedMotion()) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop:
          "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        isMobile:
          "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const { isDesktop } = context.conditions as { isDesktop: boolean };
        const translateY = isDesktop ? 18 : 10;

        const headingItems = container.querySelectorAll("[data-gsap-reveal]");
        if (headingItems.length > 0) {
          gsap.fromTo(
            headingItems,
            { y: translateY, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.06,
              ease: "power3.out",
              scrollTrigger: {
                trigger: container,
                start: "top 84%",
                toggleActions: "play none none none",
              },
            }
          );
        }

        if (progressLineRef.current) {
          gsap.fromTo(
            progressLineRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: container.querySelector("[data-timeline-track]"),
                start: "top 78%",
                end: "bottom 72%",
                scrub: 0.4,
              },
            }
          );
        }

        const rows = container.querySelectorAll("[data-timeline-row]");
        rows.forEach((row) => {
          gsap.fromTo(
            row,
            { y: translateY, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              ease: "power3.out",
              scrollTrigger: {
                trigger: row,
                start: "top 88%",
                toggleActions: "play none none none",
              },
            }
          );
        });
      },
      container
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="timeline"
      ref={sectionRef}
      aria-labelledby="timeline-heading"
      className="section-padding border-b border-hairline"
    >
      <div className="container-1200">
        {/* Asymmetric Two-Column Layout with Sticky Side Label */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 3 Cols: Sticky Side Label */}
          <div
            data-gsap-reveal
            className="lg:col-span-3 lg:sticky lg:top-28 space-y-3 pb-6 lg:pb-0 border-b lg:border-b-0 border-hairline"
          >
            <div className="font-mono text-5xl font-semibold text-muted/40 tabular-nums leading-none">
              04
            </div>
            <div className="mono-kicker text-accent-text font-semibold">
              04 / ENGINEERING JOURNEY
            </div>
            <p className="text-xs font-mono text-muted leading-relaxed">
              Chronological milestones documenting coursework, web architecture,
              algorithmic practice, and product engineering.
            </p>
            <div className="h-[2px] w-12 bg-accent" />
          </div>

          {/* Right 9 Cols: Heading & Scroll-Drawn Timeline Spine */}
          <div className="lg:col-span-9 space-y-8">
            <div
              data-gsap-reveal
              className="space-y-3 pb-6 border-b border-hairline"
            >
              <h2
                id="timeline-heading"
                className="section-heading-fluid text-ink text-balance"
              >
                Development & Learning{" "}
                <em className="italic text-accent-text font-normal">
                  Timeline
                </em>
              </h2>
              <p className="text-sm sm:text-base text-muted max-w-2xl leading-relaxed">
                Documenting academic milestones at KIIT, foundational
                technologies explored, key applications built, and forward
                engineering goals.
              </p>
            </div>

            <div data-timeline-track className="relative pl-6 sm:pl-10">
              {/* Static Background Track Line */}
              <div
                aria-hidden="true"
                className="absolute left-2 sm:left-3 top-2 bottom-2 w-px bg-hairline"
              />

              {/* Scroll-Drawn Acid Accent Timeline Spine */}
              <div
                ref={progressLineRef}
                aria-hidden="true"
                className="absolute left-2 sm:left-3 top-2 bottom-2 w-[2px] bg-accent origin-top"
              />

              <div className="divide-y divide-hairline border-t border-b border-hairline">
                {timeline.map((item, idx) => (
                  <article
                    key={item.id}
                    data-timeline-row
                    className="relative py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-start group"
                  >
                    {/* Square Node Marker on the Drawn Spine */}
                    <span
                      aria-hidden="true"
                      className="absolute -left-[19px] sm:-left-[31px] top-10 w-3 h-3 rounded-xs border-2 border-accent bg-canvas group-hover:scale-125 group-hover:bg-accent transition-transform duration-150"
                    />

                    {/* Phase & Index Column */}
                    <div className="md:col-span-3">
                      <div className="mono-kicker text-accent-text font-semibold">
                        {item.phase}
                      </div>
                      <div className="text-xs font-mono text-muted mt-1">
                        {item.category} · Step 0{idx + 1}
                      </div>
                    </div>

                    {/* Title & Narrative Column */}
                    <div className="md:col-span-6 space-y-2">
                      <h3 className="text-2xl sm:text-3xl font-display text-ink group-hover:text-accent-text transition-colors leading-tight">
                        {item.title}
                      </h3>
                      <div className="text-xs font-mono text-muted">
                        {item.subtitle}
                      </div>
                      <p className="text-sm text-muted leading-relaxed pt-1">
                        {item.description}
                      </p>
                    </div>

                    {/* Unboxed Technologies List */}
                    <div className="md:col-span-3 md:text-right">
                      <div className="text-xs font-mono text-ink">
                        {item.technologies.join(" · ")}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
