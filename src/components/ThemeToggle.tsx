import React from "react";
import { Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ThemeToggleProps {
  theme: "dark" | "light";
  onToggle: () => void;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, onToggle }) => {
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? "Switch to light paper theme" : "Switch to dark graphite theme"}
      title={isDark ? "Switch to light paper theme" : "Switch to dark graphite theme"}
      className="relative inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 text-xs font-mono uppercase tracking-[0.08em] rounded-xs border border-hairline bg-surface text-ink hover:border-ink transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
    >
      <span className="relative w-4 h-4 flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            <motion.span
              key="sun-icon"
              initial={{ rotate: -90, scale: 0.5, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: 90, scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="flex items-center justify-center text-accent-text"
            >
              <Sun className="w-3.5 h-3.5" aria-hidden="true" />
            </motion.span>
          ) : (
            <motion.span
              key="moon-icon"
              initial={{ rotate: 90, scale: 0.5, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: -90, scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="flex items-center justify-center text-ink"
            >
              <Moon className="w-3.5 h-3.5" aria-hidden="true" />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      <span>{isDark ? "Paper" : "Graphite"}</span>
    </button>
  );
};
