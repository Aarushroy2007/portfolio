/**
 * Vercel Serverless Function: /api/repos
 * Fetches public GitHub profiles and all pages of public repositories for
 * @Aarushroy2007 and @Rikverse using optional server-side GITHUB_TOKEN
 * and caches the response at the edge for 10 minutes (s-maxage=600).
 */

const GITHUB_USERS = [
  {
    username: "Aarushroy2007",
    roleLabel: "Primary GitHub Profile",
    profileUrl: "https://github.com/Aarushroy2007",
  },
  {
    username: "Rikverse",
    roleLabel: "Secondary GitHub Profile",
    profileUrl: "https://github.com/Rikverse",
  },
];

function buildGitHubHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "AarushRoyPortfolio/1.0",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  const token = process.env.GITHUB_TOKEN;
  if (token && token.trim().length > 0) {
    headers.Authorization = `Bearer ${token.trim()}`;
  }
  return headers;
}

async function fetchUserAndRepos(account: (typeof GITHUB_USERS)[number]) {
  const headers = buildGitHubHeaders();

  const profileRes = await fetch(
    `https://api.github.com/users/${encodeURIComponent(account.username)}`,
    { headers }
  );

  if (!profileRes.ok) {
    throw new Error(
      `GitHub profile fetch failed for @${account.username} (HTTP ${profileRes.status})`
    );
  }

  const rawProfile = await profileRes.json();

  const allRepos: Record<string, unknown>[] = [];
  let page = 1;
  const perPage = 100;

  while (page <= 5) {
    const reposRes = await fetch(
      `https://api.github.com/users/${encodeURIComponent(
        account.username
      )}/repos?per_page=${perPage}&page=${page}&sort=updated`,
      { headers }
    );

    if (!reposRes.ok) {
      throw new Error(
        `GitHub repos fetch failed for @${account.username} (HTTP ${reposRes.status})`
      );
    }

    const rawPage = await reposRes.json();
    if (!Array.isArray(rawPage)) break;

    for (const repo of rawPage) {
      if (repo && typeof repo === "object" && !repo.private && repo.visibility !== "private") {
        allRepos.push({
          ...repo,
          _sourceAccount: account.username,
          _sourceProfileUrl: account.profileUrl,
        });
      }
    }

    if (rawPage.length < perPage) break;
    page += 1;
  }

  const rateRemainingHeader = profileRes.headers.get("x-ratelimit-remaining");
  const rateResetHeader = profileRes.headers.get("x-ratelimit-reset");

  return {
    profile: {
      login: rawProfile.login || account.username,
      id: rawProfile.id,
      avatar_url: rawProfile.avatar_url,
      html_url: rawProfile.html_url || account.profileUrl,
      name: rawProfile.name ?? null,
      bio: rawProfile.bio ?? null,
      public_repos:
        typeof rawProfile.public_repos === "number" ? rawProfile.public_repos : allRepos.length,
      followers: typeof rawProfile.followers === "number" ? rawProfile.followers : 0,
      following: typeof rawProfile.following === "number" ? rawProfile.following : 0,
      created_at: rawProfile.created_at,
      updated_at: rawProfile.updated_at,
      blog: rawProfile.blog ?? null,
      location: rawProfile.location ?? null,
      roleLabel: account.roleLabel,
    },
    repos: allRepos,
    rateLimitRemaining: rateRemainingHeader ? parseInt(rateRemainingHeader, 10) : null,
    rateLimitReset: rateResetHeader
      ? new Date(parseInt(rateResetHeader, 10) * 1000).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })
      : null,
  };
}

export default async function handler(req: any, res: any) {
  if (req.method && req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    const results = await Promise.all(GITHUB_USERS.map(fetchUserAndRepos));
    const profiles = results.map((r) => r.profile);
    const repos = results.flatMap((r) => r.repos);
    const rateLimits = results
      .map((r) => r.rateLimitRemaining)
      .filter((v): v is number => typeof v === "number");

    res.setHeader(
      "Cache-Control",
      "public, s-maxage=600, stale-while-revalidate=3600"
    );
    return res.status(200).json({
      profiles,
      repos,
      rateLimitRemaining: rateLimits.length > 0 ? Math.min(...rateLimits) : null,
      rateLimitReset: results[0]?.rateLimitReset ?? null,
      fetchedAt: new Date().toISOString(),
    });
  } catch (err) {
    res.setHeader(
      "Cache-Control",
      "public, s-maxage=60, stale-while-revalidate=300"
    );
    return res.status(502).json({
      error:
        err instanceof Error
          ? err.message
          : "Failed to fetch GitHub profiles and repositories",
    });
  }
}
