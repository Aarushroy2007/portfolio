import React, { useState, useEffect, useRef } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { usePortfolioData } from "../hooks/usePortfolioData";
import { useTheme } from "../context/ThemeContext";
import { ThemeToggle } from "./ThemeToggle";

const NAV_ITEMS = [
  { to: "/", index: "00", label: "Home", end: true },
  { to: "/about", index: "01", label: "About" },
  { to: "/projects", index: "02", label: "Projects" },
  { to: "/github", index: "03", label: "GitHub" },
  { to: "/leetcode", index: "04", label: "LeetCode" },
  { to: "/achievements", index: "05", label: "Achievements" },
  { to: "/contact", index: "06", label: "Contact" },
];

export const Navbar: React.FC = () => {
  const { personal } = usePortfolioData();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const drawerRef = useRef<HTMLDivElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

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
          "a[href], button:not([disabled])"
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

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative min-h-[44px] inline-flex items-center py-1 font-mono text-xs uppercase tracking-[0.08em] transition-colors duration-150 whitespace-nowrap shrink-0 ${
      isActive ? "text-ink font-semibold" : "text-muted hover:text-ink"
    }`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 border-b ${
        scrolled
          ? "bg-canvas/95 border-hairline py-2.5"
          : "bg-canvas/85 border-hairline py-3.5"
      }`}
    >
      <div className="container-1200 flex items-center justify-between gap-4 lg:gap-6">
        {/* Zone 1: Wordmark linking to "/" */}
        <Link
          to="/"
          className="min-h-[44px] inline-flex items-center gap-2.5 text-xl tracking-tight text-ink whitespace-nowrap shrink-0 font-display"
        >
          <span className="inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-mono font-semibold bg-accent text-on-accent rounded-xs">
            {personal.monogram}
          </span>
          <span>{personal.name}</span>
        </Link>

        {/* Zone 2: Desktop Primary Navigation linking directly to all 7 pages */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-3 lg:gap-4 xl:gap-6"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={navLinkClass}
            >
              {({ isActive }) => (
                <>
                  <span>
                    <span className="hidden xl:inline">{item.index} / </span>
                    {item.label}
                  </span>
                  <span
                    className={`absolute bottom-1 left-0 right-0 h-[2px] bg-accent transition-transform duration-200 origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: ThemeToggle & Mobile Menu Button */}
        <div className="flex items-center gap-2.5 shrink-0">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xs border border-hairline bg-surface text-ink hover:border-ink transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            ref={drawerRef}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="md:hidden bg-surface border-b border-hairline px-6 py-5"
          >
            <nav
              aria-label="Mobile Navigation"
              className="flex flex-col space-y-1"
            >
              {NAV_ITEMS.map((item, idx) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `min-h-[44px] flex items-center py-2 text-xs font-mono uppercase tracking-[0.08em] ${
                      idx < NAV_ITEMS.length - 1
                        ? "border-b border-hairline"
                        : ""
                    } transition-colors ${
                      isActive ? "text-accent-text font-semibold" : "text-ink"
                    }`
                  }
                >
                  {item.index} / {item.label}
                </NavLink>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
