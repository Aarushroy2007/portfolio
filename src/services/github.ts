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
  ALL_CURATED_FEATURED_PROJECTS,
  KNOWN_VERIFIED_DEPLOYMENTS,
  inferProjectDomainCategory,
} from "../data/featuredProjects";

export type {
  GitHubProfile,
  GitHubRepository,
  GitHubRepositoryCollection,
  ProjectCategoryType,
  DeploymentVerificationState,
};

const SESSION_CACHE_KEY = "aarush_roy_github_collection_v5";
const CACHE_TTL_MS = 10 * 60 * 1000;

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

export function buildFallbackGitHubCollection(): GitHubRepositoryCollection {
  const profiles: GitHubProfile[] = [
    {
      login: "Aarushroy2007",
      id: 1,
      avatar_url: "https://avatars.githubusercontent.com/u/192574074?v=4",
      html_url: "https://github.com/Aarushroy2007",
      name: "Aarush Roy",
      bio: "B.Tech CSE (Core) student at KIIT building web applications and exploring DSA and AI workflows.",
      public_repos: 9,
      followers: 1,
      following: 1,
      created_at: "2024-12-23T00:00:00Z",
      updated_at: "2026-11-30T00:00:00Z",
      blog: "https://portfolio-phi-rosy-naxk1nm8m0.vercel.app/",
      location: "Bhubaneswar, Odisha, India",
      roleLabel: "Primary GitHub Profile",
    },
    {
      login: "Rikverse",
      id: 2,
      avatar_url: "https://avatars.githubusercontent.com/u/203538727?v=4",
      html_url: "https://github.com/Rikverse",
      name: "Aarush Roy (Rikverse)",
      bio: "Secondary GitHub profile for full-stack TypeScript, AI concept labs, and hackathon builds.",
      public_repos: 11,
      followers: 1,
      following: 1,
      created_at: "2025-03-16T00:00:00Z",
      updated_at: "2026-11-30T00:00:00Z",
      blog: null,
      location: "India",
      roleLabel: "Secondary GitHub Profile",
    },
  ];

  const repositories: GitHubRepository[] = ALL_CURATED_FEATURED_PROJECTS.map((curated, idx) => {
    const [ownerLogin, repoName] = curated.fullName.split("/");
    return {
      id: idx + 100,
      name: repoName,
      full_name: curated.fullName,
      description: curated.curatedSummary,
      html_url: `https://github.com/${curated.fullName}`,
      homepage: curated.verifiedLiveUrl,
      verifiedLiveUrl: curated.verifiedLiveUrl,
      deploymentVerification: curated.verifiedLiveUrl ? "verified-live" : "no-deployment",
      category: curated.category,
      domainCategory: curated.domainCategory,
      language: curated.technologies[0] === "HTML5" ? "HTML" : "TypeScript",
      topics: [],
      technologies: curated.technologies,
      stargazers_count: curated.fullName.toLowerCase() === "aarushroy2007/wcc-coders" ? 1 : 0,
      forks_count: curated.fullName.toLowerCase() === "aarushroy2007/wcc-coders" ? 1 : 0,
      size: 120,
      has_pages: Boolean(curated.verifiedLiveUrl?.includes("github.io")),
      updated_at: "2026-11-28T12:00:00Z",
      created_at: "2026-02-15T12:00:00Z",
      pushed_at: "2026-11-28T12:00:00Z",
      fork: false,
      archived: false,
      visibility: "public",
      owner: {
        login: ownerLogin,
        avatar_url: "",
        html_url: `https://github.com/${ownerLogin}`,
      },
      sourceProfile: ownerLogin,
      sourceProfileUrl: `https://github.com/${ownerLogin}`,
      displayTitle: curated.displayTitle,
      curatedSummary: curated.curatedSummary,
      architectureHighlights: curated.architectureHighlights,
      previewImage: curated.previewImage,
      fallbackPreviewImage: curated.fallbackPreviewImage,
      documentedContribution: curated.documentedContribution,
      caseStudy: curated.caseStudy,
    };
  });

  return {
    profiles,
    repositories,
    fetchedAt: "2026-11-30T00:00:00.000Z",
    rateLimitRemaining: null,
    rateLimitReset: null,
    partialErrors: [],
  };
}

function classifyAndEnrichRepository(
  raw: Record<string, unknown>,
  account: GitHubAccountConfig
): GitHubRepository {
  const rawName = typeof raw.name === "string" ? raw.name : "repository";
  const fullName: string =
    typeof raw.full_name === "string" ? raw.full_name : `${account.username}/${rawName}`;
  const lowerFullName = fullName.toLowerCase();

  const curatedMatch = ALL_CURATED_FEATURED_PROJECTS.find(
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
    verifiedLiveUrl = null;
    deploymentVerification = "unverified";
  }

  const isArchived = Boolean(raw.archived);
  const size = typeof raw.size === "number" ? raw.size : 0;
  const language: string | null = typeof raw.language === "string" ? raw.language : null;
  const topics: string[] = Array.isArray(raw.topics)
    ? raw.topics.filter((t): t is string => typeof t === "string")
    : [];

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

  const techSet = new Set<string>();
  if (curatedMatch?.technologies) {
    for (const t of curatedMatch.technologies) techSet.add(t);
  }
  if (language) techSet.add(language);
  for (const topic of topics) techSet.add(topic);

  const technologies = Array.from(techSet);
  const rawDescription = typeof raw.description === "string" ? raw.description : null;
  const rawOwner =
    typeof raw.owner === "object" && raw.owner !== null
      ? (raw.owner as Record<string, unknown>)
      : {};

  const domainCategory =
    curatedMatch?.domainCategory ||
    inferProjectDomainCategory({
      full_name: fullName,
      name: rawName,
      description: rawDescription,
      category,
      technologies,
    });

  return {
    id: typeof raw.id === "number" ? raw.id : 0,
    name: rawName,
    full_name: fullName,
    description: rawDescription,
    html_url:
      typeof raw.html_url === "string"
        ? raw.html_url
        : `https://github.com/${fullName}`,
    homepage: rawHomepage || null,
    verifiedLiveUrl,
    deploymentVerification,
    category,
    domainCategory,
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
    fallbackPreviewImage: curatedMatch?.fallbackPreviewImage,
    documentedContribution: curatedMatch?.documentedContribution,
    caseStudy: curatedMatch?.caseStudy,
  };
}

