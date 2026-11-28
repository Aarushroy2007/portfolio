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
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Education } from "./sections/Education";
import { Skills } from "./sections/Skills";
import { Projects } from "./sections/Projects";
import { GitHubArchive } from "./sections/GitHubArchive";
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
      // Ignore
    }
    return "dark";
  });

  const [activeSection, setActiveSection] = useState<string>("home");

  useEffect(() => {
    registerGsapPlugins();
  }, []);

  // Sync dark class on <html>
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
      // Ignore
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
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#060911] dark:text-slate-100 transition-colors duration-300">
      <Navbar activeSection={activeSection} />
      <main>
        <Hero theme={theme} onToggleTheme={toggleTheme} />
        <About />
        <Education />
        <Skills />
        <Projects />
        <GitHubArchive />
        <CodingJourney />
        <Timeline />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <ContentStudioModal />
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
