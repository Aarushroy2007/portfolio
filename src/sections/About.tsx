import React, { useEffect, useRef, useState } from "react";
import { BookOpen, Code2, Compass, Sparkles } from "lucide-react";
import { usePortfolioData } from "../hooks/usePortfolioData";
import { SectionHeading } from "../components/SectionHeading";
import { animateSectionReveal } from "../animations/scrollAnimations";

export const About: React.FC = () => {
  const { personal } = usePortfolioData();
  const sectionRef = useRef<HTMLElement>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    return animateSectionReveal(sectionRef.current);
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 sm:py-28 border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          index="01"
          kicker="Identity & Perspective"
          title={personal.about.headline}
          description="An editorial overview of my academic foundation at KIIT, engineering philosophy, and long-term ambitions as a software developer."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Narrative & Academic Profile */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <div data-gsap-reveal className="space-y-5">
              <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                {personal.about.introduction}
              </p>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                {personal.about.academicBackground}
              </p>
            </div>

            {/* 2x2 Editorial Grid of Pillars */}
            <div
              data-gsap-reveal
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-slate-200/80 dark:border-slate-800/80"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono text-blue-600 dark:text-blue-400">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>01 · Academic Foundation</span>
                </div>
                <h3 className="text-base font-bold text-slate-950 dark:text-white">
                  {personal.degree}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {personal.institution}. Grounded in core computer science, data structures, and systems design.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono text-blue-600 dark:text-blue-400">
                  <Code2 className="w-3.5 h-3.5" />
                  <span>02 · Development Interests</span>
                </div>
                <h3 className="text-base font-bold text-slate-950 dark:text-white">
                  Web Architecture & Applied AI
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {personal.about.developmentInterests}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono text-blue-600 dark:text-blue-400">
                  <Compass className="w-3.5 h-3.5" />
                  <span>03 · Learning Philosophy</span>
                </div>
                <h3 className="text-base font-bold text-slate-950 dark:text-white">
                  First-Principles Engineering
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {personal.about.learningPhilosophy}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono text-blue-600 dark:text-blue-400">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>04 · Future Horizon</span>
                </div>
                <h3 className="text-base font-bold text-slate-950 dark:text-white">
                  High-Impact Product Engineering
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {personal.about.futureGoals}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Architectural Visual */}
          <div data-gsap-reveal className="lg:col-span-5 flex flex-col">
            <figure className="h-full rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white dark:bg-[#0B0F1A] overflow-hidden flex flex-col justify-between">
              <div className="relative aspect-4/3 lg:aspect-auto lg:flex-1 overflow-hidden bg-slate-950">
                {!imgError && personal.about.editorialImage ? (
                  <img
                    src={personal.about.editorialImage}
                    alt={personal.about.editorialCaption}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full min-h-[280px] flex items-center justify-center bg-linear-to-br from-slate-900 to-blue-950 p-8 text-center">
                    <span className="font-display text-lg text-white">
                      {personal.name} · Computer Science & Engineering
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 text-xs font-mono text-slate-200">
                  {personal.institution}
                </div>
              </div>

              <figcaption className="p-5 border-t border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>{personal.about.editorialCaption}</span>
                <span className="font-mono tabular-nums">CSE · Core</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};
