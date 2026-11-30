import React, { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { usePortfolioData } from "../hooks/usePortfolioData";

interface NavbarProps {
  activeSection: string;
}

const PRIMARY_NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "github-archive", label: "GitHub" },
  { id: "leetcode", label: "LeetCode" },
  { id: "coding-journey", label: "Journey" },
];

const MOBILE_NAV_ITEMS = [
  { id: "home", label: "00 / Home" },
  { id: "about", label: "01 / About" },
  { id: "education", label: "02 / Education Journey" },
  { id: "skills", label: "03 / Technical Skills" },
  { id: "projects", label: "04 / Featured Projects" },
  { id: "github-archive", label: "05 / GitHub Archive" },
  { id: "leetcode", label: "06 / LeetCode" },
  { id: "coding-journey", label: "07 / Coding Journey" },
  { id: "timeline", label: "08 / Timeline" },
  { id: "achievements", label: "09 / Achievements" },
  { id: "contact", label: "10 / Contact" },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const { personal } = usePortfolioData();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Keyboard Escape and Focus Trap inside mobile menu
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        toggleBtnRef.current?.focus();
        return;
      }

      if (e.key === "Tab" && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
        scrolled
          ? "bg-[#f6f5f1]/92 dark:bg-[#0a0b10]/92 backdrop-blur-md border-b border-slate-300/80 dark:border-white/10 py-2.5"
          : "bg-transparent py-4"
      }`}
    >
      <div className="container-1200 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#home"
          onClick={(e) => scrollToSection(e, "home")}
          className="min-h-[44px] inline-flex items-center text-lg font-bold tracking-tight text-[#12141c] dark:text-[#e8eaf0] whitespace-nowrap shrink-0 font-display"
        >
          {personal.monogram} · {personal.name}
        </a>

        {/* Zone 2: Concise single-line text navigation tabs */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive =
              activeSection === item.id ||
              (item.id === "about" && activeSection === "education") ||
              (item.id === "coding-journey" && activeSection === "timeline");
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollToSection(e, item.id)}
                className={`relative min-h-[44px] inline-flex items-center py-1 transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? "text-[#2557d6] dark:text-[#4f7cff]"
                    : "text-[#525767] dark:text-[#949bb0] hover:text-[#12141c] dark:hover:text-white"
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-1.5 left-0 right-0 h-[1.5px] bg-[#2557d6] dark:bg-[#4f7cff] transition-transform duration-200 origin-left ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action on desktop, mobile toggle on mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, "contact")}
            className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-4 py-2 text-xs font-semibold text-white bg-[#2557d6] dark:bg-[#4f7cff] hover:opacity-95 rounded-md transition-opacity duration-150 whitespace-nowrap shrink-0"
          >
            Get in Touch
          </a>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-slate-300/80 dark:border-white/10 text-[#12141c] dark:text-[#e8eaf0] hover:bg-slate-200/60 dark:hover:bg-[#1a1d28] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer with Framer Motion, Esc to close & Focus Trap */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            ref={drawerRef}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="md:hidden bg-[#ffffff] dark:bg-[#12141c] border-b border-slate-300/80 dark:border-white/10 px-6 py-5 shadow-xl"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
              {MOBILE_NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => scrollToSection(e, item.id)}
                    className={`min-h-[44px] flex items-center py-2 text-sm font-mono border-b border-slate-200/70 dark:border-white/5 transition-colors ${
                      isActive
                        ? "text-[#2557d6] dark:text-[#4f7cff] font-semibold"
                        : "text-[#12141c] dark:text-[#e8eaf0]"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
