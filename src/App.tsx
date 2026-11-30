/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { PortfolioDataProvider } from "./hooks/usePortfolioData";
import { GitHubDataProvider } from "./hooks/useGitHubData";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { ContentStudioModal } from "./components/ContentStudioModal";
import { CursorFloatingTarget } from "./components/CursorFloatingTarget";
import { LayeredBackground } from "./components/LayeredBackground";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Education } from "./sections/Education";
import { Skills } from "./sections/Skills";
import { Projects } from "./sections/Projects";
import { GitHubArchive } from "./sections/GitHubArchive";
import { LeetCodeSection } from "./sections/LeetCodeSection";
import { CodingJourney } from "./sections/CodingJourney";
import { Timeline } from "./sections/Timeline";
import { Achievements } from "./sections/Achievements";
import { Contact } from "./sections/Contact";
import { registerGsapPlugins } from "./animations/gsapConfig";

const SECTION_IDS = [
  "home",
  "about",
  "education",
  "skills",
  "projects",
  "github-archive",
  "leetcode",
  "coding-journey",
  "timeline",
  "achievements",
  "contact",
];

function PortfolioLayout() {
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    try {
      const saved = localStorage.getItem("aarush_roy_theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch {
      // Ignore storage access errors
    }
    return "dark";
  });

  const [activeSection, setActiveSection] = useState<string>("home");

  useEffect(() => {
    registerGsapPlugins();
  }, []);

  // Sync dark class on <html> and persist in localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem("aarush_roy_theme", theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  // Active section scroll spy
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 240;
      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const id = SECTION_IDS[i];
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className="min-h-screen w-full max-w-full bg-[#f6f5f1] text-[#111318] dark:bg-[#0a0b10] dark:text-[#f3f4f8] transition-colors duration-300 overflow-x-clip relative">
      {/* Unified 6-Layer Lightweight Site Background System */}
      <LayeredBackground activeSection={activeSection} />

      {/* Skip-to-Content Link for Keyboard & Screen Reader Users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-blue-600 focus:text-white focus:font-mono focus:text-xs focus:font-semibold focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content" tabIndex={-1} className="relative z-20 w-full max-w-full overflow-x-clip focus:outline-none">
        <Hero theme={theme} onToggleTheme={toggleTheme} />
        <About />
        <Education />
        <Skills />
        <Projects />
        <GitHubArchive />
        <LeetCodeSection />
        <CodingJourney />
        <Timeline />
        <Achievements />
        <Contact />
      </main>

      <Footer />
      <ContentStudioModal />
      <CursorFloatingTarget />
    </div>
  );
}

export default function App() {
  return (
    <PortfolioDataProvider>
      <GitHubDataProvider>
        <PortfolioLayout />
      </GitHubDataProvider>
    </PortfolioDataProvider>
  );
}
