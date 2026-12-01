/**
 * Vercel Serverless Function: /api/leetcode
 * Queries https://leetcode.com/graphql for the fixed username "Aarush2025"
 * and returns solved counts, ranking, calendar, languages, topics, badges,
 * and recent accepted submissions with a 1-hour edge cache (s-maxage=3600).
 */

const LEETCODE_GRAPHQL_ENDPOINT = "https://leetcode.com/graphql";
const FIXED_USERNAME = "Aarush2025";

const LEETCODE_PROFILE_QUERY = `
  query getUserProfile($username: String!) {
    allQuestionsCount {
      difficulty
      count
    }
    matchedUser(username: $username) {
      username
      profile {
        realName
        userAvatar
        ranking
      }
      submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
          submissions
        }
        totalSubmissionNum {
          difficulty
          count
          submissions
        }
      }
      userCalendar {
        activeYears
        streak
        totalActiveDays
        submissionCalendar
      }
      languageProblemCount {
        languageName
        problemsSolved
      }
      tagProblemCounts {
        advanced {
          tagName
          problemsSolved
        }
        intermediate {
          tagName
          problemsSolved
        }
        fundamental {
          tagName
          problemsSolved
        }
      }
      badges {
        id
        displayName
        icon
        creationDate
      }
    }
    recentAcSubmissionList(username: $username, limit: 8) {
      id
      title
      titleSlug
      timestamp
    }
  }
`;

export default async function handler(req: any, res: any) {
  if (req.method && req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 7500);

    const upstream = await fetch(LEETCODE_GRAPHQL_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Referer: "https://leetcode.com",
        Origin: "https://leetcode.com",
        "User-Agent": "AarushRoyPortfolio/1.0 (+https://portfolio-phi-rosy-naxk1nm8m0.vercel.app)",
      },
      body: JSON.stringify({
        query: LEETCODE_PROFILE_QUERY,
        variables: { username: FIXED_USERNAME },
      }),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!upstream.ok) {
      res.setHeader(
        "Cache-Control",
        "public, s-maxage=60, stale-while-revalidate=300"
      );
      return res.status(502).json({
        error: `Upstream LeetCode GraphQL returned HTTP ${upstream.status}`,
      });
    }

    const payload = await upstream.json();
    const matchedUser = payload?.data?.matchedUser;

    if (!matchedUser) {
      res.setHeader(
        "Cache-Control",
        "public, s-maxage=60, stale-while-revalidate=300"
      );
      return res.status(502).json({
        error: "Invalid GraphQL payload from LeetCode",
      });
    }

    const allQuestions: { difficulty: string; count: number }[] =
      payload?.data?.allQuestionsCount || [];
    const acNums: { difficulty: string; count: number; submissions: number }[] =
      matchedUser?.submitStatsGlobal?.acSubmissionNum || [];
    const totalNums: { difficulty: string; count: number; submissions: number }[] =
      matchedUser?.submitStatsGlobal?.totalSubmissionNum || [];

    const findCount = (
      arr: { difficulty: string; count: number; submissions?: number }[],
      diff: string
    ) => arr.find((item) => item.difficulty === diff);

    const totalSolved = findCount(acNums, "All")?.count ?? 95;
    const easySolved = findCount(acNums, "Easy")?.count ?? 32;
    const mediumSolved = findCount(acNums, "Medium")?.count ?? 52;
    const hardSolved = findCount(acNums, "Hard")?.count ?? 11;

    const totalAcSubmissions = findCount(acNums, "All")?.submissions ?? 121;
    const totalSubmissions = findCount(totalNums, "All")?.submissions ?? 215;

    const totalQuestions = findCount(allQuestions, "All")?.count ?? 4128;
    const totalEasy = findCount(allQuestions, "Easy")?.count ?? 979;
    const totalMedium = findCount(allQuestions, "Medium")?.count ?? 2154;
    const totalHard = findCount(allQuestions, "Hard")?.count ?? 995;

    const acceptanceRate =
      totalSubmissions > 0
        ? Number(((totalAcSubmissions / totalSubmissions) * 100).toFixed(1))
        : 56.3;

    let submissionCalendar: Record<string, number> = {};
    try {
      if (typeof matchedUser?.userCalendar?.submissionCalendar === "string") {
        submissionCalendar = JSON.parse(
          matchedUser.userCalendar.submissionCalendar
        );
      }
    } catch {
      submissionCalendar = {};
    }

    const tagGroups = matchedUser?.tagProblemCounts || {};
    const topTopics = [
      ...(tagGroups.fundamental || []).map((t: any) => ({
        tagName: t.tagName,
        problemsSolved: t.problemsSolved,
        tier: "fundamental" as const,
      })),
      ...(tagGroups.intermediate || []).map((t: any) => ({
        tagName: t.tagName,
        problemsSolved: t.problemsSolved,
        tier: "intermediate" as const,
      })),
      ...(tagGroups.advanced || []).map((t: any) => ({
        tagName: t.tagName,
        problemsSolved: t.problemsSolved,
        tier: "advanced" as const,
      })),
    ].sort((a, b) => b.problemsSolved - a.problemsSolved);

    const languages = Array.isArray(matchedUser?.languageProblemCount)
      ? [...matchedUser.languageProblemCount].sort(
          (a: any, b: any) => b.problemsSolved - a.problemsSolved
        )
      : [];

    const recentSubmissions = Array.isArray(payload?.data?.recentAcSubmissionList)
      ? payload.data.recentAcSubmissionList.map((item: any) => ({
          id: String(item.id || item.timestamp),
          title: item.title,
          titleSlug: item.titleSlug,
          timestamp: Number(item.timestamp) || 0,
        }))
      : [];

    res.setHeader(
      "Cache-Control",
      "public, s-maxage=3600, stale-while-revalidate=86400"
    );
    return res.status(200).json({
      username: matchedUser.username || FIXED_USERNAME,
      profileUrl: `https://leetcode.com/u/${FIXED_USERNAME}/`,
      realName: matchedUser?.profile?.realName || "Aarush Roy",
      avatarUrl:
        matchedUser?.profile?.userAvatar ||
        "https://assets.leetcode.com/users/default_avatar.jpg",
      globalRanking:
        typeof matchedUser?.profile?.ranking === "number"
          ? matchedUser.profile.ranking
          : 1808806,
      totalQuestions,
      totalEasy,
      totalMedium,
      totalHard,
      totalSolved,
      easySolved,
      mediumSolved,
      hardSolved,
      totalAcSubmissions,
      totalSubmissions,
      acceptanceRate,
      activeDays: matchedUser?.userCalendar?.totalActiveDays ?? 54,
      maxStreak: matchedUser?.userCalendar?.streak ?? 12,
      activeYears: Array.isArray(matchedUser?.userCalendar?.activeYears)
        ? matchedUser.userCalendar.activeYears
        : [2025, 2026],
      languages,
      topTopics,
      badges: Array.isArray(matchedUser?.badges) ? matchedUser.badges : [],
      submissionCalendar,
      recentSubmissions,
      fetchedAt: new Date().toISOString(),
    });
  } catch {
    res.setHeader(
      "Cache-Control",
      "public, s-maxage=60, stale-while-revalidate=300"
    );
    return res.status(502).json({
      error: "Failed to reach LeetCode GraphQL endpoint",
    });
  }
}
