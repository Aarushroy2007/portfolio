import React from "react";
import {
  Code,
  ArrowUpRight,
  RefreshCw,
  Award,
  CheckCircle2,
  Flame,
  Calendar,
} from "lucide-react";
import { LeetCodeProfileData } from "../data/leetcode";

interface LeetCodeProfileProps {
  data: LeetCodeProfileData;
  loading: boolean;
  refreshing: boolean;
  onRefresh: () => void;
}

export const LeetCodeProfile: React.FC<LeetCodeProfileProps> = ({
  data,
  loading,
  refreshing,
  onRefresh,
}) => {
  return (
    <article className="card-surface p-6 sm:p-8">
      {/* Top Terminal Status Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-hairline text-xs font-mono text-muted">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-accent-text font-semibold">
            <span
              aria-hidden="true"
              className="inline-block w-2 h-2 rounded-xs bg-ember"
            />
            <Code className="w-4 h-4" aria-hidden="true" />
            <span>LEETCODE TERMINAL // VERIFIED SNAPSHOT</span>
          </span>
          <span aria-hidden="true">·</span>
          <span className="text-ink font-semibold">@{data.username}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1 text-accent-text">
            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {data.sourceMode === "live-api"
                ? "Live Synced"
                : "Verified Snapshot"}
            </span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onRefresh}
            disabled={loading || refreshing}
            className="btn-secondary disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw
              aria-hidden="true"
              className={`w-3.5 h-3.5 text-accent-text ${
                loading || refreshing ? "animate-spin" : ""
              }`}
            />
            <span>{refreshing ? "Syncing..." : "Refresh Stats"}</span>
          </button>

          <a
            href={data.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary group"
          >
            <span>Open LeetCode</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>

      {/* Main Identity & Badges Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left 7 Cols: Avatar, Handle, Ranking & Activity */}
        <div className="lg:col-span-7 flex flex-col sm:flex-row items-start sm:items-center gap-5">
          {data.avatarUrl ? (
            <img
              src={data.avatarUrl}
              alt={`${data.realName} (@${data.username}) LeetCode avatar`}
              width={72}
              height={72}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-xs object-cover border border-hairline shrink-0"
            />
          ) : (
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xs border border-hairline bg-raised flex items-center justify-center shrink-0">
              <Code className="w-8 h-8 text-accent-text" aria-hidden="true" />
            </div>
          )}

          <div className="space-y-2 min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-2.5">
              <h3 className="text-3xl sm:text-4xl font-display text-ink leading-none">
                {data.realName}
              </h3>
              <a
                href={data.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-accent-text hover:underline"
              >
                @{data.username}
              </a>
            </div>

            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              Consistent algorithmic problem-solving across fundamental,
              intermediate, and advanced data structures using{" "}
              <strong className="text-ink font-medium">
                {data.languages.map((l) => l.languageName).join(", ")}
              </strong>
              .
            </p>

            {/* Quick Metric Ledger Chips */}
            <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono text-muted">
              {data.globalRanking !== null && (
                <>
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <span className="text-muted">GLOBAL RANK:</span>
                    <strong className="text-ink">
                      #{data.globalRanking.toLocaleString()}
                    </strong>
                  </span>
                  <span aria-hidden="true">·</span>
                </>
              )}
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Calendar
                  className="w-3.5 h-3.5 text-accent-text"
                  aria-hidden="true"
                />
                <strong className="text-ink">{data.activeDays ?? 0}</strong>
                <span>active days</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Flame
                  className="w-3.5 h-3.5 text-ember"
                  aria-hidden="true"
                />
                <strong className="text-ink">{data.maxStreak ?? 0}</strong>
                <span>day max streak</span>
              </span>
            </div>
          </div>
        </div>

        {/* Right 5 Cols: Earned LeetCode Badges */}
        <div className="lg:col-span-5 lg:border-l border-hairline lg:pl-8">
          <div className="flex items-center justify-between text-xs font-mono text-muted mb-3">
            <span className="mono-kicker text-accent-text inline-flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Earned LeetCode Badges ({data.badges.length})</span>
            </span>
          </div>

          {data.badges.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {data.badges.map((badge) => (
                <div
                  key={badge.id}
                  className="p-3 rounded-xs border border-hairline bg-canvas flex items-center gap-3"
                >
                  {badge.icon ? (
                    <img
                      src={badge.icon}
                      alt={badge.displayName}
                      width={36}
                      height={36}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-9 h-9 object-contain shrink-0"
                    />
                  ) : (
                    <Award
                      className="w-7 h-7 text-accent-text shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <div className="min-w-0">
                    <div className="text-xs font-mono font-semibold text-ink truncate">
                      {badge.displayName}
                    </div>
                    {badge.creationDate && (
                      <div className="text-[11px] font-mono text-muted tabular-nums">
                        Earned {badge.creationDate}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs font-mono text-muted">
              Active problem solver on LeetCode (@{data.username}).
            </p>
          )}
        </div>
      </div>
    </article>
  );
};
