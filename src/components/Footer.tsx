import React from "react";
import { Link } from "react-router-dom";
import { ArrowUp, Github, Linkedin, Mail, SlidersHorizontal, Code } from "lucide-react";
import { usePortfolioData } from "../hooks/usePortfolioData";

export const Footer: React.FC = () => {
  const { personal, setIsStudioOpen, canUseStudio } = usePortfolioData();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-20 py-12 bg-surface text-muted border-t border-hairline">
      <div className="container-1200">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-hairline">
          {/* AR Monogram & Identity */}
          <div>
            <Link
              to="/"
              className="min-h-[44px] inline-flex items-center gap-2.5 text-xl tracking-tight text-ink font-display"
            >
              <span className="inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-mono font-semibold bg-accent text-on-accent rounded-xs">
                {personal.monogram}
              </span>
              <span>{personal.name}</span>
            </Link>
            <p className="text-xs font-mono text-muted mt-1">
              {personal.degree} · {personal.institution}
            </p>
          </div>

          {/* Multi-Page Navigation Links */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono uppercase tracking-[0.08em]"
          >
            {[
              { to: "/", label: "00 / Home" },
              { to: "/about", label: "01 / About" },
              { to: "/projects", label: "02 / Projects" },
              { to: "/github", label: "03 / GitHub" },
              { to: "/leetcode", label: "04 / LeetCode" },
              { to: "/achievements", label: "05 / Achievements" },
              { to: "/contact", label: "06 / Contact" },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="min-h-[44px] inline-flex items-center text-muted hover:text-ink transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Back to Top Interaction */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="btn-secondary cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono">
          <div>
            © {new Date().getFullYear()} {personal.name} · GRAPHITE & ACID EDITION
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {canUseStudio && (
              <button
                type="button"
                onClick={() => setIsStudioOpen(true)}
                className="min-h-[44px] inline-flex items-center gap-1.5 text-accent-text hover:underline cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Customize Data</span>
              </button>
            )}
            <a
              href="https://github.com/Aarushroy2007"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Primary GitHub Profile Aarushroy2007"
              className="min-h-[44px] inline-flex items-center gap-1 hover:text-ink transition-colors"
            >
              <Github className="w-3.5 h-3.5" aria-hidden="true" />
              <span>@Aarushroy2007</span>
            </a>
            <a
              href="https://github.com/Rikverse"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Secondary GitHub Profile Rikverse"
              className="min-h-[44px] inline-flex items-center gap-1 hover:text-ink transition-colors"
            >
              <Github className="w-3.5 h-3.5" aria-hidden="true" />
              <span>@Rikverse</span>
            </a>
            <a
              href={personal.leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode Profile Aarush2025"
              className="min-h-[44px] inline-flex items-center gap-1 hover:text-ink transition-colors"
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
                className="min-h-[44px] inline-flex items-center gap-1 hover:text-ink transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            )}
            <a
              href={`mailto:${personal.email}`}
              aria-label="Email Aarush Roy"
              className="min-h-[44px] inline-flex items-center gap-1 hover:text-ink transition-colors"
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
