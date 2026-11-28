import React, { useEffect, useRef } from "react";
import { usePortfolioData } from "../hooks/usePortfolioData";
import { SectionHeading } from "../components/SectionHeading";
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
        isDesktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        isMobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const { isDesktop } = context.conditions as { isDesktop: boolean };
        const translateY = isDesktop ? 20 : 12;

        // Subtle section header reveal
        const headingItems = container.querySelectorAll("[data-gsap-reveal]");
        if (headingItems.length > 0) {
          gsap.fromTo(
            headingItems,
            { y: translateY, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.07,
              ease: "power3.out",
              scrollTrigger: {
                trigger: container,
                start: "top 84%",
                toggleActions: "play none none none",
              },
            }
          );
        }

        // Signature Moment #3: Timeline line that draws on scroll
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
              duration: 0.6,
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
      className="section-padding border-b border-slate-200/80 dark:border-slate-800/80 bg-[#eeece6]/50 dark:bg-[#0d0f17]"
    >
      <div className="container-1200">
        <SectionHeading
          index="07"
          kicker="Timeline"
          title="Development & Learning Timeline"
          description="Documenting academic milestones at KIIT, foundational technologies explored, key applications built, and forward engineering goals."
          align="offset"
          headingId="timeline-heading"
        />

        <div data-timeline-track className="relative pl-6 sm:pl-10">
          {/* Static Background Track Line */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3 top-2 bottom-2 w-px bg-slate-300 dark:bg-slate-800"
          />

          {/* Signature Moment #3: Scroll-Drawn Gradient Timeline Spine */}
          <div
            ref={progressLineRef}
            aria-hidden="true"
            className="absolute left-2 sm:left-3 top-2 bottom-2 w-0.5 bg-linear-to-b from-blue-500 via-violet-500 to-emerald-400 origin-top"
          />

          <div className="divide-y divide-slate-200/80 dark:divide-slate-800/80 border-t border-b border-slate-200/80 dark:border-slate-800/80">
            {timeline.map((item, idx) => (
              <article
                key={item.id}
                data-timeline-row
                className="relative py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start group"
              >
                {/* Node Dot on the Drawn Spine */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[19px] sm:-left-[31px] top-10 w-3 h-3 rounded-full border-2 border-blue-500 bg-[#f6f5f1] dark:bg-[#0d0f17] group-hover:scale-125 group-hover:bg-blue-500 transition-transform duration-200"
                />

                {/* Phase & Index Column */}
                <div className="lg:col-span-3">
                  <div className="mono-kicker text-blue-600 dark:text-blue-400">
                    {item.phase}
                  </div>
                  <div className="text-xs font-mono text-[#525767] dark:text-[#949bb0] mt-1">
                    {item.category} · Step 0{idx + 1}
                  </div>
                </div>

                {/* Title & Narrative Column */}
                <div className="lg:col-span-6 space-y-2">
                  <h3 className="text-xl font-bold font-display text-slate-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {item.title}
                  </h3>
                  <div className="text-xs font-medium text-[#525767] dark:text-[#949bb0]">
                    {item.subtitle}
                  </div>
                  <p className="text-sm text-[#525767] dark:text-[#949bb0] leading-relaxed pt-1">
                    {item.description}
                  </p>
                </div>

                {/* Unboxed Technologies List */}
                <div className="lg:col-span-3 lg:text-right">
                  <div className="text-xs font-mono text-[#525767] dark:text-[#949bb0]">
                    {item.technologies.join(" · ")}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
