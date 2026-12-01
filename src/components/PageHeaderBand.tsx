import React from "react";

interface PageHeaderBandProps {
  index: string;
  titlePrefix: string;
  titleItalic: string;
  titleSuffix?: string;
  description: React.ReactNode;
  headingId?: string;
  metaRight?: React.ReactNode;
}

/**
 * Every page opens with a PageHeaderBand:
 * - Mono uppercase index ("03 / GITHUB") with +0.08em tracking
 * - Giant Instrument Serif title with one italic emphasized word
 * - One-line description
 * - Thin accent rule (2px) that draws in from left to right
 */
export const PageHeaderBand: React.FC<PageHeaderBandProps> = ({
  index,
  titlePrefix,
  titleItalic,
  titleSuffix,
  description,
  headingId,
  metaRight,
}) => {
  return (
    <header className="relative border-b border-hairline pb-10 pt-4 mb-10">
      <div className="container-1200 space-y-5">
        {/* Top Index & Optional Right Status */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2.5 mono-kicker text-accent-text font-semibold">
            <span
              aria-hidden="true"
              className="inline-block w-2 h-2 rounded-xs bg-ember"
            />
            <span>{index}</span>
          </div>
          {metaRight && (
            <div className="text-xs font-mono text-muted">{metaRight}</div>
          )}
        </div>

        {/* Giant Instrument Serif Page Title with One Italic Word */}
        <h1
          id={headingId}
          tabIndex={-1}
          className="page-title-fluid text-ink text-balance focus:outline-none"
        >
          {titlePrefix}{" "}
          <em className="italic text-accent-text font-normal">{titleItalic}</em>
          {titleSuffix ? ` ${titleSuffix}` : ""}
        </h1>

        {/* Concise Description */}
        <p className="text-sm sm:text-base text-muted max-w-3xl leading-relaxed">
          {description}
        </p>

        {/* Thin Accent Rule That Draws In */}
        <div className="pt-2">
          <div
            aria-hidden="true"
            className="h-[2px] w-28 sm:w-40 bg-accent animate-draw-rule"
          />
        </div>
      </div>
    </header>
  );
};
