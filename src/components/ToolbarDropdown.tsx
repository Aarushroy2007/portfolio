import React, { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, ChevronDown } from "lucide-react";

export interface ToolbarDropdownOption {
  value: string;
  label: string;
  count?: number;
}

interface ToolbarDropdownProps {
  id?: string;
  ariaLabel: string;
  value: string;
  onChange: (value: string) => void;
  options: ToolbarDropdownOption[];
  icon?: React.ReactNode;
  prefix?: string;
  isActive?: boolean;
  align?: "left" | "right";
  className?: string;
  menuClassName?: string;
}

export const ToolbarDropdown: React.FC<ToolbarDropdownProps> = ({
  id,
  ariaLabel,
  value,
  onChange,
  options,
  icon,
  prefix,
  isActive = false,
  align = "left",
  className = "",
  menuClassName = "",
}) => {
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const reducedMotion = useReducedMotion();
  const generatedId = useId();
  const listboxId = `${id || generatedId}-listbox`;

  const selectedOption =
    options.find((opt) => opt.value.toLowerCase() === value.toLowerCase()) ||
    options[0];

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [open]);

  // Keep highlighted item aligned when opening
  useEffect(() => {
    if (open) {
      const idx = options.findIndex(
        (opt) => opt.value.toLowerCase() === value.toLowerCase()
      );
      setHighlightedIndex(idx >= 0 ? idx : 0);
    }
  }, [open, options, value]);

  // Ensure highlighted option stays scrolled into view
  useEffect(() => {
    if (!open || highlightedIndex < 0 || !listRef.current) return;
    const itemEl = listRef.current.querySelector<HTMLElement>(
      `[data-option-index="${highlightedIndex}"]`
    );
    itemEl?.scrollIntoView({ block: "nearest" });
  }, [open, highlightedIndex]);

  const handleSelect = (nextValue: string) => {
    onChange(nextValue);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
      } else {
        setHighlightedIndex((prev) =>
          prev < options.length - 1 ? prev + 1 : 0
        );
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
      } else {
        setHighlightedIndex((prev) =>
          prev > 0 ? prev - 1 : options.length - 1
        );
      }
    } else if (e.key === "Home" && open) {
      e.preventDefault();
      setHighlightedIndex(0);
    } else if (e.key === "End" && open) {
      e.preventDefault();
      setHighlightedIndex(options.length - 1);
    } else if (e.key === "Escape" && open) {
      e.preventDefault();
      setOpen(false);
    } else if ((e.key === "Enter" || e.key === " ") && open) {
      e.preventDefault();
      const target = options[highlightedIndex];
      if (target) handleSelect(target.value);
    } else if (e.key === "Tab" && open) {
      setOpen(false);
    }
  };

  return (
    <div ref={containerRef} className={`relative min-w-0 ${className}`}>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleTriggerKeyDown}
        className={`h-11 min-h-[44px] w-full px-3 inline-flex items-center justify-between gap-2 rounded-xs border font-mono text-xs transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 ${
          isActive
            ? "border-accent/45 bg-accent/10 text-accent-text hover:border-accent/70"
            : open
              ? "border-ink/40 bg-raised/70 text-ink"
              : "border-hairline bg-canvas/70 text-ink hover:border-ink/30 hover:bg-raised/40"
        }`}
      >
        <span className="inline-flex items-center gap-2 min-w-0">
          {icon && (
            <span
              aria-hidden="true"
              className={`shrink-0 ${isActive ? "text-accent-text" : "text-muted"}`}
            >
              {icon}
            </span>
          )}
          {prefix && (
            <span className="text-muted hidden sm:inline shrink-0">
              {prefix}
            </span>
          )}
          <span className="truncate font-medium">
            {selectedOption?.label ?? value}
          </span>
          {typeof selectedOption?.count === "number" && (
            <span
              className={`tabular-nums shrink-0 ${
                isActive ? "text-accent-text/90" : "text-muted"
              }`}
            >
              {selectedOption.count}
            </span>
          )}
        </span>

        <ChevronDown
          aria-hidden="true"
          className={`w-3.5 h-3.5 shrink-0 text-muted transition-transform duration-150 ${
            open ? "rotate-180 text-ink" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            ref={listRef}
            id={listboxId}
            role="listbox"
            aria-label={ariaLabel}
            initial={reducedMotion ? false : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: reducedMotion ? 0 : 0.16, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute top-full mt-1.5 z-50 min-w-[190px] max-w-[min(280px,calc(100vw-2rem))] max-h-64 overflow-y-auto rounded-xs border border-hairline bg-surface p-1 shadow-lg ${
              align === "right" ? "right-0" : "left-0"
            } ${menuClassName}`}
          >
            {options.map((opt, idx) => {
              const isSelected =
                opt.value.toLowerCase() === value.toLowerCase();
              const isHighlighted = idx === highlightedIndex;
              return (
                <li
                  key={opt.value}
                  data-option-index={idx}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setHighlightedIndex(idx)}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    handleSelect(opt.value);
                  }}
                  className={`min-h-[38px] px-2.5 py-2 rounded-xs flex items-center justify-between gap-3 text-xs font-mono cursor-pointer transition-colors duration-150 ${
                    isSelected
                      ? "bg-accent/10 text-accent-text font-semibold"
                      : isHighlighted
                        ? "bg-raised text-ink"
                        : "text-ink/85 hover:bg-raised"
                  }`}
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <Check
                      aria-hidden="true"
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isSelected ? "opacity-100 text-accent-text" : "opacity-0"
                      }`}
                    />
                    <span className="truncate">{opt.label}</span>
                  </span>
                  {typeof opt.count === "number" && (
                    <span className="tabular-nums text-[11px] text-muted shrink-0">
                      {opt.count}
                    </span>
                  )}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};
