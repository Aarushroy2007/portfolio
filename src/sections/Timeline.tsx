import React, { useEffect, useRef } from "react";
import { usePortfolioData } from "../hooks/usePortfolioData";
import { SectionHeading } from "../components/SectionHeading";
import { animateSectionReveal } from "../animations/scrollAnimations";

export const Timeline: React.FC = () => {
  const { timeline } = usePortfolioData();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    return animateSectionReveal(sectionRef.current);
  }, []);

  return (
    <section
      id="timeline"
      ref={sectionRef}
      className="py-24 sm:py-28 border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          index="07"
          kicker="Chronological Progression"
          title="Development & Learning Timeline"
          description="Documenting academic milestones at KIIT, foundational technologies explored, key applications built, and forward engineering goals."
        />

        <div className="relative">
          <div className="divide-y divide-slate-200/80 dark:divide-slate-800/80 border-t border-b border-slate-200/80 dark:border-slate-800/80">
            {timeline.map((item, idx) => (
              <div
                key={item.id}
                data-gsap-reveal
                className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start group"
              >
                {/* Phase & Index Column */}
                <div className="lg:col-span-3">
                  <div className="text-xs font-mono text-blue-600 dark:text-blue-400 font-semibold">
                    {item.phase}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {item.category} · Step 0{idx + 1}
                  </div>
                </div>

                {/* Title & Narrative Column */}
                <div className="lg:col-span-6 space-y-2">
                  <h3 className="text-xl font-bold text-slate-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {item.title}
                  </h3>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {item.subtitle}
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed pt-1">
                    {item.description}
                  </p>
                </div>

                {/* Unboxed Technologies List */}
                <div className="lg:col-span-3 lg:text-right">
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {item.technologies.join(" · ")}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
