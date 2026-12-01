import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface NextPageStripProps {
  kicker?: string;
  title: string;
  description: string;
  to: string;
  ctaLabel: string;
}

export const NextPageStrip: React.FC<NextPageStripProps> = ({
  kicker = "CONTINUE EXPLORING",
  title,
  description,
  to,
  ctaLabel,
}) => {
  return (
    <aside
      aria-label="Next page navigation"
      className="relative z-10 container-1200 pb-20 pt-10"
    >
      <div className="card-interactive p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="mono-kicker text-accent-text font-semibold">
            {kicker}
          </div>
          <h2 className="text-2xl sm:text-4xl font-display text-ink tracking-tight">
            {title}
          </h2>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            {description}
          </p>
        </div>

        <Link
          to={to}
          className="btn-primary shrink-0 group"
        >
          <span>{ctaLabel}</span>
          <ArrowRight
            className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </aside>
  );
};
