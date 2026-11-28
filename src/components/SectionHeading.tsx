import React from "react";

interface SectionHeadingProps {
  index: string;
  kicker: string;
  title: string;
  description?: string;
  align?: "left" | "split";
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  index,
  kicker,
  title,
  description,
  align = "split",
}) => {
  if (align === "split") {
    return (
      <div
        data-gsap-reveal
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12 mb-12 border-b border-slate-200/80 dark:border-slate-800/80 items-end"
      >
        <div className="lg:col-span-7">
          <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-blue-600 dark:text-blue-400 mb-3">
            <span className="font-mono tabular-nums">{index}.</span>
            <span aria-hidden="true">·</span>
            <span>{kicker}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.5rem] font-bold tracking-tight text-slate-950 dark:text-white leading-[1.12] text-balance">
            {title}
          </h2>
        </div>
        {description && (
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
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
      className="pb-10 mb-12 border-b border-slate-200/80 dark:border-slate-800/80 max-w-3xl"
    >
      <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-blue-600 dark:text-blue-400 mb-3">
        <span className="font-mono tabular-nums">{index}.</span>
        <span aria-hidden="true">·</span>
        <span>{kicker}</span>
      </div>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white leading-[1.15] text-balance mb-4">
        {title}
      </h2>
      {description && (
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};
