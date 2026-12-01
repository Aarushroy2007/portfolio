import React from "react";

export type HeadingAlignment = "left" | "offset" | "split";

interface SectionHeadingProps {
  index: string;
  kicker: string;
  title: string;
  description?: string;
  align?: HeadingAlignment;
  rightSlot?: React.ReactNode;
  headingId?: string;
}

/**
 * Formats a heading so that one emphasized word is rendered in Instrument Serif italic.
 */
function renderTitleWithItalicWord(title: string) {
  const words = title.trim().split(/\s+/);
  if (words.length <= 1) {
    return <em className="italic text-accent-text font-normal">{title}</em>;
  }
  const lastWord = words[words.length - 1];
  const leading = words.slice(0, -1).join(" ");
  return (
    <>
      {leading}{" "}
      <em className="italic text-accent-text font-normal">{lastWord}</em>
    </>
  );
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  index,
  kicker,
  title,
  description,
  align = "left",
  rightSlot,
  headingId,
}) => {
  if (align === "split") {
    return (
      <div
        data-gsap-reveal
        className="mb-12 lg:mb-16 pb-8 border-b border-hairline grid grid-cols-1 lg:grid-cols-12 gap-6 items-end"
      >
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center gap-2.5 mono-kicker text-accent-text font-semibold">
            <span className="tabular-nums">{index}</span>
            <span aria-hidden="true">/</span>
            <span>{kicker}</span>
          </div>
          <h2
            id={headingId}
            className="section-heading-fluid text-ink text-balance"
          >
            {renderTitleWithItalicWord(title)}
          </h2>
        </div>

        <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-between gap-4">
          {description && (
            <p className="text-sm sm:text-base text-muted leading-relaxed lg:text-right max-w-md">
              {description}
            </p>
          )}
          {rightSlot && <div>{rightSlot}</div>}
        </div>
      </div>
    );
  }

  if (align === "offset") {
    return (
      <div
        data-gsap-reveal
        className="mb-12 lg:mb-16 pb-8 border-b border-hairline grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      >
        <div className="lg:col-span-3 pt-1">
          <div className="inline-flex items-center gap-2 mono-kicker text-accent-text font-semibold">
            <span className="tabular-nums">{index}</span>
            <span aria-hidden="true">/</span>
            <span>{kicker}</span>
          </div>
        </div>

        <div className="lg:col-span-9 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <h2
              id={headingId}
              className="section-heading-fluid text-ink text-balance"
            >
              {renderTitleWithItalicWord(title)}
            </h2>
            {description && (
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                {description}
              </p>
            )}
          </div>
          {rightSlot && <div className="shrink-0">{rightSlot}</div>}
        </div>
      </div>
    );
  }

  // Default: "left"
  return (
    <div
      data-gsap-reveal
      className="mb-12 lg:mb-16 pb-8 border-b border-hairline flex flex-col lg:flex-row lg:items-end justify-between gap-6"
    >
      <div className="space-y-3 max-w-3xl">
        <div className="flex items-center gap-2.5 mono-kicker text-accent-text font-semibold">
          <span className="tabular-nums">{index}</span>
          <span aria-hidden="true">/</span>
          <span>{kicker}</span>
        </div>
        <h2
          id={headingId}
          className="section-heading-fluid text-ink text-balance"
        >
          {renderTitleWithItalicWord(title)}
        </h2>
        {description && (
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
};
