import React from "react";
import { Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ThemeToggleProps {
  theme: "dark" | "light";
  onToggle: () => void;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, onToggle }) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      className="inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 text-xs font-medium rounded-md border border-slate-300/80 dark:border-white/10 bg-white/90 dark:bg-[#12141c]/90 text-[#12141c] dark:text-[#e8eaf0] hover:border-[#2557d6] dark:hover:border-[#4f7cff] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
    >
      <AnimatePresence mode="wait" initial={false}>
        {theme === "dark" ? (
          <motion.span
            key="dark-icon"
            initial={{ opacity: 0, rotate: -45, scale: 0.85 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 45, scale: 0.85 }}
            transition={{ duration: 0.16 }}
            className="inline-flex items-center gap-2"
          >
            <Sun className="w-4 h-4 text-amber-400" />
            <span>Light Theme</span>
          </motion.span>
        ) : (
          <motion.span
            key="light-icon"
            initial={{ opacity: 0, rotate: 45, scale: 0.85 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: -45, scale: 0.85 }}
            transition={{ duration: 0.16 }}
            className="inline-flex items-center gap-2"
          >
            <Moon className="w-4 h-4 text-[#2557d6]" />
            <span>Dark Theme</span>
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
};
