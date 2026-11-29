import React, { useState, useEffect, useRef } from "react";
import { ArrowDownRight, Github, Linkedin, SlidersHorizontal, Code } from "lucide-react";
import { usePortfolioData } from "../hooks/usePortfolioData";
import { ThemeToggle } from "../components/ThemeToggle";
import { gsap, ScrollTrigger, registerGsapPlugins, prefersReducedMotion } from "../animations/gsapConfig";

interface HeroProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

export const Hero: React.FC<HeroProps> = ({ theme, onToggleTheme }) => {
  const { personal, setIsStudioOpen } = usePortfolioData();
  const [interestIndex, setInterestIndex] = useState(0);
  const heroRef = useRef<HTMLElement>(null);

  // Rotate interests smoothly
  useEffect(() => {
    if (!personal.interests.length) return;
    const interval = setInterval(() => {
      setInterestIndex((prev) => (prev + 1) % personal.interests.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [personal.interests]);

  // Signature Moment #1: GSAP Hero Text Mask Reveal + subtle element stagger using gsap.matchMedia()
  useEffect(() => {
    const container = heroRef.current;
    if (!container) return;
    registerGsapPlugins();

    if (prefersReducedMotion()) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        isMobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const { isDesktop } = context.conditions as { isDesktop: boolean };

        // 1. Signature Hero Text Mask Reveal (yPercent: 108 -> 0 inside overflow-hidden mask)
        gsap.fromTo(
          "[data-hero-mask-line]",
          { yPercent: 108, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: isDesktop ? 0.95 : 0.7,
            stagger: 0.1,
            ease: "power4.out",
            delay: 0.08,
          }
        );

        // 2. Subtle 16-20px fade/translate on supporting hero elements
        gsap.fromTo(
          "[data-hero-reveal]",
          { y: isDesktop ? 20 : 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: isDesktop ? 0.7 : 0.5,
            stagger: 0.08,
            ease: "power3.out",
            delay: 0.22,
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

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      aria-labelledby="hero-main-heading"
      className="relative min-h-screen pt-28 pb-16 flex flex-col justify-between bg-architectural-grid overflow-hidden border-b border-slate-300/80 dark:border-white/10"
    >
      {/* Subtle Ambient Radial Glow (disabled on mobile/touch for performance) */}
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute -top-40 right-1/4 w-[520px] h-[520px] rounded-full bg-[#4f7cff]/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute bottom-0 left-10 w-[380px] h-[380px] rounded-full bg-[#8b5cf6]/10 blur-[120px]"
      />

      <div className="container-1200 w-full my-auto">
        {/* Utility Workspace Bar (Theme Toggle & Content Studio Trigger) */}
        <div
          data-hero-reveal
          className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-slate-300/80 dark:border-white/10"
        >
          <div className="mono-kicker flex flex-wrap items-center gap-2 text-xs text-[#525767] dark:text-[#949bb0]">
            <span>00 / PORTFOLIO</span>
            <span aria-hidden="true">·</span>
            <span>{personal.degree}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#2557d6] dark:text-[#4f7cff] font-semibold">KIIT</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsStudioOpen(true)}
              className="inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 text-xs font-medium rounded-md border border-slate-300/80 dark:border-white/10 bg-white/90 dark:bg-[#12141c]/90 text-[#12141c] dark:text-[#e8eaf0] hover:border-[#2557d6] dark:hover:border-[#4f7cff] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#2557d6] dark:text-[#4f7cff]" />
              <span>Customize Content</span>
            </button>
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          </div>
        </div>

        {/* Main Editorial Hero Content with Signature Text Mask Reveal */}
        <div className="space-y-8">
          <div className="space-y-5">
            <div className="overflow-hidden">
              <p
                data-hero-mask-line
                className="mono-kicker text-xs sm:text-sm font-semibold text-[#2557d6] dark:text-[#4f7cff]"
              >
                {personal.greeting}
              </p>
            </div>

            {/* Single H1 on the page with fluid clamp(3.5rem, 11.5vw, 10.5rem) and mask reveal */}
            <div className="overflow-hidden py-1">
              <h1
                id="hero-main-heading"
                data-hero-mask-line
                className="hero-display-fluid font-bold text-[#12141c] dark:text-[#e8eaf0] text-balance"
              >
                {personal.name}
              </h1>
            </div>

            <div className="overflow-hidden">
              <p
                data-hero-mask-line
                className="font-display text-xl sm:text-3xl lg:text-4xl font-semibold text-[#12141c]/90 dark:text-[#e8eaf0]/90 tracking-tight text-balance"
              >
                {personal.role}
              </p>
            </div>

            <p
              data-hero-reveal
              className="body-prose-fluid text-[#525767] dark:text-[#949bb0]"
            >
              {personal.heroSummary}
            </p>

            {/* Dynamic Rotating Interest Focus Line */}
            <div
              data-hero-reveal
              className="pt-2 flex flex-wrap items-center gap-2.5 text-xs sm:text-sm font-mono text-[#525767] dark:text-[#949bb0]"
            >
              <span className="mono-kicker text-xs">Current Focus</span>
              <span aria-hidden="true">/</span>
              <span
                key={interestIndex}
                className="text-[#12141c] dark:text-white font-semibold underline decoration-[#2557d6] dark:decoration-[#4f7cff] decoration-2 underline-offset-4 transition-opacity duration-200"
              >
                {personal.interests[interestIndex]}
              </span>
            </div>
          </div>

          {/* CTAs & Social Profiles (All touch targets >= 44px) */}
          <div
            data-hero-reveal
            className="pt-6 flex flex-wrap items-center justify-between gap-6 border-t border-slate-300/80 dark:border-white/10"
          >
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                onClick={(e) => scrollToSection(e, "projects")}
                className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 text-sm font-semibold text-white bg-[#2557d6] dark:bg-[#4f7cff] hover:opacity-95 rounded-md transition-opacity duration-150 whitespace-nowrap shrink-0"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, "contact")}
                className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 text-sm font-semibold text-[#12141c] dark:text-[#e8eaf0] bg-white dark:bg-[#12141c] border border-slate-300/90 dark:border-white/10 hover:border-[#2557d6] dark:hover:border-[#4f7cff] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Get in Touch</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs font-medium text-[#525767] dark:text-[#949bb0]">
              <a
                href="https://github.com/Aarushroy2007"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Aarush Roy primary GitHub profile @Aarushroy2007"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-2 hover:text-[#12141c] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <Github className="w-4 h-4" />
                <span>@Aarushroy2007</span>
              </a>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                ·
              </span>
              <a
                href="https://github.com/Rikverse"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Aarush Roy secondary GitHub profile @Rikverse"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-2 hover:text-[#12141c] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <Github className="w-4 h-4" />
                <span>@Rikverse</span>
              </a>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                ·
              </span>
              <a
                href={personal.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Aarush Roy LeetCode profile @Aarush2025"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-2 hover:text-[#12141c] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <Code className="w-4 h-4" />
                <span>LeetCode</span>
              </a>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                ·
              </span>
              <a
                href={personal.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Aarush Roy LinkedIn profile"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-2 hover:text-[#12141c] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        {/* Full-Width Key Discipline Row Below Hero */}
        <div
          data-hero-reveal
          className="mt-14 pt-8 border-t border-slate-300/80 dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <div>
            <div className="mono-kicker text-[11px] text-[#525767] dark:text-[#949bb0] mb-1">
              Academic Track
            </div>
            <div className="text-sm font-semibold text-[#12141c] dark:text-[#e8eaf0]">
              B.Tech CSE (Core) · KIIT
            </div>
          </div>
          <div>
            <div className="mono-kicker text-[11px] text-[#525767] dark:text-[#949bb0] mb-1">
              Core Languages
            </div>
            <div className="text-sm font-semibold text-[#12141c] dark:text-[#e8eaf0]">
              C · Java · Python · JavaScript
            </div>
          </div>
          <div>
            <div className="mono-kicker text-[11px] text-[#525767] dark:text-[#949bb0] mb-1">
              Full-Stack & Systems
            </div>
            <div className="text-sm font-semibold text-[#12141c] dark:text-[#e8eaf0]">
              React · TypeScript · Node.js · Rust · SQL
            </div>
          </div>
          <div className="flex items-center justify-between sm:justify-start lg:justify-end">
            <a
              href="#about"
              onClick={(e) => scrollToSection(e, "about")}
              className="inline-flex items-center gap-2 min-h-[44px] mono-kicker text-xs font-semibold text-[#2557d6] dark:text-[#4f7cff] hover:underline"
            >
              <span>Scroll to Explore</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
