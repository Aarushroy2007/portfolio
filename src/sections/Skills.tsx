import React, { useState, useEffect, useRef } from "react";
import { SlidersHorizontal } from "lucide-react";
import { usePortfolioData } from "../hooks/usePortfolioData";
import { SectionHeading } from "../components/SectionHeading";
import { animateSectionReveal } from "../animations/scrollAnimations";

export const Skills: React.FC = () => {
  const { skillCategories, setIsStudioOpen } = usePortfolioData();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    return animateSectionReveal(sectionRef.current);
  }, []);

  const displayedCategories =
    selectedCategory === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-24 sm:py-28 border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-100/50 dark:bg-[#080C17]"
    >
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          index="03"
          kicker="Technical Capabilities"
          title="Categorized Engineering Stack & Toolchain"
          description="Organized by functional domain across core programming languages, frontend architecture, backend & database systems, and development tools."
        />

        {/* Interactive Category Filter Bar */}
        <div
          data-gsap-reveal
          className="flex flex-wrap items-center justify-between gap-4 mb-10"
        >
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-slate-200/80 dark:bg-slate-900/90 border border-slate-300/60 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === "all"
                  ? "bg-white dark:bg-blue-600 text-slate-950 dark:text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
              }`}
            >
              All Domains ({skillCategories.length})
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-white dark:bg-blue-600 text-slate-950 dark:text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsStudioOpen(true)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Customize Technical Stack</span>
          </button>
        </div>

        {/* Categorized Architectural Skill Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {displayedCategories.map((category) => (
            <div
              key={category.id}
              data-gsap-reveal
              className="rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white dark:bg-[#0B0F1A] p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-200/80 dark:border-slate-800/80">
                  <div>
                    <span className="text-xs font-mono text-blue-600 dark:text-blue-400 font-semibold">
                      {category.index}. {category.subtitle}
                    </span>
                    <h3 className="text-xl font-bold text-slate-950 dark:text-white mt-1">
                      {category.title}
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-slate-400 tabular-nums">
                    {category.skills.length} items
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                  {category.description}
                </p>

                <div className="divide-y divide-slate-200/70 dark:divide-slate-800/70">
                  {category.skills.map((skill, idx) => (
                    <div
                      key={skill.id}
                      className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
                    >
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-xs text-slate-400 dark:text-slate-500 tabular-nums">
                          0{idx + 1}
                        </span>
                        <span
                          className={`text-sm font-semibold ${
                            skill.isPlaceholder
                              ? "text-amber-600 dark:text-amber-400 font-mono text-xs"
                              : "text-slate-900 dark:text-white"
                          }`}
                        >
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-xs text-slate-500 dark:text-slate-400 sm:text-right">
                        {skill.context}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
