import React, { useState } from "react";
import {
  ArrowUpRight,
  RefreshCw,
  Award,
  Flame,
  Calendar,
  CheckCircle2,
  Code2,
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
  const [badgeIconError, setBadgeIconError] = useState(false);

  const formattedRank =
    data.globalRanking !== null
      ? `#${data.globalRanking.toLocaleString("en-US")}`
      : "—";

  return (
    <article
      data-gsap-reveal
      className="rounded-xl surface-gradient-border bg-white dark:bg-[#12141c] p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute -top-24 -right-24 w-60 h-60 rounded-full bg-amber-500/10 dark:bg-amber-500/12 blur-3xl"
      />

      <div>
        {/* Top Attribution Row */}
        <div className="relative flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#525767] dark:text-[#949bb0] pb-4 mb-5 border-b border-slate-200/80 dark:border-slate-800/80">
          <div className="flex items-center gap-2">
            <Code2 className="w-4 h-4 text-amber-500" aria-hidden="true" />
            <span className="font-semibold text-slate-900 dark:text-white">
              LeetCode Profile
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-amber-600 dark:text-amber-400 font-semibold">
              @{data.username}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {data.sourceMode === "live-api" ? "Live Synced" : "Verified GraphQL Data"}
              </span>
            </span>

            <button
              type="button"
              onClick={onRefresh}
              disabled={loading || refreshing}
              title="Refresh LeetCode statistics"
              className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0a0b10] text-[#111318] dark:text-slate-300 hover:border-blue-500 disabled:opacity-50 transition-colors cursor-pointer"
            >
              <RefreshCw
                aria-hidden="true"
                className={`w-3.5 h-3.5 text-blue-500 ${
                  loading || refreshing ? "animate-spin" : ""
                }`}
              />
              <span>{refreshing ? "Syncing..." : "Refresh"}</span>
            </button>
          </div>
        </div>

        {/* Identity & Open Profile Action */}
        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-2xl font-bold font-display tracking-tight text-slate-950 dark:text-white">
              {data.realName} · <span className="font-mono text-lg text-amber-500">@{data.username}</span>
            </h3>
            <p className="text-xs font-mono text-[#525767] dark:text-[#949bb0] mt-1">
              Global Ranking: <strong className="text-slate-900 dark:text-slate-200 tabular-nums">{formattedRank}</strong> · Active Years: {data.activeYears.join(", ")}
            </p>
          </div>

          <a
            href={data.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto shadow-xs"
          >
            <span>Open LeetCode Profile</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Key Profile Metrics Strip */}
        <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-slate-200/80 dark:border-slate-800/80">
          <div>
            <div className="mono-kicker text-[#525767] dark:text-[#949bb0]">
              Acceptance Rate
            </div>
            <div className="text-lg sm:text-xl font-bold font-mono text-slate-950 dark:text-white tabular-nums mt-0.5">
              {data.acceptanceRate !== null ? `${data.acceptanceRate}%` : "—"}
            </div>
            <div className="text-[11px] text-[#525767] dark:text-[#949bb0] tabular-nums">
              {data.totalAcSubmissions} AC / {data.totalSubmissions} Subs
            </div>
          </div>

          <div>
            <div className="mono-kicker text-[#525767] dark:text-[#949bb0]">
              Active Coding Days
            </div>
            <div className="text-lg sm:text-xl font-bold font-mono text-slate-950 dark:text-white tabular-nums mt-0.5 inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-blue-500" aria-hidden="true" />
              <span>{data.activeDays ?? "—"}</span>
            </div>
            <div className="text-[11px] text-[#525767] dark:text-[#949bb0]">
              Verified submission days
            </div>
          </div>

          <div>
            <div className="mono-kicker text-[#525767] dark:text-[#949bb0]">
              Max Streak
            </div>
            <div className="text-lg sm:text-xl font-bold font-mono text-slate-950 dark:text-white tabular-nums mt-0.5 inline-flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-amber-500" aria-hidden="true" />
              <span>{data.maxStreak !== null ? `${data.maxStreak} Days` : "—"}</span>
            </div>
            <div className="text-[11px] text-[#525767] dark:text-[#949bb0]">
              Consecutive active streak
            </div>
          </div>

          <div>
            <div className="mono-kicker text-[#525767] dark:text-[#949bb0]">
              Contest Rating
            </div>
            <div className="text-lg sm:text-xl font-bold font-mono text-slate-950 dark:text-white tabular-nums mt-0.5">
              {data.contestRating !== null ? Math.round(data.contestRating) : "—"}
            </div>
            <div className="text-[11px] text-[#525767] dark:text-[#949bb0]">
              {data.contestRating !== null
                ? "Top Global Contestant"
                : "No rated contests attended"}
            </div>
          </div>
        </div>
      </div>

      {/* Earned LeetCode Badges */}
      <div className="relative pt-4 mt-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {data.badges && data.badges.length > 0 ? (
            data.badges.map((badge) => (
              <div
                key={badge.id}
                className="inline-flex items-center gap-2.5 text-xs font-mono text-[#111318] dark:text-slate-200"
              >
                {!badgeIconError && badge.icon ? (
                  <img
                    src={badge.icon}
                    alt={badge.displayName}
                    width={24}
                    height={24}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setBadgeIconError(true)}
                    className="w-6 h-6 object-contain"
                  />
                ) : (
                  <Award className="w-4 h-4 text-amber-500" aria-hidden="true" />
                )}
                <span className="font-semibold text-amber-600 dark:text-amber-400">
                  {badge.displayName}
                </span>
                <span className="text-[#525767] dark:text-[#949bb0]">
                  · Earned {badge.creationDate}
                </span>
              </div>
            ))
          ) : (
            <span className="text-xs font-mono text-[#525767] dark:text-[#949bb0]">
              Active LeetCode Problem Solver
            </span>
          )}
        </div>

        <span className="text-[11px] font-mono text-[#525767] dark:text-[#949bb0] tabular-nums">
          leetcode.com/u/{data.username}
        </span>
      </div>
    </article>
  );
};
