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
      aria-labelledby="skills-heading"
      className="section-padding border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="container-1200">
        <SectionHeading
          index="03"
          kicker="Skills"
          title="Categorized Engineering Stack & Toolchain"
          description="Organized honestly by experience tier—separating core tools I am comfortable building with from technologies I am currently learning and emerging concepts I am actively exploring."
          align="left"
          headingId="skills-heading"
        />

        {/* Interactive Category Filter Bar */}
        <div
          data-gsap-reveal
          className="flex flex-wrap items-center justify-between gap-4 mb-10"
        >
          <div
            role="group"
            aria-label="Filter skills by engineering domain"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-slate-200/80 dark:bg-[#12141c] border border-slate-300/70 dark:border-slate-800"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`min-h-[44px] px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === "all"
                  ? "bg-white dark:bg-blue-600 text-slate-950 dark:text-white shadow-xs"
                  : "text-[#525767] dark:text-[#949bb0] hover:text-slate-950 dark:hover:text-white"
              }`}
            >
              All Domains ({skillCategories.length})
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`min-h-[44px] px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-white dark:bg-blue-600 text-slate-950 dark:text-white shadow-xs"
                    : "text-[#525767] dark:text-[#949bb0] hover:text-slate-950 dark:hover:text-white"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsStudioOpen(true)}
            className="min-h-[44px] px-3 inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Customize Technical Stack</span>
          </button>
        </div>

        {/* Full-Bleed Architectural Matrix Strip (Distinct from Card Grids in Other Sections) */}
        <div className="rounded-xl surface-gradient-border bg-white dark:bg-[#12141c] divide-y divide-slate-200/80 dark:divide-slate-800/80 overflow-hidden">
          {displayedCategories.map((category) => (
            <div
              key={category.id}
              data-gsap-reveal
              className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Left 4 Columns: Domain Header & Description */}
              <div className="lg:col-span-4 space-y-2.5">
                <div className="flex items-center justify-between lg:justify-start gap-3">
                  <span className="mono-kicker text-blue-600 dark:text-blue-400">
                    {category.index} / {category.subtitle}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold font-display text-slate-950 dark:text-white">
                  {category.title}
                </h3>
                <p className="text-sm text-[#525767] dark:text-[#949bb0] leading-relaxed">
                  {category.description}
                </p>
                <div className="pt-1 text-xs font-mono text-[#525767] dark:text-[#949bb0] tabular-nums">
                  {category.skills.length} configured technologies
                </div>
              </div>

              {/* Right 8 Columns: Structured 2-Column Architectural Spec Table */}
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {category.skills.map((skill, idx) => (
                  <div
                    key={skill.id}
                    className="p-4 rounded-lg border border-slate-200/80 dark:border-slate-800/90 bg-[#f6f5f1]/60 dark:bg-[#0a0b10]/70 flex flex-col justify-between gap-2 hover:border-blue-500/50 transition-colors"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className={`text-sm font-bold font-display ${
                          skill.isPlaceholder
                            ? "text-amber-600 dark:text-amber-400 font-mono text-xs"
                            : "text-slate-950 dark:text-white"
                        }`}
                      >
                        {skill.name}
                      </span>
                      <span className="font-mono text-xs text-[#525767] dark:text-[#949bb0] tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="text-xs text-[#525767] dark:text-[#949bb0] leading-relaxed">
                      {skill.context}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
