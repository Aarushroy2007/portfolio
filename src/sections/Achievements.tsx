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
      className="py-24 sm:py-28 border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-100/50 dark:bg-[#080C17]"
    >
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          index="08"
          kicker="Milestones & Credentials"
          title="Academic, Technical & Personal Achievements"
          description="Structured ledger for certifications, academic accomplishments, competitions, hackathons, and technical builds. Placeholder slots are clearly marked for honest, zero-fabrication updates."
        />

        <div data-gsap-reveal className="flex justify-end mb-8">
          <button
            type="button"
            onClick={() => setIsStudioOpen(true)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Customize Certifications & Achievement Entries</span>
          </button>
        </div>

        {/* 3-Column Editorial Achievement Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((item) => (
            <article
              key={item.id}
              data-gsap-reveal
              className="rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white dark:bg-[#0B0F1A] p-6 sm:p-7 flex flex-col justify-between transition-colors hover:border-blue-500/50"
            >
              <div>
                {/* Clean unboxed metadata header */}
                <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400 pb-4 mb-4 border-b border-slate-200/80 dark:border-slate-800/80">
                  <span className="text-blue-600 dark:text-blue-400 font-semibold">
                    {item.index} · {item.category}
                  </span>
                  <span className="tabular-nums">{item.date}</span>
                </div>

                <h3
                  className={`text-lg font-bold tracking-tight mb-2 ${
                    item.isPlaceholder
                      ? "text-amber-600 dark:text-amber-400"
                      : "text-slate-950 dark:text-white"
                  }`}
                >
                  {item.title}
                </h3>

                <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-4">
                  {item.organization}
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-5 mt-6 border-t border-slate-200/70 dark:border-slate-800/70 flex items-center justify-between text-xs">
                {item.isPlaceholder ? (
                  <button
                    type="button"
                    onClick={() => setIsStudioOpen(true)}
                    className="font-mono text-amber-600 dark:text-amber-400 hover:underline cursor-pointer"
                  >
                    Editable Slot · Click to Update
                  </button>
                ) : (
                  <span className="font-mono text-slate-500 dark:text-slate-400">
                    Verified Milestone
                  </span>
                )}

                {item.credentialLink && (
                  <a
                    href={item.credentialLink}
                    className="inline-flex items-center gap-1 font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    <span>Inspect</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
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
