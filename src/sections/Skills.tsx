import React, { useState, useEffect, useRef } from "react";
import { SlidersHorizontal } from "lucide-react";
import { usePortfolioData } from "../hooks/usePortfolioData";
import { animateSectionReveal } from "../animations/scrollAnimations";

export const Skills: React.FC = () => {
  const { skillCategories, setIsStudioOpen, canUseStudio } = usePortfolioData();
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
              03
            </div>
            <div className="mono-kicker text-accent-text font-semibold">
              03 / TECHNICAL STACK
            </div>
            <p className="text-xs font-mono text-muted leading-relaxed">
              Organized honestly by experience tier—separating core production
              tools from active learning tracks.
            </p>
            <div className="h-[2px] w-12 bg-accent" />
          </div>

          {/* Right 9 Cols: Heading, Domain Filter & Architectural Spec Matrix */}
          <div className="lg:col-span-9 space-y-8">
            <div
              data-gsap-reveal
              className="space-y-3 pb-6 border-b border-hairline"
            >
              <h2
                id="skills-heading"
                className="section-heading-fluid text-ink text-balance"
              >
                Categorized Engineering Stack &{" "}
                <em className="italic text-accent-text font-normal">
                  Toolchain
                </em>
              </h2>
              <p className="text-sm sm:text-base text-muted max-w-2xl leading-relaxed">
                Separating core tools I build with daily from backend,
                algorithmic, and AI systems I am actively studying.
              </p>
            </div>

            {/* Interactive Category Filter Bar */}
            <div
              data-gsap-reveal
              className="flex flex-wrap items-center justify-between gap-4"
            >
              <div
                role="group"
                aria-label="Filter skills by engineering domain"
                className="flex flex-wrap items-center gap-1.5 p-1 rounded-xs bg-surface border border-hairline"
              >
                <button
                  type="button"
                  onClick={() => setSelectedCategory("all")}
                  className={`min-h-[38px] px-3 py-1.5 text-xs font-mono uppercase tracking-[0.08em] rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedCategory === "all"
                      ? "bg-accent text-on-accent font-semibold"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  All Domains ({skillCategories.length})
                </button>
                {skillCategories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`min-h-[38px] px-3 py-1.5 text-xs font-mono uppercase tracking-[0.08em] rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedCategory === cat.id
                        ? "bg-accent text-on-accent font-semibold"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    {cat.title}
                  </button>
                ))}
              </div>

              {canUseStudio && (
                <button
                  type="button"
                  onClick={() => setIsStudioOpen(true)}
                  className="min-h-[44px] px-3 inline-flex items-center gap-1.5 text-xs font-mono text-accent-text hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Customize Stack</span>
                </button>
              )}
            </div>

            {/* Architectural Matrix Strip with Visible 1px Hairline Rules */}
            <div className="card-surface divide-y divide-hairline overflow-hidden">
              {displayedCategories.map((category) => (
                <div
                  key={category.id}
                  data-gsap-reveal
                  className="p-6 sm:p-8 space-y-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-hairline">
                    <div>
                      <span className="mono-kicker text-accent-text font-semibold">
                        {category.index} / {category.subtitle}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-display text-ink mt-1">
                        {category.title}
                      </h3>
                    </div>
                    <span className="text-xs font-mono text-muted tabular-nums">
                      {category.skills.length} configured technologies
                    </span>
                  </div>

                  <p className="text-sm text-muted leading-relaxed">
                    {category.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {category.skills.map((skill, idx) => (
                      <div
                        key={skill.id}
                        className="p-4 rounded-xs border border-hairline bg-canvas flex flex-col justify-between gap-2 hover:border-ink transition-colors"
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span
                            className={`text-base font-display ${
                              skill.isPlaceholder
                                ? "text-ember font-mono text-xs"
                                : "text-ink font-semibold"
                            }`}
                          >
                            {skill.name}
                          </span>
                          <span className="font-mono text-xs text-muted tabular-nums">
                            0{idx + 1}
                          </span>
                        </div>
                        <p className="text-xs text-muted leading-relaxed">
                          {skill.context}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