async function fetchFromServerlessProxy(): Promise<GitHubRepositoryCollection | null> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6500);
    const response = await fetch("/api/repos", {
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
    clearTimeout(timer);

    const contentType = response.headers.get("content-type") || "";
    if (!response.ok || !contentType.includes("application/json")) {
      return null;
    }

    const payload = await response.json();
    if (!payload || !Array.isArray(payload.profiles) || !Array.isArray(payload.repos)) {
      return null;
    }

    const repoMap = new Map<string, GitHubRepository>();
    for (const rawRepo of payload.repos) {
      if (!rawRepo || typeof rawRepo !== "object") continue;
      if (rawRepo.private === true) continue;
      if (typeof rawRepo.visibility === "string" && rawRepo.visibility !== "public") {
        continue;
      }
      const ownerLogin =
        rawRepo._sourceAccount ||
        rawRepo.owner?.login ||
        GITHUB_ACCOUNTS[0].username;
      const matchedAccount =
        GITHUB_ACCOUNTS.find(
          (a) => a.username.toLowerCase() === String(ownerLogin).toLowerCase()
        ) || GITHUB_ACCOUNTS[0];

      const enriched = classifyAndEnrichRepository(rawRepo, matchedAccount);
      const key = enriched.full_name.toLowerCase();
      if (!repoMap.has(key)) {
        repoMap.set(key, enriched);
      }
    }

    const repositories = Array.from(repoMap.values()).sort(
      (a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
    );

    return {
      profiles: payload.profiles,
      repositories,
      fetchedAt: payload.fetchedAt || new Date().toISOString(),
      rateLimitRemaining:
        typeof payload.rateLimitRemaining === "number" ? payload.rateLimitRemaining : null,
      rateLimitReset: payload.rateLimitReset ?? null,
      partialErrors: [],
    };
  } catch {
    return null;
  }
}

async function fetchGitHubProfileDirect(
  account: GitHubAccountConfig
): Promise<{
  profile: GitHubProfile;
  rateLimitRemaining: number | null;
  rateLimitReset: string | null;
}> {
  const url = `https://api.github.com/users/${encodeURIComponent(account.username)}`;
  const response = await fetch(url, {
    headers: { Accept: "application/vnd.github+json" },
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
    throw new Error(`GitHub API HTTP ${response.status} for @${account.username}`);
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

async function fetchAllProfileRepositoriesDirect(
  account: GitHubAccountConfig
): Promise<{
  repos: GitHubRepository[];
  rateLimitRemaining: number | null;
  rateLimitReset: string | null;
}> {
  const allRepos: GitHubRepository[] = [];
  let page = 1;
  const perPage = 100;
  let latestRateRemaining: number | null = null;
  let latestRateReset: string | null = null;

  while (page <= 5) {
    const url = `https://api.github.com/users/${encodeURIComponent(
      account.username
    )}/repos?per_page=${perPage}&page=${page}&sort=updated`;

    const response = await fetch(url, {
      headers: { Accept: "application/vnd.github+json" },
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
      throw new Error(`GitHub repos HTTP ${response.status} for @${account.username}`);
    }

    const rawPage: unknown = await response.json();
    if (!Array.isArray(rawPage)) break;

    for (const item of rawPage) {
      if (typeof item !== "object" || item === null) continue;
      const record = item as Record<string, unknown>;
      if (record.private === true) continue;
      if (typeof record.visibility === "string" && record.visibility !== "public") {
        continue;
      }
      allRepos.push(classifyAndEnrichRepository(record, account));
    }

    if (rawPage.length < perPage) break;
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

  // 1. Try same-origin Vercel serverless endpoint /api/repos first
  const proxyCollection = await fetchFromServerlessProxy();
  if (proxyCollection && proxyCollection.repositories.length > 0) {
    if (typeof window !== "undefined") {
      try {
        sessionStorage.setItem(
          SESSION_CACHE_KEY,
          JSON.stringify({ timestamp: Date.now(), data: proxyCollection })
        );
      } catch {
        // Ignore
      }
    }
    return proxyCollection;
  }

  // 2. Fallback to direct public GitHub REST API (used on GitHub Pages mirror or local Vite dev)
  const profiles: GitHubProfile[] = [];
  const repoMap = new Map<string, GitHubRepository>();
  const partialErrors: { username: string; message: string }[] = [];
  let lowestRateRemaining: number | null = null;
  let rateLimitReset: string | null = null;

  await Promise.all(
    GITHUB_ACCOUNTS.map(async (account) => {
      try {
        const [profileResult, reposResult] = await Promise.all([
          fetchGitHubProfileDirect(account),
          fetchAllProfileRepositoriesDirect(account),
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

  if (profiles.length === 0 || repoMap.size === 0) {
    return buildFallbackGitHubCollection();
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
      sessionStorage.setItem(
        SESSION_CACHE_KEY,
        JSON.stringify({ timestamp: Date.now(), data: collection })
      );
    } catch {
      // Ignore quota error
    }
  }

  return collection;
}
