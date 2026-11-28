import React, { useEffect, useRef, useState } from "react";
import { BookOpen, Code2, Compass, Sparkles, GraduationCap, MapPin } from "lucide-react";
import { usePortfolioData } from "../hooks/usePortfolioData";
import { SectionHeading } from "../components/SectionHeading";
import { animateSectionReveal } from "../animations/scrollAnimations";
import kiitLogoSvg from "../assets/images/kiit_logo.svg";

export const About: React.FC = () => {
  const { personal } = usePortfolioData();
  const sectionRef = useRef<HTMLElement>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    return animateSectionReveal(sectionRef.current);
  }, []);

  // Resolve image source so bundled official KIIT SVG always loads cleanly under any Vite base path
  const resolvedLogoSrc =
    !personal.about.editorialImage ||
    personal.about.editorialImage.includes("kiit_logo.svg") ||
    personal.about.editorialImage.includes("about_editorial_visual")
      ? kiitLogoSvg
      : personal.about.editorialImage;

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

        {/* Asymmetric Editorial Layout: 5-col KIIT University Emblem Card + 7-col Narrative & 2x2 Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column (5 cols): Official KIIT University Emblem & Academic Identity Card */}
          <div data-gsap-reveal className="lg:col-span-5 flex flex-col">
            <figure className="h-full rounded-xl surface-gradient-border bg-white dark:bg-[#12141c] overflow-hidden flex flex-col justify-between">
              <div className="relative flex-1 p-8 sm:p-10 flex flex-col items-center justify-between bg-linear-to-b from-white via-[#f6f5f1] to-[#eeece6] dark:from-[#12141c] dark:via-[#0d1018] dark:to-[#0a0b10] min-h-[340px]">
                {/* Architectural Grid Backdrop */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-architectural-grid opacity-35 pointer-events-none"
                />

                {/* Top University Header */}
                <div className="relative w-full flex items-center justify-between gap-2 pb-4 border-b border-slate-200/80 dark:border-slate-800/80 text-xs font-mono text-[#525767] dark:text-[#949bb0]">
                  <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-semibold">
                    <GraduationCap className="w-4 h-4" aria-hidden="true" />
                    <span>ACADEMIC INSTITUTION</span>
                  </span>
                  <span className="tabular-nums">EST. 1992</span>
                </div>

                {/* Official KIIT Vector Logo Display */}
                <div className="relative my-auto py-8 flex flex-col items-center text-center">
                  <div className="w-48 h-40 sm:w-56 sm:h-44 rounded-2xl bg-white dark:bg-white/95 p-5 shadow-sm border border-slate-200/90 dark:border-slate-700/80 flex items-center justify-center">
                    {!imgError ? (
                      <img
                        src={resolvedLogoSrc}
                        alt="Kalinga Institute of Industrial Technology (KIIT) Official Logo"
                        width={220}
                        height={167}
                        loading="lazy"
                        decoding="async"
                        onError={() => setImgError(true)}
                        className="max-w-full max-h-full w-auto h-auto object-contain"
                      />
                    ) : (
                      <span className="font-display text-2xl font-bold text-emerald-700">
                        KIIT UNIVERSITY
                      </span>
                    )}
                  </div>

                  <div className="mt-6 space-y-1.5">
                    <div className="font-display text-lg sm:text-xl font-bold text-slate-950 dark:text-white tracking-tight">
                      {personal.institution}
                    </div>
                    <div className="text-xs font-mono text-blue-600 dark:text-blue-400 font-semibold">
                      School of Computer Engineering · {personal.degree}
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#525767] dark:text-[#949bb0] pt-1">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      <span>Bhubaneswar, Odisha, India</span>
                    </div>
                  </div>
                </div>

                {/* Bottom University Tagline */}
                <div className="relative w-full pt-4 border-t border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-[#525767] dark:text-[#949bb0]">
                  <span>Deemed to be University (U/S 3 of UGC Act)</span>
                  <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                    KIIT · CSE
                  </span>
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
