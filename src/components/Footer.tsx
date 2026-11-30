import React from "react";
import { ArrowUp, Github, Linkedin, Mail, SlidersHorizontal, Code } from "lucide-react";
import { usePortfolioData } from "../hooks/usePortfolioData";

export const Footer: React.FC = () => {
  const { personal, setIsStudioOpen } = usePortfolioData();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative z-20 py-12 bg-white dark:bg-[#08090e] text-[#525767] dark:text-[#949bb0] border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="container-1200">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-slate-200/80 dark:border-slate-800/80">
          {/* AR Monogram & Identity */}
          <div>
            <a
              href="#home"
              onClick={(e) => scrollToSection(e, "home")}
              className="min-h-[44px] inline-flex items-center text-lg font-bold tracking-tight text-slate-950 dark:text-white font-display"
            >
              {personal.monogram} · {personal.name}
            </a>
            <p className="text-xs text-[#525767] dark:text-[#949bb0] mt-1">
              {personal.degree} · {personal.institution}
            </p>
          </div>

          {/* Quick Section Navigation Links */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium"
          >
            {[
              { id: "home", label: "Home" },
              { id: "about", label: "About" },
              { id: "education", label: "Education" },
              { id: "skills", label: "Skills" },
              { id: "projects", label: "Projects" },
              { id: "github-archive", label: "GitHub Archive" },
              { id: "leetcode", label: "LeetCode" },
              { id: "coding-journey", label: "Journey" },
              { id: "timeline", label: "Timeline" },
              { id: "achievements", label: "Achievements" },
              { id: "contact", label: "Contact" },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollToSection(e, item.id)}
                className="min-h-[44px] inline-flex items-center hover:text-slate-950 dark:hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Back to Top Interaction */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-800 text-[#111318] dark:text-slate-300 hover:border-blue-500 hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <div>
            © {new Date().getFullYear()} {personal.name}. Crafted with React, TypeScript, Tailwind CSS & GSAP.
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setIsStudioOpen(true)}
              className="min-h-[44px] inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Customize Portfolio Data</span>
            </button>
            <a
              href="https://github.com/Aarushroy2007"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Primary GitHub Profile Aarushroy2007"
              className="min-h-[44px] inline-flex items-center gap-1 hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              <Github className="w-3.5 h-3.5" aria-hidden="true" />
              <span>@Aarushroy2007</span>
            </a>
            <a
              href="https://github.com/Rikverse"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Secondary GitHub Profile Rikverse"
              className="min-h-[44px] inline-flex items-center gap-1 hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              <Github className="w-3.5 h-3.5" aria-hidden="true" />
              <span>@Rikverse</span>
            </a>
            <a
              href={personal.leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode Profile Aarush2025"
              className="min-h-[44px] inline-flex items-center gap-1 hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              <Code className="w-3.5 h-3.5" aria-hidden="true" />
              <span>LeetCode</span>
            </a>
            {personal.linkedinUrl && (
              <a
                href={personal.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="min-h-[44px] inline-flex items-center gap-1 hover:text-slate-950 dark:hover:text-white transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            )}
            <a
              href={`mailto:${personal.email}`}
              aria-label="Email Aarush Roy"
              className="min-h-[44px] inline-flex items-center gap-1 hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
