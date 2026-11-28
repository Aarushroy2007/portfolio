import React, { useEffect, useRef } from "react";
import { SlidersHorizontal, ArrowUpRight } from "lucide-react";
import { usePortfolioData } from "../hooks/usePortfolioData";
import { SectionHeading } from "../components/SectionHeading";
import { animateSectionReveal } from "../animations/scrollAnimations";

export const Achievements: React.FC = () => {
  const { achievements, setIsStudioOpen } = usePortfolioData();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    return animateSectionReveal(sectionRef.current);
  }, []);

  return (
    <section
      id="achievements"
      ref={sectionRef}
      aria-labelledby="achievements-heading"
      className="section-padding border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="container-1200">
        <SectionHeading
          index="08"
          kicker="Achievements"
          title="Academic, Technical & Personal Achievements"
          description="Structured ledger for certifications, academic accomplishments, competitions, hackathons, and technical builds. Placeholder slots are formatted as [ADD: ...] for honest, zero-fabrication updates."
          align="split"
          headingId="achievements-heading"
        />

        <div data-gsap-reveal className="flex justify-end mb-8">
          <button
            type="button"
            onClick={() => setIsStudioOpen(true)}
            className="min-h-[44px] px-3 inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Customize Certifications & Achievement Entries</span>
          </button>
        </div>

        {/* 3-Column Editorial Achievement Grid with Sharp 1px Gradient Borders */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((item) => (
            <article
              key={item.id}
              data-gsap-reveal
              className="rounded-lg surface-gradient-border bg-white dark:bg-[#12141c] p-6 sm:p-7 flex flex-col justify-between transition-colors"
            >
              <div>
                {/* Clean unboxed metadata header */}
                <div className="flex items-center justify-between text-xs font-mono text-[#525767] dark:text-[#949bb0] pb-4 mb-4 border-b border-slate-200/80 dark:border-slate-800/80">
                  <span className="mono-kicker text-blue-600 dark:text-blue-400">
                    {item.index} / {item.category}
                  </span>
                  <span className="tabular-nums">{item.date}</span>
                </div>

                <h3
                  className={`text-lg font-bold font-display tracking-tight mb-2 ${
                    item.isPlaceholder
                      ? "text-amber-600 dark:text-amber-400 font-mono text-sm"
                      : "text-slate-950 dark:text-white"
                  }`}
                >
                  {item.title}
                </h3>

                <div className="text-xs font-medium text-[#525767] dark:text-[#949bb0] mb-4">
                  {item.organization}
                </div>

                <p className="text-sm text-[#525767] dark:text-[#949bb0] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-slate-200/70 dark:border-slate-800/70 flex items-center justify-between text-xs">
                {item.isPlaceholder ? (
                  <button
                    type="button"
                    onClick={() => setIsStudioOpen(true)}
                    className="min-h-[44px] font-mono text-amber-600 dark:text-amber-400 hover:underline cursor-pointer text-left"
                  >
                    [ADD: Click to Update Slot]
                  </button>
                ) : (
                  <span className="font-mono text-[#525767] dark:text-[#949bb0] py-2.5">
                    Verified Milestone
                  </span>
                )}

                {item.credentialLink && (
                  <a
                    href={item.credentialLink}
                    className="min-h-[44px] inline-flex items-center gap-1 font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    <span>Inspect</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
