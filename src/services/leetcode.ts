import {
  LeetCodeProfileData,
  LEETCODE_USERNAME,
  LEETCODE_PROFILE_URL,
  LEETCODE_SNAPSHOT_DATE,
  VERIFIED_LEETCODE_SNAPSHOT,
} from "../data/leetcode";

const SESSION_CACHE_KEY = "aarush_roy_leetcode_stats_v2";
const CACHE_TTL_MS = 15 * 60 * 1000;

interface CachedLeetCodePayload {
  timestamp: number;
  data: LeetCodeProfileData;
}

/**
 * Retrieves LeetCode statistics for `Aarush2025`.
 *
 * Strategy:
 * 1. Checks sessionStorage cache unless `forceRefresh` is true.
 * 2. Calls the same-origin Vercel serverless endpoint `/api/leetcode` (which POSTs to
 *    https://leetcode.com/graphql with s-maxage=3600 edge caching).
 * 3. Falls back cleanly with zero console errors to `VERIFIED_LEETCODE_SNAPSHOT`
 *    labelled with its snapshot date (`2026-11-30`), which is also what the
 *    GitHub Pages static mirror displays.
 */
export async function fetchLeetCodeStatistics(options?: {
  username?: string;
  forceRefresh?: boolean;
}): Promise<{ data: LeetCodeProfileData; warning: string | null }> {
  const username = options?.username || LEETCODE_USERNAME;
  const forceRefresh = options?.forceRefresh ?? false;

  if (!forceRefresh && typeof window !== "undefined") {
    try {
      const raw = sessionStorage.getItem(SESSION_CACHE_KEY);
      if (raw) {
        const parsed: CachedLeetCodePayload = JSON.parse(raw);
        if (Date.now() - parsed.timestamp < CACHE_TTL_MS && parsed.data) {
          return { data: parsed.data, warning: null };
        }
      }
    } catch {
      // Ignore sessionStorage error
    }
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6500);

    const response = await fetch("/api/leetcode", {
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
    clearTimeout(timer);

    const contentType = response.headers.get("content-type") || "";
    if (response.ok && contentType.includes("application/json")) {
      const json = await response.json();
      if (json && typeof json.totalSolved === "number") {
        const merged: LeetCodeProfileData = {
          ...VERIFIED_LEETCODE_SNAPSHOT,
          username: json.username || username,
          profileUrl: json.profileUrl || LEETCODE_PROFILE_URL,
          realName: json.realName || VERIFIED_LEETCODE_SNAPSHOT.realName,
          avatarUrl: json.avatarUrl || VERIFIED_LEETCODE_SNAPSHOT.avatarUrl,
          globalRanking:
            typeof json.globalRanking === "number"
              ? json.globalRanking
              : VERIFIED_LEETCODE_SNAPSHOT.globalRanking,
          totalQuestions:
            typeof json.totalQuestions === "number"
              ? json.totalQuestions
              : VERIFIED_LEETCODE_SNAPSHOT.totalQuestions,
          totalEasy:
            typeof json.totalEasy === "number"
              ? json.totalEasy
              : VERIFIED_LEETCODE_SNAPSHOT.totalEasy,
          totalMedium:
            typeof json.totalMedium === "number"
              ? json.totalMedium
              : VERIFIED_LEETCODE_SNAPSHOT.totalMedium,
          totalHard:
            typeof json.totalHard === "number"
              ? json.totalHard
              : VERIFIED_LEETCODE_SNAPSHOT.totalHard,
          totalSolved: json.totalSolved,
          easySolved:
            typeof json.easySolved === "number"
              ? json.easySolved
              : VERIFIED_LEETCODE_SNAPSHOT.easySolved,
          mediumSolved:
            typeof json.mediumSolved === "number"
              ? json.mediumSolved
              : VERIFIED_LEETCODE_SNAPSHOT.mediumSolved,
          hardSolved:
            typeof json.hardSolved === "number"
              ? json.hardSolved
              : VERIFIED_LEETCODE_SNAPSHOT.hardSolved,
          totalAcSubmissions:
            typeof json.totalAcSubmissions === "number"
              ? json.totalAcSubmissions
              : VERIFIED_LEETCODE_SNAPSHOT.totalAcSubmissions,
          totalSubmissions:
            typeof json.totalSubmissions === "number"
              ? json.totalSubmissions
              : VERIFIED_LEETCODE_SNAPSHOT.totalSubmissions,
          acceptanceRate:
            typeof json.acceptanceRate === "number"
              ? json.acceptanceRate
              : VERIFIED_LEETCODE_SNAPSHOT.acceptanceRate,
          activeDays:
            typeof json.activeDays === "number"
              ? json.activeDays
              : VERIFIED_LEETCODE_SNAPSHOT.activeDays,
          maxStreak:
            typeof json.maxStreak === "number"
              ? json.maxStreak
              : VERIFIED_LEETCODE_SNAPSHOT.maxStreak,
          activeYears: Array.isArray(json.activeYears) && json.activeYears.length > 0
            ? json.activeYears
            : VERIFIED_LEETCODE_SNAPSHOT.activeYears,
          languages:
            Array.isArray(json.languages) && json.languages.length > 0
              ? json.languages
              : VERIFIED_LEETCODE_SNAPSHOT.languages,
          topTopics:
            Array.isArray(json.topTopics) && json.topTopics.length > 0
              ? json.topTopics
              : VERIFIED_LEETCODE_SNAPSHOT.topTopics,
          badges:
            Array.isArray(json.badges) && json.badges.length > 0
              ? json.badges
              : VERIFIED_LEETCODE_SNAPSHOT.badges,
          submissionCalendar:
            json.submissionCalendar &&
            typeof json.submissionCalendar === "object" &&
            Object.keys(json.submissionCalendar).length > 0
              ? json.submissionCalendar
              : VERIFIED_LEETCODE_SNAPSHOT.submissionCalendar,
          recentSubmissions:
            Array.isArray(json.recentSubmissions) && json.recentSubmissions.length > 0
              ? json.recentSubmissions
              : VERIFIED_LEETCODE_SNAPSHOT.recentSubmissions,
          sourceMode: "live-api",
          snapshotDate: LEETCODE_SNAPSHOT_DATE,
          fetchedAt: json.fetchedAt || new Date().toISOString(),
        };

        if (typeof window !== "undefined") {
          try {
            sessionStorage.setItem(
              SESSION_CACHE_KEY,
              JSON.stringify({ timestamp: Date.now(), data: merged })
            );
          } catch {
            // Ignore storage quota errors
          }
        }

        return { data: merged, warning: null };
      }
    }
  } catch {
    // Silent fallback to verified GraphQL snapshot
  }

  return {
    data: {
      ...VERIFIED_LEETCODE_SNAPSHOT,
      sourceMode: "verified-snapshot",
      snapshotDate: LEETCODE_SNAPSHOT_DATE,
    },
    warning: `Showing verified LeetCode GraphQL snapshot (${LEETCODE_SNAPSHOT_DATE}) for @${LEETCODE_USERNAME}.`,
  };
}
