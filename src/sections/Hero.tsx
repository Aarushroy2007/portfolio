import React, { useState, useEffect, useRef } from "react";
import { ArrowDownRight, Github, Linkedin, SlidersHorizontal, Code } from "lucide-react";
import { usePortfolioData } from "../hooks/usePortfolioData";
import { ThemeToggle } from "../components/ThemeToggle";
import { gsap, registerGsapPlugins, prefersReducedMotion } from "../animations/gsapConfig";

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

  // GSAP Hero Entrance Animation
  useEffect(() => {
    if (!heroRef.current) return;
    registerGsapPlugins();
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-hero-reveal]",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          delay: 0.15,
        }
      );
    }, heroRef.current);

    return () => ctx.revert();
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
      className="relative min-h-screen pt-28 pb-16 flex flex-col justify-between bg-architectural-grid overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80"
    >
      {/* Subtle Ambient Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-1/4 w-[520px] h-[520px] rounded-full bg-blue-600/10 dark:bg-blue-500/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-10 w-[380px] h-[380px] rounded-full bg-violet-600/8 dark:bg-violet-500/10 blur-[120px]"
      />

      <div className="max-w-7xl mx-auto px-6 w-full my-auto">
        {/* Utility Workspace Bar (Theme Toggle & Content Studio Trigger) */}
        <div
          data-hero-reveal
          className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-slate-200/70 dark:border-slate-800/70"
        >
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-600 dark:text-slate-400">
            <span>{personal.greeting.toUpperCase()}</span>
            <span aria-hidden="true">·</span>
            <span>{personal.degree}</span>
            <span aria-hidden="true">·</span>
            <span className="text-blue-600 dark:text-blue-400 font-medium">KIIT</span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsStudioOpen(true)}
              className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 hover:border-blue-500/50 hover:text-slate-950 dark:hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-blue-500" />
              <span>Customize Content</span>
            </button>
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          </div>
        </div>

        {/* Main Editorial Hero Content */}
        <div className="max-w-4xl space-y-8">
          <div className="space-y-5">
            <p
              data-hero-reveal
              className="text-xs sm:text-sm font-mono tracking-wider text-blue-600 dark:text-blue-400"
            >
              {personal.greeting}
            </p>

            <h1
              data-hero-reveal
              className="text-5xl sm:text-7xl lg:text-[5.25rem] font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.02] text-balance"
            >
              {personal.name}
            </h1>

            <p
              data-hero-reveal
              className="text-xl sm:text-2xl lg:text-3xl font-medium text-slate-700 dark:text-slate-300 tracking-tight text-balance"
            >
              {personal.role}
            </p>

            <p
              data-hero-reveal
              className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl"
            >
              {personal.heroSummary}
            </p>

            {/* Dynamic Rotating Interest Focus Line */}
            <div
              data-hero-reveal
              className="pt-2 flex flex-wrap items-center gap-2.5 text-xs sm:text-sm font-mono text-slate-500 dark:text-slate-400"
            >
              <span>Current Focus</span>
              <span aria-hidden="true">/</span>
              <span
                key={interestIndex}
                className="text-slate-950 dark:text-white font-semibold underline decoration-blue-500/60 decoration-2 underline-offset-4 transition-opacity duration-200"
              >
                {personal.interests[interestIndex]}
              </span>
            </div>
          </div>

          {/* CTAs & Social Profiles */}
          <div
            data-hero-reveal
            className="pt-6 flex flex-wrap items-center justify-between gap-6 border-t border-slate-200/80 dark:border-slate-800/80"
          >
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                onClick={(e) => scrollToSection(e, "projects")}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 shadow-sm"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, "contact")}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 hover:border-blue-500/60 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Get in Touch</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600 dark:text-slate-400">
              <a
                href="https://github.com/Aarushroy2007"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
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
                className="inline-flex items-center gap-1.5 hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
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
                className="inline-flex items-center gap-1.5 hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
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
                className="inline-flex items-center gap-1.5 hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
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
          className="mt-14 pt-8 border-t border-slate-200/80 dark:border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <div>
            <div className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-1">
              Academic Track
            </div>
            <div className="text-sm font-semibold text-slate-900 dark:text-white">
              B.Tech CSE (Core) · KIIT
            </div>
          </div>
          <div>
            <div className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-1">
              Core Languages
            </div>
            <div className="text-sm font-semibold text-slate-900 dark:text-white">
              C · Java · Python · JavaScript
            </div>
          </div>
          <div>
            <div className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-1">
              Full-Stack & Systems
            </div>
            <div className="text-sm font-semibold text-slate-900 dark:text-white">
              React · TypeScript · Node.js · Rust · SQL
            </div>
          </div>
          <div className="flex items-center justify-between sm:justify-start lg:justify-end">
            <a
              href="#about"
              onClick={(e) => scrollToSection(e, "about")}
              className="inline-flex items-center gap-2 text-xs font-mono text-blue-600 dark:text-blue-400 hover:underline"
            >
              <span>Scroll to Explore</span>
              <ArrowDownRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
