import {
  GitHubAccountConfig,
  GitHubProfile,
  GitHubRepository,
  GitHubRepositoryCollection,
  ProjectCategoryType,
  DeploymentVerificationState,
} from "../types/github";
import {
  GITHUB_ACCOUNTS,
  CURATED_FEATURED_PROJECTS,
  KNOWN_VERIFIED_DEPLOYMENTS,
} from "../data/featuredProjects";

export type {
  GitHubProfile,
  GitHubRepository,
  GitHubRepositoryCollection,
  ProjectCategoryType,
  DeploymentVerificationState,
};

const SESSION_CACHE_KEY = "aarush_roy_github_collection_v4";
const CACHE_TTL_MS = 15 * 60 * 1000;

interface CachedPayload {
  timestamp: number;
  data: GitHubRepositoryCollection;
}

export function normalizeExternalUrl(rawUrl: string | null | undefined): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  const withProtocol =
    trimmed.startsWith("http://") || trimmed.startsWith("https://")
      ? trimmed
      : `https://${trimmed}`;

  try {
    const parsed = new URL(withProtocol);
    // Never confuse a GitHub repository/profile URL with a live deployment URL
    if (
      parsed.hostname === "github.com" ||
      parsed.hostname === "www.github.com" ||
      parsed.hostname === "api.github.com"
    ) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

function classifyAndEnrichRepository(
  raw: Record<string, unknown>,
  account: GitHubAccountConfig
): GitHubRepository {
  const rawName = typeof raw.name === "string" ? raw.name : "repository";
  const fullName: string =
    typeof raw.full_name === "string" ? raw.full_name : `${account.username}/${rawName}`;
  const lowerFullName = fullName.toLowerCase();

  const curatedMatch = CURATED_FEATURED_PROJECTS.find(
    (c) => c.fullName.toLowerCase() === lowerFullName
  );
  const knownDeployment = KNOWN_VERIFIED_DEPLOYMENTS[lowerFullName];

  const rawHomepage = typeof raw.homepage === "string" ? raw.homepage.trim() : null;
  const normalizedHomepage = normalizeExternalUrl(rawHomepage);

  let verifiedLiveUrl: string | null = null;
  let deploymentVerification: DeploymentVerificationState = "no-deployment";

  if (knownDeployment) {
    verifiedLiveUrl = knownDeployment.verifiedLiveUrl;
    deploymentVerification = knownDeployment.state;
  } else if (curatedMatch && curatedMatch.verifiedLiveUrl) {
    verifiedLiveUrl = curatedMatch.verifiedLiveUrl;
    deploymentVerification = "verified-live";
  } else if (rawHomepage && !normalizedHomepage) {
    verifiedLiveUrl = null;
    deploymentVerification = "invalid-github-self-link";
  } else if (normalizedHomepage) {
    // Unknown external homepage that has not been verified via HTTP inspection
    verifiedLiveUrl = null;
    deploymentVerification = "unverified";
  }

  const isArchived = Boolean(raw.archived);
  const size = typeof raw.size === "number" ? raw.size : 0;
  const language: string | null = typeof raw.language === "string" ? raw.language : null;
  const topics: string[] = Array.isArray(raw.topics)
    ? raw.topics.filter((t): t is string => typeof t === "string")
    : [];

  // Determine honest ProjectCategoryType
  let category: ProjectCategoryType = "IN DEVELOPMENT";

  if (isArchived) {
    category = "ARCHIVED";
  } else if (knownDeployment?.categoryOverride) {
    category = knownDeployment.categoryOverride;
  } else if (curatedMatch) {
    category = curatedMatch.category;
  } else if (verifiedLiveUrl && deploymentVerification === "verified-live") {
    category = "LIVE";
  } else if (size > 30 && language) {
    category = "WORKING";
  } else if (size <= 15) {
    category = "EXPERIMENTAL";
  } else {
    category = "IN DEVELOPMENT";
  }

  // Build verified technologies list without fabrication
  const techSet = new Set<string>();
  if (curatedMatch?.technologies) {
    for (const t of curatedMatch.technologies) techSet.add(t);
  }
  if (language) techSet.add(language);
  for (const topic of topics) techSet.add(topic);

  const technologies = Array.from(techSet);
  const rawOwner =
    typeof raw.owner === "object" && raw.owner !== null
      ? (raw.owner as Record<string, unknown>)
      : {};

  return {
    id: typeof raw.id === "number" ? raw.id : 0,
    name: rawName,
    full_name: fullName,
    description: typeof raw.description === "string" ? raw.description : null,
    html_url:
      typeof raw.html_url === "string"
        ? raw.html_url
        : `https://github.com/${fullName}`,
    homepage: rawHomepage || null,
    verifiedLiveUrl,
    deploymentVerification,
    category,
    language,
    topics,
    technologies,
    stargazers_count:
      typeof raw.stargazers_count === "number" ? raw.stargazers_count : 0,
    forks_count: typeof raw.forks_count === "number" ? raw.forks_count : 0,
    size,
    has_pages: Boolean(raw.has_pages),
    updated_at:
      typeof raw.updated_at === "string" ? raw.updated_at : new Date().toISOString(),
    created_at:
      typeof raw.created_at === "string" ? raw.created_at : new Date().toISOString(),
    pushed_at:
      typeof raw.pushed_at === "string"
        ? raw.pushed_at
        : typeof raw.updated_at === "string"
          ? raw.updated_at
          : new Date().toISOString(),
    fork: Boolean(raw.fork),
    archived: isArchived,
    visibility: typeof raw.visibility === "string" ? raw.visibility : "public",
    owner: {
      login:
        typeof rawOwner.login === "string" ? rawOwner.login : account.username,
      avatar_url:
        typeof rawOwner.avatar_url === "string" ? rawOwner.avatar_url : "",
      html_url:
        typeof rawOwner.html_url === "string"
          ? rawOwner.html_url
          : account.profileUrl,
    },
    sourceProfile: account.username,
    sourceProfileUrl: account.profileUrl,
    displayTitle: curatedMatch?.displayTitle || rawName,
    curatedSummary: curatedMatch?.curatedSummary,
    architectureHighlights: curatedMatch?.architectureHighlights,
    previewImage: curatedMatch?.previewImage,
  };
}

async function fetchGitHubProfile(
  account: GitHubAccountConfig
): Promise<{
  profile: GitHubProfile;
  rateLimitRemaining: number | null;
  rateLimitReset: string | null;
}> {
  const url = `https://api.github.com/users/${encodeURIComponent(account.username)}`;
  const response = await fetch(url, {
    headers: {
      Accept: "application/vnd.github+json",
    },
  });

  const rateRemainingHeader = response.headers.get("x-ratelimit-remaining");
  const rateResetHeader = response.headers.get("x-ratelimit-reset");
  const rateLimitRemaining = rateRemainingHeader ? parseInt(rateRemainingHeader, 10) : null;
  const rateLimitReset = rateResetHeader
    ? new Date(parseInt(rateResetHeader, 10) * 1000).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
    : null;

  if (!response.ok) {
    if (response.status === 403 || response.status === 429) {
      throw new Error(
        `GitHub API rate limit reached while fetching @${account.username}${
          rateLimitReset ? ` (resets at ${rateLimitReset})` : ""
        }.`
      );
    }
    if (response.status === 404) {
      throw new Error(`GitHub profile @${account.username} was not found.`);
    }
    throw new Error(
      `Failed to fetch GitHub profile @${account.username} (HTTP ${response.status}).`
    );
  }

  const raw = await response.json();
  const profile: GitHubProfile = {
    login: raw.login || account.username,
    id: raw.id,
    avatar_url: raw.avatar_url,
    html_url: raw.html_url || account.profileUrl,
    name: raw.name ?? null,
    bio: raw.bio ?? null,
    public_repos: typeof raw.public_repos === "number" ? raw.public_repos : 0,
    followers: typeof raw.followers === "number" ? raw.followers : 0,
    following: typeof raw.following === "number" ? raw.following : 0,
    created_at: raw.created_at,
    updated_at: raw.updated_at,
    blog: raw.blog ?? null,
    location: raw.location ?? null,
    roleLabel: account.roleLabel,
  };

  return { profile, rateLimitRemaining, rateLimitReset };
}

async function fetchAllProfileRepositories(
  account: GitHubAccountConfig
): Promise<{
  repos: GitHubRepository[];
  rateLimitRemaining: number | null;
  rateLimitReset: string | null;
}> {
  const allRepos: GitHubRepository[] = [];
  let page = 1;
  const perPage = 100;
  const maxPages = 10;
  let latestRateRemaining: number | null = null;
  let latestRateReset: string | null = null;

  while (page <= maxPages) {
    const url = `https://api.github.com/users/${encodeURIComponent(
      account.username
    )}/repos?per_page=${perPage}&page=${page}&sort=updated`;

    const response = await fetch(url, {
      headers: {
        Accept: "application/vnd.github+json",
      },
    });

    const rateRemainingHeader = response.headers.get("x-ratelimit-remaining");
    const rateResetHeader = response.headers.get("x-ratelimit-reset");
    if (rateRemainingHeader !== null) {
      latestRateRemaining = parseInt(rateRemainingHeader, 10);
    }
    if (rateResetHeader !== null) {
      latestRateReset = new Date(parseInt(rateResetHeader, 10) * 1000).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
    }

    if (!response.ok) {
      if (response.status === 403 || response.status === 429) {
        throw new Error(
          `GitHub API rate limit reached while loading repositories for @${account.username}${
            latestRateReset ? ` (resets at ${latestRateReset})` : ""
          }.`
        );
      }
      if (response.status === 404) {
        throw new Error(`Repositories for GitHub user @${account.username} were not found.`);
      }
      throw new Error(
        `GitHub API error for @${account.username} repositories (HTTP ${response.status}).`
      );
    }

    const rawPage: unknown = await response.json();
    if (!Array.isArray(rawPage)) {
      break;
    }

    for (const item of rawPage) {
      if (typeof item !== "object" || item === null) continue;
      const record = item as Record<string, unknown>;
      // Never include private or non-public repositories
      if (record.private === true) continue;
      if (typeof record.visibility === "string" && record.visibility !== "public") {
        continue;
      }
      const repo = classifyAndEnrichRepository(record, account);
      allRepos.push(repo);
    }

    if (rawPage.length < perPage) {
      break;
    }
    page += 1;
  }

  return {
    repos: allRepos,
    rateLimitRemaining: latestRateRemaining,
    rateLimitReset: latestRateReset,
  };
}

export async function fetchCombinedGitHubCollection(options?: {
  forceRefresh?: boolean;
}): Promise<GitHubRepositoryCollection> {
  const forceRefresh = options?.forceRefresh ?? false;

  if (!forceRefresh && typeof window !== "undefined") {
    try {
      const cachedRaw = sessionStorage.getItem(SESSION_CACHE_KEY);
      if (cachedRaw) {
        const parsed: CachedPayload = JSON.parse(cachedRaw);
        if (Date.now() - parsed.timestamp < CACHE_TTL_MS && parsed.data) {
          return parsed.data;
        }
      }
    } catch {
      // Ignore storage error
    }
  }

  const profiles: GitHubProfile[] = [];
  const repoMap = new Map<string, GitHubRepository>();
  const partialErrors: { username: string; message: string }[] = [];
  let lowestRateRemaining: number | null = null;
  let rateLimitReset: string | null = null;

  await Promise.all(
    GITHUB_ACCOUNTS.map(async (account) => {
      try {
        const [profileResult, reposResult] = await Promise.all([
          fetchGitHubProfile(account),
          fetchAllProfileRepositories(account),
        ]);

        profiles.push(profileResult.profile);

        for (const r of [profileResult.rateLimitRemaining, reposResult.rateLimitRemaining]) {
          if (typeof r === "number") {
            if (lowestRateRemaining === null || r < lowestRateRemaining) {
              lowestRateRemaining = r;
            }
          }
        }
        if (reposResult.rateLimitReset || profileResult.rateLimitReset) {
          rateLimitReset = reposResult.rateLimitReset || profileResult.rateLimitReset;
        }

        for (const repo of reposResult.repos) {
          const key = repo.full_name.toLowerCase();
          if (!repoMap.has(key)) {
            repoMap.set(key, repo);
          }
        }
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : `Unable to retrieve GitHub data for @${account.username}.`;
        partialErrors.push({ username: account.username, message });
      }
    })
  );

  if (profiles.length === 0 && partialErrors.length > 0) {
    throw new Error(partialErrors.map((e) => e.message).join(" "));
  }

  const orderedProfiles = GITHUB_ACCOUNTS.map((acc) =>
    profiles.find((p) => p.login.toLowerCase() === acc.username.toLowerCase())
  ).filter((p): p is GitHubProfile => Boolean(p));

  const combinedRepositories = Array.from(repoMap.values()).sort(
    (a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
  );

  const collection: GitHubRepositoryCollection = {
    profiles: orderedProfiles,
    repositories: combinedRepositories,
    fetchedAt: new Date().toISOString(),
    rateLimitRemaining: lowestRateRemaining,
    rateLimitReset,
    partialErrors,
  };

  if (typeof window !== "undefined") {
    try {
      const payload: CachedPayload = {
        timestamp: Date.now(),
        data: collection,
      };
      sessionStorage.setItem(SESSION_CACHE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore quota error
    }
  }

  return collection;
}
