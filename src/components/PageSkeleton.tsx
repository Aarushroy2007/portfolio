import React from "react";

export const PageSkeleton: React.FC = () => {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page content"
      className="min-h-[70vh] container-1200 pt-32 pb-20 space-y-10"
    >
      <div className="space-y-4 max-w-2xl border-b border-hairline pb-10">
        <div className="h-3 w-36 rounded-xs bg-raised animate-pulse" />
        <div className="h-12 md:h-16 w-3/4 rounded-xs bg-raised animate-pulse" />
        <div className="h-4 w-full rounded-xs bg-surface animate-pulse" />
        <div className="h-[2px] w-32 bg-accent" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        {[0, 1, 2].map((idx) => (
          <div
            key={idx}
            className="h-56 card-surface p-6 flex flex-col justify-between animate-pulse"
          >
            <div className="space-y-3">
              <div className="h-4 w-24 rounded-xs bg-raised" />
              <div className="h-6 w-3/4 rounded-xs bg-raised" />
              <div className="h-3 w-full rounded-xs bg-raised" />
            </div>
            <div className="h-9 w-28 rounded-xs bg-raised" />
          </div>
        ))}
      </div>
    </div>
  );
};
