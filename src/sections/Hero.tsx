import React, { useState, useEffect, useRef, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDownRight,
  ArrowRight,
  Github,
  Linkedin,
  SlidersHorizontal,
  Code,
} from "lucide-react";
import { usePortfolioData } from "../hooks/usePortfolioData";
import { resolveAssetUrl } from "../components/FeaturedGitHubProjectCard";
import { MarqueeStrip } from "../components/MarqueeStrip";
import {
  gsap,
  ScrollTrigger,
  registerGsapPlugins,
  prefersReducedMotion,
} from "../animations/gsapConfig";

const HERO_STACK_ORDER = [
  "C",
  "Java",
  "Python",
  "JavaScript",
  "React",
  "TypeScript",
  "Tailwind",
  "GSAP",
];

function formatKolkataTime(): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })
      .format(new Date())
      .toUpperCase();
  } catch {
    return "";
  }
}

export const Hero: React.FC = () => {
  const { personal, skillCategories, setIsStudioOpen, canUseStudio } =
    usePortfolioData();
  const [interestIndex, setInterestIndex] = useState(0);
  const [photoLoaded, setPhotoLoaded] = useState(false);
  const [photoError, setPhotoError] = useState(false);
  const [localTime, setLocalTime] = useState<string>(() => formatKolkataTime());

  const heroRef = useRef<HTMLElement>(null);
  const desktopImgRef = useRef<HTMLImageElement>(null);
  const mobileImgRef = useRef<HTMLImageElement>(null);
  const desktopPortraitFrameRef = useRef<HTMLDivElement>(null);

  const handlePortraitMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion() || !desktopPortraitFrameRef.current) return;
    const rect = desktopPortraitFrameRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(desktopPortraitFrameRef.current, {
      rotateY: relX * 8,
      rotateX: -relY * 8,
      transformPerspective: 900,
      duration: 0.4,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const handlePortraitMouseLeave = () => {
    if (!desktopPortraitFrameRef.current) return;
    gsap.to(desktopPortraitFrameRef.current, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.6,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  // Check if cached image is already complete on mount
  useEffect(() => {
    if (
      (desktopImgRef.current?.complete &&
        desktopImgRef.current?.naturalWidth > 0) ||
      (mobileImgRef.current?.complete &&
        mobileImgRef.current?.naturalWidth > 0)
    ) {
      setPhotoLoaded(true);
    }
  }, []);

  // Live local time (Asia/Kolkata), updated every 30 seconds
  useEffect(() => {
    setLocalTime(formatKolkataTime());
    const timer = window.setInterval(() => {
      setLocalTime(formatKolkataTime());
    }, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  // Rotate interests on desktop (>= 768px) only; static on mobile & prefers-reduced-motion
  useEffect(() => {
    if (!personal.interests.length || typeof window === "undefined") return;
    if (prefersReducedMotion()) return;
    const desktopMq = window.matchMedia("(min-width: 768px)");
    if (!desktopMq.matches) return;

    const interval = window.setInterval(() => {
      setInterestIndex((prev) => (prev + 1) % personal.interests.length);
    }, 3200);
    return () => window.clearInterval(interval);
  }, [personal.interests]);

  // Derive stack items from src/data/ (personal.codingJourney.primaryLanguages + skillCategories)
  const stackTickerItems = useMemo(() => {
    const rawPool = [
      ...personal.codingJourney.primaryLanguages,
      ...skillCategories.flatMap((cat) => cat.skills.map((s) => s.name)),
    ].join(" · ");

    const matched = HERO_STACK_ORDER.filter((token) =>
      rawPool.toLowerCase().includes(token.toLowerCase())
    );
    return matched.length > 0 ? matched : HERO_STACK_ORDER;
  }, [personal.codingJourney.primaryLanguages, skillCategories]);

  // Hero Text Mask Reveal — LCP Safe (NO opacity: 0 on heading or intro; animates yPercent inside overflow-hidden only)
  useEffect(() => {
    const container = heroRef.current;
    if (!container) return;
    registerGsapPlugins();

    if (prefersReducedMotion()) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop:
          "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        isMobile:
          "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const { isDesktop } = context.conditions as { isDesktop: boolean };

        gsap.fromTo(
          "[data-hero-mask-line]",
          { yPercent: 102 },
          {
            yPercent: 0,
            duration: isDesktop ? 0.85 : 0.65,
            stagger: 0.08,
            ease: "power4.out",
          }
        );

        gsap.fromTo(
          "[data-hero-secondary]",
          { y: isDesktop ? 16 : 8, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: isDesktop ? 0.65 : 0.48,
            stagger: 0.07,
            ease: "power3.out",
          }
        );

        gsap.fromTo(
          "[data-hero-portrait-frame]",
          {
            clipPath: "inset(10% 0% 10% 0%)",
            scale: 0.96,
            y: isDesktop ? 22 : 10,
          },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            y: 0,
            duration: isDesktop ? 0.92 : 0.65,
            ease: "power3.out",
          }
        );
      },
      container
    );

    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }

    return () => mm.revert();
  }, []);

  const nameParts = personal.name.trim().split(/\s+/);
  const firstName = nameParts.slice(0, -1).join(" ") || personal.name;
  const lastName = nameParts.length > 1 ? nameParts[nameParts.length - 1] : "";

  const photo1200 = resolveAssetUrl(
    personal.aboutIntro?.photo || "/src/assets/images/aarush-roy.webp"
  );
  const photo600 = resolveAssetUrl(
    personal.aboutIntro?.photo600 || "/src/assets/images/aarush-roy-600.webp"
  );
  const photoAlt = personal.aboutIntro?.alt || `Portrait of ${personal.name}`;
  const portraitCaption = `${personal.name} · ${personal.location}`;
  const trimmedLinkedin = personal.linkedinUrl?.trim() || "";

  // Format "Bhubaneswar, India" -> "Bhubaneswar, IN"
  const shortLocation = personal.location.replace(/,\s*India$/i, ", IN");

  return (
    <section
      id="home"
      data-cursor-trail
      ref={heroRef}
      aria-labelledby="hero-main-heading"
      className="relative min-h-[86vh] pt-28 pb-12 flex flex-col justify-between overflow-hidden border-b border-hairline"
    >
      <div className="container-1200 w-full my-auto">
        {/* Rule 1 of 2: Top Utility Bar (KIIT mentioned once here; live Asia/Kolkata local time on right) */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-8 lg:mb-10 border-b border-hairline">
          <div className="mono-kicker flex flex-wrap items-center gap-2.5 text-xs text-muted">
            <span
              aria-hidden="true"
              className="inline-block w-2 h-2 rounded-full bg-ember"
            />
            <span className="text-ink font-semibold">PORTFOLIO</span>
            <span aria-hidden="true">·</span>
            <span className="text-accent-text font-semibold">
              KIIT UNIVERSITY
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="mono-kicker text-xs text-muted tabular-nums">
              <span className="text-ink font-medium">{shortLocation}</span>
              {localTime && (
                <>
                  <span aria-hidden="true" className="mx-2">
                    ·
                  </span>
                  <span>{localTime} IST</span>
                </>
              )}
            </div>

            {canUseStudio && (
              <button
                type="button"
                onClick={() => setIsStudioOpen(true)}
                className="btn-secondary cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-accent-text" />
                <span>Customize Content</span>
              </button>
            )}
          </div>
        </div>

        {/* 12-Column Hero Grid: Text in Cols 1-7, Portrait in Cols 8-12 (380-440px wide, 4:5) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column (Cols 1-7): Greeting, Giant Name aligned with lower third of portrait, Quiet Role Subtitle, Bio, CTAs & Current Focus */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            {/* Mobile Top Row: Portrait (120-140px) beside Greeting + Giant Name */}
            <div className="flex items-end justify-between gap-4 lg:block lg:pt-14 xl:pt-20">
              <div className="min-w-0 flex-1 space-y-2">
                <div className="overflow-hidden pb-[0.14em] -mb-[0.14em]">
                  <p
                    data-hero-mask-line
                    className="mono-kicker text-xs font-semibold text-accent-text"
                  >
                    {personal.greeting}
                  </p>
                </div>

                {/* Single Giant H1 in Instrument Serif — baseline aligns with lower third of desktop portrait */}
                <div className="overflow-hidden py-0.5 pb-[0.14em] -mb-[0.14em] [font-size:clamp(3.5rem,12vw,11.25rem)]">
                  <h1
                    id="hero-main-heading"
                    data-hero-mask-line
                    tabIndex={-1}
                    className="hero-display-fluid text-ink text-balance focus:outline-none"
                  >
                    {firstName}{" "}
                    {lastName && (
                      <em className="italic text-accent-text font-normal">
                        {lastName}
                      </em>
                    )}
                  </h1>
                </div>
              </div>

              {/* Mobile Portrait (~120-140px wide, 4:5 aspect ratio) beside greeting and name */}
              {/* Note: a background-removed or warm-backdrop studio photo would look even better inside this warm cream matte frame. */}
              <div
                data-hero-portrait-frame
                className="portrait-frame-group lg:hidden relative shrink-0 w-[120px] sm:w-[136px] aspect-4/5"
              >
                <div
                  aria-hidden="true"
                  className="portrait-offset-outline absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-xs border border-accent/45 pointer-events-none"
                />
                <div className="hero-portrait-matte relative w-full h-full rounded-xs p-1.5 overflow-hidden flex items-center justify-center">
                  <div className="photo-frame-animated relative w-full h-full rounded-[2px] overflow-hidden flex items-center justify-center bg-warm-surface-gradient">
                    {(!photoLoaded || photoError) && (
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 flex flex-col items-center justify-center bg-warm-surface-gradient text-ink select-none"
                      >
                        <span className="font-display text-3xl text-accent-text leading-none">
                          {personal.monogram}
                        </span>
                      </div>
                    )}
                    {!photoError && (
                      <img
                        ref={mobileImgRef}
                        src={photo1200}
                        srcSet={`${photo600} 600w, ${photo1200} 1200w`}
                        sizes="(max-width: 1023px) 136px, 420px"
                        width={600}
                        height={750}
                        fetchPriority="high"
                        decoding="async"
                        alt={photoAlt}
                        onLoad={() => setPhotoLoaded(true)}
                        onError={() => setPhotoError(true)}
                        data-loaded={photoLoaded ? "true" : "false"}
                        className="photo-reveal-img relative z-10 w-full h-full object-cover motion-reduce:transition-none"
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Quiet Role Subtitle: clamp(1.25rem, 2.4vw, 2rem), same font family */}
            <div className="overflow-hidden mt-4 pb-[0.14em] -mb-[0.14em] [font-size:clamp(1.25rem,2.4vw,2rem)]">
              <p
                data-hero-mask-line
                className="hero-role-subtitle text-ink/90 text-balance"
              >
                {personal.role}
              </p>
            </div>

            {/* Hero Intro Paragraph */}
            <p className="body-prose-fluid text-muted mt-4">
              {personal.heroSummary}
            </p>

            {/* CTAs & Social Profiles (No horizontal rule above; full-width stacked on mobile) */}
            <div data-hero-secondary className="mt-7 space-y-4">
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-4">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
                  <Link
                    to="/projects"
                    className="btn-primary group w-full sm:w-auto whitespace-nowrap shrink-0"
                  >
                    <span>Explore Projects</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>

                  <Link
                    to="/contact"
                    className="btn-secondary group w-full sm:w-auto whitespace-nowrap shrink-0"
                  >
                    <span>Get in Touch</span>
                    <ArrowDownRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs font-mono text-muted">
                  <Link
                    to="/github"
                    aria-label="GitHub"
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-2 hover:text-ink transition-colors whitespace-nowrap shrink-0"
                  >
                    <Github
                      className="w-4 h-4 text-accent-text"
                      aria-hidden="true"
                    />
                    <span>GitHub</span>
                  </Link>
                  <span aria-hidden="true" className="text-muted">
                    ·
                  </span>
                  <Link
                    to="/leetcode"
                    aria-label="LeetCode"
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-2 hover:text-ink transition-colors whitespace-nowrap shrink-0"
                  >
                    <Code
                      className="w-4 h-4 text-accent-text"
                      aria-hidden="true"
                    />
                    <span>LeetCode</span>
                  </Link>
                  {trimmedLinkedin && (
                    <>
                      <span aria-hidden="true" className="text-muted">
                        ·
                      </span>
                      <a
                        href={trimmedLinkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="inline-flex items-center gap-1.5 min-h-[44px] px-2 hover:text-ink transition-colors whitespace-nowrap shrink-0"
                      >
                        <Linkedin
                          className="w-4 h-4 text-accent-text"
                          aria-hidden="true"
                        />
                        <span>LinkedIn</span>
                      </a>
                    </>
                  )}
                </div>
              </div>

              {/* "Current Focus": one small line under the CTAs; static on mobile */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-muted">
                <span className="mono-kicker text-xs text-muted">
                  Current Focus:
                </span>
                <span className="md:hidden text-ink font-medium">
                  {personal.interests.slice(0, 3).join(" · ")}
                </span>
                <span
                  key={interestIndex}
                  className="hidden md:inline-block text-accent-text font-semibold transition-opacity duration-200"
                >
                  {personal.interests[interestIndex]}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column (Cols 8-12): Desktop 4:5 Portrait Frame (~380-440px wide) with Accent Offset Outline & Vertical Rotated Mono Caption */}
          <div
            data-hero-secondary
            className="hidden lg:flex lg:col-span-5 items-start justify-end gap-3"
          >
            {/*
              Desktop Portrait Frame with thin warm cream matte (11px padding in #f6ece0 on dark / #fffaf2 on light),
              1px warm hairline border, and soft amber/peach glow behind it.
              Note: replacing the portrait asset with a background-removed or warm-backdrop studio photo
              would look even better against the Studio Light theme.
            */}
            <div
              ref={desktopPortraitFrameRef}
              data-hero-portrait-frame
              onMouseMove={handlePortraitMouseMove}
              onMouseLeave={handlePortraitMouseLeave}
              className="portrait-frame-group animate-portrait-float relative w-full max-w-[380px] xl:max-w-[420px] aspect-4/5 shrink-0 will-change-transform"
            >
              {/* Accent Offset Outline */}
              <div
                aria-hidden="true"
                className="portrait-offset-outline absolute inset-0 translate-x-3 translate-y-3 rounded-xs border border-accent/55 pointer-events-none"
              />

              <div className="hero-portrait-matte relative w-full h-full rounded-xs p-[11px] overflow-hidden flex items-center justify-center">
                <div className="photo-frame-animated relative w-full h-full rounded-[2px] overflow-hidden flex items-center justify-center bg-warm-surface-gradient">
                  {(!photoLoaded || photoError) && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-warm-surface-gradient select-none"
                    >
                      <span className="font-display text-6xl text-accent-text leading-none">
                        {personal.monogram}
                      </span>
                      <span className="mono-kicker text-xs text-muted mt-3">
                        {personal.name}
                      </span>
                    </div>
                  )}

                  {!photoError && (
                    <img
                      ref={desktopImgRef}
                      src={photo1200}
                      srcSet={`${photo600} 600w, ${photo1200} 1200w`}
                      sizes="(max-width: 1023px) 136px, 420px"
                      width={600}
                      height={750}
                      fetchPriority="high"
                      decoding="async"
                      alt={photoAlt}
                      onLoad={() => setPhotoLoaded(true)}
                      onError={() => setPhotoError(true)}
                      data-loaded={photoLoaded ? "true" : "false"}
                      className="photo-reveal-img relative z-10 w-full h-full object-cover motion-reduce:transition-none"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Thin Vertical Mono Caption along the Portrait's Edge (Rotated 90 degrees, min 12px) */}
            <div
              aria-hidden="true"
              className="shrink-0 pt-2 select-none flex items-center"
            >
              <span
                className="mono-kicker text-xs text-muted whitespace-nowrap"
                style={{
                  writingMode: "vertical-rl",
                  transform: "rotate(180deg)",
                }}
              >
                {portraitCaption}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Stack Marquee Ticker + Desktop Transform-Only Scroll Cue (No extra horizontal rules) */}
        <div
          data-hero-secondary
          className="mt-12 lg:mt-14 flex items-center justify-between gap-6"
        >
          <div className="min-w-0 flex-1">
            <MarqueeStrip
              slim
              items={stackTickerItems}
              ariaLabel="Core programming languages and web engineering stack"
            />
          </div>

          {/* Desktop-Only "Scroll" Mono Cue with Transform-Axis Moving Line */}
          <div
            aria-hidden="true"
            className="hidden lg:flex items-center gap-3 shrink-0 pl-2"
          >
            <span className="mono-kicker text-xs text-muted">Scroll</span>
            <div className="relative w-[1px] h-9 bg-hairline overflow-hidden">
              <div className="w-full h-full bg-accent animate-scroll-cue-line" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
