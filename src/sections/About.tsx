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
      aria-labelledby="about-heading"
      className="section-padding border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="container-1200">
        <SectionHeading
          index="01"
          kicker="About"
          title={personal.about.headline}
          description="An editorial overview of my academic foundation at KIIT, engineering philosophy, and long-term ambitions as a software developer."
          align="offset"
          headingId="about-heading"
        />

        {/* Asymmetric Editorial Layout: 5-col Sticky Architectural Visual + 7-col Narrative & 2x2 Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column (5 cols): Editorial Architectural Study */}
          <div data-gsap-reveal className="lg:col-span-5 flex flex-col">
            <figure className="h-full rounded-xl surface-gradient-border bg-white dark:bg-[#12141c] overflow-hidden flex flex-col justify-between">
              <div className="relative aspect-4/3 lg:aspect-auto lg:flex-1 overflow-hidden bg-slate-950 min-h-[260px]">
                {!imgError && personal.about.editorialImage ? (
                  <img
                    src={personal.about.editorialImage}
                    alt={personal.about.editorialCaption}
                    width={800}
                    height={600}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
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
                <div className="absolute inset-0 bg-linear-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 text-xs font-mono text-slate-200">
                  {personal.institution}
                </div>
              </div>

              <figcaption className="p-5 border-t border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between gap-3 text-xs text-[#525767] dark:text-[#949bb0]">
                <span>{personal.about.editorialCaption}</span>
                <span className="font-mono tabular-nums shrink-0">CSE · Core</span>
              </figcaption>
            </figure>
          </div>

          {/* Right Column (7 cols): Narrative Prose & 2x2 Pillar Matrix */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <div data-gsap-reveal className="space-y-5">
              <p className="body-prose-fluid text-[#111318] dark:text-[#f3f4f8] font-medium">
                {personal.about.introduction}
              </p>
              <p className="body-prose-fluid text-[#525767] dark:text-[#949bb0]">
                {personal.about.academicBackground}
              </p>
            </div>

            {/* 2x2 Editorial Grid of Pillars with 1px Hairline Dividers */}
            <div
              data-gsap-reveal
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-slate-200/80 dark:border-slate-800/80"
            >
              <div className="p-5 rounded-lg surface-gradient-border bg-white/80 dark:bg-[#12141c]/90 space-y-2">
                <div className="flex items-center gap-2 mono-kicker text-blue-600 dark:text-blue-400">
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>01 / Academic Foundation</span>
                </div>
                <h3 className="text-base font-bold font-display text-slate-950 dark:text-white">
                  {personal.degree}
                </h3>
                <p className="text-sm text-[#525767] dark:text-[#949bb0] leading-relaxed">
                  {personal.institution}. Grounded in core computer science, data structures, and systems design.
                </p>
              </div>

              <div className="p-5 rounded-lg surface-gradient-border bg-white/80 dark:bg-[#12141c]/90 space-y-2">
                <div className="flex items-center gap-2 mono-kicker text-blue-600 dark:text-blue-400">
                  <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>02 / Development Interests</span>
                </div>
                <h3 className="text-base font-bold font-display text-slate-950 dark:text-white">
                  Web Architecture & Applied AI
                </h3>
                <p className="text-sm text-[#525767] dark:text-[#949bb0] leading-relaxed">
                  {personal.about.developmentInterests}
                </p>
              </div>

              <div className="p-5 rounded-lg surface-gradient-border bg-white/80 dark:bg-[#12141c]/90 space-y-2">
                <div className="flex items-center gap-2 mono-kicker text-blue-600 dark:text-blue-400">
                  <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>03 / Learning Philosophy</span>
                </div>
                <h3 className="text-base font-bold font-display text-slate-950 dark:text-white">
                  First-Principles Engineering
                </h3>
                <p className="text-sm text-[#525767] dark:text-[#949bb0] leading-relaxed">
                  {personal.about.learningPhilosophy}
                </p>
              </div>

              <div className="p-5 rounded-lg surface-gradient-border bg-white/80 dark:bg-[#12141c]/90 space-y-2">
                <div className="flex items-center gap-2 mono-kicker text-blue-600 dark:text-blue-400">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>04 / Future Horizon</span>
                </div>
                <h3 className="text-base font-bold font-display text-slate-950 dark:text-white">
                  High-Impact Product Engineering
                </h3>
                <p className="text-sm text-[#525767] dark:text-[#949bb0] leading-relaxed">
                  {personal.about.futureGoals}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
