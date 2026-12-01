import React from "react";

interface MarqueeStripProps {
  items?: string[];
  ariaLabel?: string;
  slim?: boolean;
}

const DEFAULT_MARQUEE_ITEMS = [
  "B.TECH CSE · KIIT UNIVERSITY",
  "FULL-STACK WEB DEVELOPMENT",
  "DATA STRUCTURES & ALGORITHMS",
  "@AARUSHROY2007 · @RIKVERSE",
  "LEETCODE @AARUSH2025",
  "REACT · TYPESCRIPT · TAILWIND · GSAP",
  "APPLIED AI & SYSTEMS DESIGN",
];

/**
 * Slow, transform-only marquee strip used on Hero and Contact.
 * Automatically pauses under prefers-reduced-motion and on hover.
 */
export const MarqueeStrip: React.FC<MarqueeStripProps> = ({
  items = DEFAULT_MARQUEE_ITEMS,
  ariaLabel = "Engineering stack and focus areas",
  slim = false,
}) => {
  const repeatedItems = [...items, ...items];

  return (
    <div
      role="region"
      aria-label={ariaLabel}
      className={
        slim
          ? "relative w-full overflow-hidden py-2 select-none"
          : "relative w-full overflow-hidden border-y border-hairline bg-surface py-3.5 select-none"
      }
    >
      <div className="animate-marquee-track flex items-center">
        {repeatedItems.map((text, idx) => (
          <div
            key={`${text}-${idx}`}
            className="inline-flex items-center gap-5 px-4 sm:px-5 shrink-0"
          >
            <span className="mono-kicker text-xs font-medium text-ink whitespace-nowrap">
              {text}
            </span>
            <span
              aria-hidden="true"
              className="inline-block w-1.5 h-1.5 bg-accent rounded-xs shrink-0"
            />
          </div>
        ))}
      </div>
    </div>
  );
};
