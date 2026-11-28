import {
  LeetCodeProfileData,
  LEETCODE_USERNAME,
  LEETCODE_PROFILE_URL,
  VERIFIED_LEETCODE_SNAPSHOT,
} from "../data/leetcode";

const SESSION_CACHE_KEY = "aarush_roy_leetcode_stats_v1";
const CACHE_TTL_MS = 15 * 60 * 1000;

interface CachedLeetCodePayload {
  timestamp: number;
  data: LeetCodeProfileData;
}

/**
 * Retrieves public LeetCode statistics for `username` (defaults to `Aarush2025`).
 *
 * Strategy:
 * 1. Checks sessionStorage cache unless `forceRefresh` is true.
 * 2. Queries CORS-enabled public LeetCode proxy API (`leetcode-api-faisalshohag.vercel.app`)
 *    and fallback (`alfa-leetcode-api.onrender.com`) with a strict timeout.
 * 3. Merges live API counts (totalSolved, easySolved, mediumSolved, hardSolved, ranking,
 *    submissionCalendar, recentSubmissions, acceptanceRate) with the verified GraphQL profile
 *    baseline in `src/data/leetcode.ts` (which includes per-language counts and topic tags).
 * 4. Gracefully falls back to the verified baseline snapshot if third-party endpoints are
 *    rate-limited or offline, never fabricating numbers.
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

  // Primary CORS-enabled public endpoint
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6500);

    const response = await fetch(
      `https://leetcode-api-faisalshohag.vercel.app/${encodeURIComponent(username)}`,
      {
        headers: { Accept: "application/json" },
        signal: controller.signal,
      }
    );
    clearTimeout(timer);

    if (response.ok) {
      const json = await response.json();
      if (json && typeof json.totalSolved === "number") {
        // Compute acceptance rate from live submission breakdown if available
        let liveAcceptanceRate = VERIFIED_LEETCODE_SNAPSHOT.acceptanceRate;
        let totalSubmissions = VERIFIED_LEETCODE_SNAPSHOT.totalSubmissions;
        const totalAcSubmissions = VERIFIED_LEETCODE_SNAPSHOT.totalAcSubmissions;

        if (Array.isArray(json.totalSubmissions)) {
          const allRow = json.totalSubmissions.find(
            (r: { difficulty: string; submissions: number }) => r.difficulty === "All"
          );
          if (allRow && typeof allRow.submissions === "number" && allRow.submissions > 0) {
            totalSubmissions = allRow.submissions;
          }
        }

        if (
          typeof json.submissionCalendar === "object" &&
          json.submissionCalendar !== null
        ) {
          const calendarValues = Object.values(json.submissionCalendar) as number[];
          const sumCalendar = calendarValues.reduce(
            (acc, v) => acc + (typeof v === "number" ? v : 0),
            0
          );
          if (sumCalendar > 0) {
            totalSubmissions = sumCalendar;
          }
        }

        if (totalSubmissions > 0 && totalAcSubmissions > 0) {
          liveAcceptanceRate = Number(
            ((totalAcSubmissions / totalSubmissions) * 100).toFixed(1)
          );
        }

        const activeDaysCount =
          json.submissionCalendar && typeof json.submissionCalendar === "object"
            ? Object.keys(json.submissionCalendar).length
            : VERIFIED_LEETCODE_SNAPSHOT.activeDays;

        const merged: LeetCodeProfileData = {
          ...VERIFIED_LEETCODE_SNAPSHOT,
          username,
          profileUrl: `https://leetcode.com/u/${username}/`,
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
          globalRanking:
            typeof json.ranking === "number" && json.ranking > 0
              ? json.ranking
              : VERIFIED_LEETCODE_SNAPSHOT.globalRanking,
          totalSubmissions,
          acceptanceRate: liveAcceptanceRate,
          activeDays: activeDaysCount,
          submissionCalendar:
            json.submissionCalendar && typeof json.submissionCalendar === "object"
              ? json.submissionCalendar
              : VERIFIED_LEETCODE_SNAPSHOT.submissionCalendar,
          recentSubmissions: Array.isArray(json.recentSubmissions)
            ? json.recentSubmissions
                .filter((s: any) => s.statusDisplay === "Accepted")
                .slice(0, 6)
                .map((s: any, i: number) => ({
                  id: String(s.timestamp || i),
                  title: s.title,
                  titleSlug: s.titleSlug,
                  timestamp: Number(s.timestamp) || 0,
                }))
            : VERIFIED_LEETCODE_SNAPSHOT.recentSubmissions,
          sourceMode: "live-api",
          fetchedAt: new Date().toISOString(),
        };

        if (typeof window !== "undefined") {
          try {
            sessionStorage.setItem(
              SESSION_CACHE_KEY,
              JSON.stringify({ timestamp: Date.now(), data: merged })
            );
          } catch {
            // Ignore
          }
        }

        return { data: merged, warning: null };
      }
    }
  } catch {
    // Primary endpoint timed out or failed; try secondary endpoint
  }

  // Secondary CORS-enabled endpoint (`alfa-leetcode-api`)
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6500);
    const response = await fetch(
      `https://alfa-leetcode-api.onrender.com/${encodeURIComponent(username)}/solved`,
      {
        headers: { Accept: "application/json" },
        signal: controller.signal,
      }
    );
    clearTimeout(timer);

    if (response.ok) {
      const json = await response.json();
      if (json && typeof json.solvedProblem === "number") {
        let totalAc = VERIFIED_LEETCODE_SNAPSHOT.totalAcSubmissions;
        let totalSub = VERIFIED_LEETCODE_SNAPSHOT.totalSubmissions;

        if (Array.isArray(json.acSubmissionNum)) {
          const allAc = json.acSubmissionNum.find((x: any) => x.difficulty === "All");
          if (allAc && typeof allAc.submissions === "number") totalAc = allAc.submissions;
        }
        if (Array.isArray(json.totalSubmissionNum)) {
          const allSub = json.totalSubmissionNum.find((x: any) => x.difficulty === "All");
          if (allSub && typeof allSub.submissions === "number") totalSub = allSub.submissions;
        }

        const accRate =
          totalSub > 0 ? Number(((totalAc / totalSub) * 100).toFixed(1)) : null;

        const merged: LeetCodeProfileData = {
          ...VERIFIED_LEETCODE_SNAPSHOT,
          username,
          profileUrl: LEETCODE_PROFILE_URL,
          totalSolved: json.solvedProblem,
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
          totalAcSubmissions: totalAc,
          totalSubmissions: totalSub,
          acceptanceRate: accRate,
          sourceMode: "live-api",
          fetchedAt: new Date().toISOString(),
        };

        if (typeof window !== "undefined") {
          try {
            sessionStorage.setItem(
              SESSION_CACHE_KEY,
              JSON.stringify({ timestamp: Date.now(), data: merged })
            );
          } catch {
            // Ignore
          }
        }

        return { data: merged, warning: null };
      }
    }
  } catch {
    // Fallback to verified GraphQL snapshot
  }

  return {
    data: {
      ...VERIFIED_LEETCODE_SNAPSHOT,
      fetchedAt: new Date().toISOString(),
    },
    warning:
      "Public third-party LeetCode proxy is temporarily rate-limited; displaying verified GraphQL profile snapshot for @Aarush2025.",
  };
}
