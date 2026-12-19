import React, { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Code2,
  Compass,
  Sparkles,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { usePortfolioData } from "../hooks/usePortfolioData";
import { resolveAssetUrl } from "../components/FeaturedGitHubProjectCard";
import { animateSectionReveal } from "../animations/scrollAnimations";
import { AcademicRecord } from "../components/AcademicRecord";
import kiitLogoSvg from "../assets/images/kiit_logo.svg";

export const About: React.FC = () => {
  const { personal } = usePortfolioData();
  const sectionRef = useRef<HTMLElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);
  const [imgError, setImgError] = useState(false);
  const [portraitLoaded, setPortraitLoaded] = useState(false);
  const [portraitError, setPortraitError] = useState(false);

  useEffect(() => {
    return animateSectionReveal(sectionRef.current);
  }, []);

  useEffect(() => {
    if (
      portraitImgRef.current?.complete &&
      portraitImgRef.current?.naturalWidth > 0
    ) {
      setPortraitLoaded(true);
    }
  }, []);

  const resolvedLogoSrc =
    !personal.about.editorialImage ||
    personal.about.editorialImage.includes("kiit_logo.svg") ||
    personal.about.editorialImage.includes("about_editorial_visual")
      ? kiitLogoSvg
      : personal.about.editorialImage;

  const aboutIntro = personal.aboutIntro || {
    photo: "/src/assets/images/aarush-roy.webp",
    photo600: "/src/assets/images/aarush-roy-600.webp",
    alt: "Portrait of Aarush Roy",
    heading: "Aarush Roy — CSE Undergraduate & Software Developer",
    paragraphs: [
      personal.about.introduction,
      "[ADD: 2-3 sentences about who you are, what you enjoy building and what drives you]",
    ],
  };

  // A.3: Filter out any aboutIntro paragraph that starts with "[ADD:" in production builds (show only when import.meta.env.DEV is true)
  const visibleIntroParagraphs = aboutIntro.paragraphs.filter((paragraph) => {
    if (paragraph.trim().startsWith("[ADD:")) {
      return Boolean(import.meta.env.DEV);
    }
    return true;
  });

  const photo1200 = resolveAssetUrl(aboutIntro.photo);
  const photo600 = resolveAssetUrl(
    aboutIntro.photo600 || "/src/assets/images/aarush-roy-600.webp"
  );
  const portraitCaption = `${personal.name} · ${personal.location}`;

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="section-padding border-b border-hairline"
    >
      <div className="container-1200">
        {/* Asymmetric Two-Column Layout with Sticky Side Label */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 3 Cols: Sticky Side Label with Section Numeral */}
          <div
            data-gsap-reveal
            className="lg:col-span-3 lg:sticky lg:top-28 space-y-3 pb-6 lg:pb-0 border-b lg:border-b-0 border-hairline"
          >
            <div className="font-mono text-5xl font-semibold text-muted/40 tabular-nums leading-none">
              01
            </div>
            <div className="mono-kicker text-accent-text font-semibold">
              01 / BIOGRAPHY & PROFILE
            </div>
            <p className="text-xs font-mono text-muted leading-relaxed">
              Personal introduction, academic foundation at KIIT University,
              engineering philosophy, and long-term product focus.
            </p>
            <div className="h-[2px] w-12 bg-accent" />
          </div>

          {/* Right 9 Cols: Personal Intro Block Followed by KIIT / Academic Description */}
          <div className="lg:col-span-9 space-y-10">
            {/* Personal Intro Block Before the KIIT / Academic Description */}
            <div
              data-gsap-reveal
              className="card-surface p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
            >
              {/* 4:5 Portrait Frame — Stacked First on Mobile, Left Side on Desktop */}
              <div className="md:col-span-5 flex justify-center md:justify-start">
                <div
                  data-gsap-photo
                  className="portrait-frame-group relative w-56 sm:w-64 md:w-full max-w-[280px] aspect-4/5 shrink-0"
                >
                  <div
                    aria-hidden="true"
                    className="portrait-offset-outline absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-xs border border-accent/45 pointer-events-none"
                  />
                  <div className="photo-frame-animated relative w-full h-full rounded-xs border border-hairline bg-raised overflow-hidden flex flex-col justify-between">
                    {(!portraitLoaded || portraitError) && (
                      <div
                        aria-hidden="true"
                        className="relative z-0 flex-1 flex flex-col items-center justify-center p-6 text-center select-none"
                      >
                        <span className="font-display text-6xl text-accent-text leading-none">
                          {personal.monogram}
                        </span>
                        <span className="mono-kicker text-xs text-muted mt-3">
                          {personal.name}
                        </span>
                      </div>
                    )}
                    {!portraitError && (
                      <img
                        ref={portraitImgRef}
                        src={photo1200}
                        srcSet={`${photo600} 600w, ${photo1200} 1200w`}
                        sizes="(max-width: 767px) 240px, 280px"
                        width={600}
                        height={750}
                        loading="lazy"
                        decoding="async"
                        alt={aboutIntro.alt}
                        onLoad={() => setPortraitLoaded(true)}
                        onError={() => setPortraitError(true)}
                        data-loaded={portraitLoaded ? "true" : "false"}
                        className="photo-reveal-img absolute inset-0 z-10 w-full h-full object-cover motion-reduce:transition-none"
                      />
                    )}
                    <div className="relative z-20 mt-auto px-3.5 py-2 border-t border-hairline bg-surface/90 flex items-center justify-between text-xs font-mono text-muted">
                      <span className="truncate">{portraitCaption}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Short Personal Description read from src/data/personal.ts */}
              <div className="md:col-span-7 space-y-4">
                <div className="mono-kicker text-xs text-accent-text font-semibold">
                  PERSONAL INTRODUCTION
                </div>
                <h2 className="text-3xl sm:text-4xl font-display text-ink leading-tight">
                  {aboutIntro.heading}
                </h2>
                <div className="space-y-3">
                  {visibleIntroParagraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className={
                        index === 0
                          ? "body-prose-fluid text-ink font-medium"
                          : "body-prose-fluid text-muted"
                      }
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            {/* Existing KIIT / Academic Description Follows Unchanged */}
            <div
              data-gsap-reveal
              className="space-y-4 pb-8 border-b border-hairline"
            >
              <h2
                id="about-heading"
                className="section-heading-fluid text-ink text-balance"
              >
                Academic Foundation &{" "}
                <em className="italic text-accent-text font-normal">
                  Engineering
                </em>{" "}
                Direction
              </h2>
              <p className="body-prose-fluid text-ink font-medium">
                {personal.about.introduction}
              </p>
              <p className="body-prose-fluid text-muted">
                {personal.about.academicBackground}
              </p>
            </div>

            {/* Academic Record Block */}
            <AcademicRecord />

            {/* KIIT University Academic Identity Card */}
            <figure
              data-gsap-reveal
              className="card-surface overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch"
            >
              <div
                data-gsap-photo
                className="photo-frame-animated md:col-span-5 p-8 bg-raised border-b md:border-b-0 md:border-r border-hairline flex flex-col items-center justify-center relative group"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-warm-surface-gradient pointer-events-none"
                />
                <div className="relative w-44 h-36 rounded-xs bg-surface p-4 border border-hairline flex items-center justify-center transition-transform duration-500 ease-out group-hover:scale-105">
                  {!imgError ? (
                    <img
                      src={resolvedLogoSrc}
                      alt="Kalinga Institute of Industrial Technology (KIIT) Official Logo"
                      width={200}
                      height={150}
                      loading="lazy"
                      decoding="async"
                      onError={() => setImgError(true)}
                      className="max-w-full max-h-full w-auto h-auto object-contain"
                    />
                  ) : (
                    <span className="font-display text-2xl text-accent-text">
                      KIIT UNIVERSITY
                    </span>
                  )}
                </div>
              </div>

              <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-hairline text-xs font-mono text-muted">
                  <span className="inline-flex items-center gap-1.5 text-accent-text font-semibold">
                    <GraduationCap className="w-4 h-4" aria-hidden="true" />
                    <span>ACADEMIC INSTITUTION</span>
                  </span>
                  <span className="tabular-nums">EST. 1992</span>
                </div>

                <div className="space-y-1.5">
                  <div className="font-display text-2xl sm:text-3xl text-ink tracking-tight leading-tight">
                    {personal.institution}
                  </div>
                  <div className="text-xs font-mono text-accent-text font-semibold">
                    School of Computer Engineering · {personal.degree}
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono text-muted pt-1">
                    <MapPin
                      className="w-3.5 h-3.5 text-ember"
                      aria-hidden="true"
                    />
                    <span>Bhubaneswar, Odisha, India</span>
                  </div>
                </div>

                <figcaption className="pt-3 border-t border-hairline flex items-center justify-between gap-3 text-xs font-mono text-muted">
                  <span>{personal.about.editorialCaption}</span>
                  <span className="text-ink font-semibold shrink-0">
                    CSE · Core
                  </span>
                </figcaption>
              </div>
            </figure>

            {/* 2x2 Editorial Grid of Pillars with 1px Hairline Dividers */}
            <div
              data-gsap-reveal
              className="grid grid-cols-1 sm:grid-cols-2 gap-5"
            >
              <div className="card-interactive p-6 space-y-2.5">
                <div className="flex items-center gap-2 mono-kicker text-accent-text font-semibold">
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>01 / Academic Foundation</span>
                </div>
                <h3 className="text-2xl font-display text-ink">
                  {personal.degree}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {personal.institution}. Grounded in core computer science,
                  data structures, and systems design.
                </p>
              </div>

              <div className="card-interactive p-6 space-y-2.5">
                <div className="flex items-center gap-2 mono-kicker text-accent-text font-semibold">
                  <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>02 / Development Interests</span>
                </div>
                <h3 className="text-2xl font-display text-ink">
                  Web Development & Applied AI
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {personal.about.developmentInterests}
                </p>
              </div>

              <div className="card-interactive p-6 space-y-2.5">
                <div className="flex items-center gap-2 mono-kicker text-accent-text font-semibold">
                  <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>03 / Learning Philosophy</span>
                </div>
                <h3 className="text-2xl font-display text-ink">
                  First-Principles Engineering
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {personal.about.learningPhilosophy}
                </p>
              </div>

              <div className="card-interactive p-6 space-y-2.5">
                <div className="flex items-center gap-2 mono-kicker text-accent-text font-semibold">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>04 / Future Horizon</span>
                </div>
                <h3 className="text-2xl font-display text-ink">
                  High-Impact Product Engineering
                </h3>
                <p className="text-sm text-muted leading-relaxed">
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
