import React from "react";

interface SectionHeadingProps {
  index: string;
  kicker: string;
  title: string;
  description?: string;
  align?: "left" | "split" | "offset";
  headingId?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  index,
  kicker,
  title,
  description,
  align = "split",
  headingId,
}) => {
  if (align === "offset") {
    return (
      <div
        data-gsap-reveal
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-10 mb-12 border-b border-slate-300/80 dark:border-white/10 items-baseline"
      >
        <div className="lg:col-span-3">
          <div className="mono-kicker text-xs font-semibold text-[#2557d6] dark:text-[#4f7cff]">
            {index} / {kicker}
          </div>
        </div>
        <div className="lg:col-span-9 space-y-4">
          <h2
            id={headingId}
            className="section-heading-fluid font-bold text-[#12141c] dark:text-[#e8eaf0] text-balance"
          >
            {title}
          </h2>
          {description && (
            <p className="body-prose-fluid text-[#525767] dark:text-[#949bb0]">
              {description}
            </p>
          )}
        </div>
      </div>
    );
  }

  if (align === "split") {
    return (
      <div
        data-gsap-reveal
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-10 mb-12 border-b border-slate-300/80 dark:border-white/10 items-end"
      >
        <div className="lg:col-span-7">
          <div className="mono-kicker text-xs font-semibold text-[#2557d6] dark:text-[#4f7cff] mb-3">
            {index} / {kicker}
          </div>
          <h2
            id={headingId}
            className="section-heading-fluid font-bold text-[#12141c] dark:text-[#e8eaf0] text-balance"
          >
            {title}
          </h2>
        </div>
        {description && (
          <div className="lg:col-span-5">
            <p className="body-prose-fluid text-[#525767] dark:text-[#949bb0]">
              {description}
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      data-gsap-reveal
      className="pb-10 mb-12 border-b border-slate-300/80 dark:border-white/10 max-w-3xl"
    >
      <div className="mono-kicker text-xs font-semibold text-[#2557d6] dark:text-[#4f7cff] mb-3">
        {index} / {kicker}
      </div>
      <h2
        id={headingId}
        className="section-heading-fluid font-bold text-[#12141c] dark:text-[#e8eaf0] text-balance mb-4"
      >
        {title}
      </h2>
      {description && (
        <p className="body-prose-fluid text-[#525767] dark:text-[#949bb0]">
          {description}
        </p>
      )}
    </div>
  );
};
