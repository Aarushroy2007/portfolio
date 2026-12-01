import React, { useState, useMemo, useEffect, useRef } from "react";
import {
  Search,
  RefreshCw,
  AlertCircle,
  FolderGit2,
  ArrowUpDown,
  ChevronDown,
  X,
  Calendar,
  ArrowUpRight,
} from "lucide-react";
import { useGitHubData } from "../hooks/useGitHubData";
import { SHOW_ONLY_LIVE_PROJECTS } from "../data/featuredProjects";
import { GitHubProfileCard } from "../components/GitHubProfileCard";
import { GitHubRepoCard } from "../components/GitHubRepoCard";
import { PageHeaderBand } from "../components/PageHeaderBand";
import { NextPageStrip } from "../components/NextPageStrip";
import {
  gsap,
  ScrollTrigger,
  registerGsapPlugins,
  prefersReducedMotion,
} from "../animations/gsapConfig";

type SortOption = "updated" | "stars" | "created" | "alphabetical";
type ArchiveCategoryTab =
  | "all"
  | "featured"
  | "in-development"
  | "experimental"
  | "archived";

const INITIAL_VISIBLE_COUNT = 12;
const LOAD_MORE_STEP = 12;

const MONTH_LABELS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export const GitHubPage: React.FC = () => {
  const {
    profiles,
    repositories,
    loading,
    refreshing,
    error,
    partialErrors,
    fetchedAt,
    rateLimitRemaining,
    refreshGitHubData,
    ensureGitHubDataLoaded,
    isRepoFeatured,
    toggleFeaturedRepo,
  } = useGitHubData();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<ArchiveCategoryTab>("all");
  const [selectedLanguage, setSelectedLanguage] = useState<string>("all");
  const [selectedProfile, setSelectedProfile] = useState<string>("all");
  const [sortBy, setSortBy] = useState<SortOption>("updated");
  const [visibleCount, setVisibleCount] = useState<number>(
    INITIAL_VISIBLE_COUNT
  );

  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureGitHubDataLoaded();
  }, [ensureGitHubDataLoaded]);

  useEffect(() => {
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  }, [
    searchQuery,
    selectedCategory,
    selectedLanguage,
    selectedProfile,
    sortBy,
  ]);

  const contributionMonths = useMemo(() => {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();

    const buckets: {
      key: string;
      label: string;
      year: number;
      month: number;
      aarushCount: number;
      rikverseCount: number;
      total: number;
      repos: string[];
    }[] = [];

    for (let offset = 11; offset >= 0; offset--) {
      const d = new Date(currentYear, currentMonth - offset, 1);
      const y = d.getFullYear();
      const m = d.getMonth();
      buckets.push({
        key: `${y}-${String(m + 1).padStart(2, "0")}`,
        label: `${MONTH_LABELS[m]} '${String(y).slice(-2)}`,
        year: y,
        month: m,
        aarushCount: 0,
        rikverseCount: 0,
        total: 0,
        repos: [],
      });
    }

    for (const repo of repositories) {
      const dates = [repo.pushed_at, repo.updated_at, repo.created_at].filter(
        Boolean
      );
      const recordedBuckets = new Set<string>();

      for (const iso of dates) {
        const dt = new Date(iso);
        if (Number.isNaN(dt.getTime())) continue;
        const bKey = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(
          2,
          "0"
        )}`;
        if (recordedBuckets.has(bKey)) continue;
        const bucket = buckets.find((b) => b.key === bKey);
        if (bucket) {
          recordedBuckets.add(bKey);
          if (repo.owner.login.toLowerCase() === "rikverse") {
            bucket.rikverseCount += 1;
          } else {
            bucket.aarushCount += 1;
          }
          bucket.total += 1;
          if (!bucket.repos.includes(repo.name)) {
            bucket.repos.push(repo.name);
          }
        }
      }
    }

    return buckets;
  }, [repositories]);

  const categoryTabCounts = useMemo(() => {
    return {
      all: repositories.length,
      featured: repositories.filter((r) => isRepoFeatured(r.full_name)).length,
      "in-development": repositories.filter(
        (r) => r.category === "IN DEVELOPMENT"
      ).length,
      experimental: repositories.filter((r) => r.category === "EXPERIMENTAL")
        .length,
      archived: repositories.filter(
        (r) => r.category === "ARCHIVED" || r.archived
      ).length,
    };
  }, [repositories, isRepoFeatured]);

  const availableLanguages = useMemo(() => {
    const langSet = new Set<string>();
    for (const repo of repositories) {
      if (repo.language) {
        langSet.add(repo.language);
      }
    }
    return Array.from(langSet).sort((a, b) => a.localeCompare(b));
  }, [repositories]);

  const availableProfiles = useMemo(() => {
    const profileSet = new Set<string>(["Aarushroy2007", "Rikverse"]);
    for (const repo of repositories) {
      if (repo.sourceProfile) {
        profileSet.add(repo.sourceProfile);
      }
    }
    return Array.from(profileSet);
  }, [repositories]);

  const filteredAndSortedRepos = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = repositories.filter((repo) => {
      if (selectedCategory === "featured" && !isRepoFeatured(repo.full_name)) {
        return false;
      }
      if (
        selectedCategory === "in-development" &&
        repo.category !== "IN DEVELOPMENT"
      ) {
        return false;
      }
      if (
        selectedCategory === "experimental" &&
        repo.category !== "EXPERIMENTAL"
      ) {
        return false;
      }
      if (
        selectedCategory === "archived" &&
        repo.category !== "ARCHIVED" &&
        !repo.archived
      ) {
        return false;
      }

      if (
        selectedProfile !== "all" &&
        repo.sourceProfile.toLowerCase() !== selectedProfile.toLowerCase() &&
        repo.owner.login.toLowerCase() !== selectedProfile.toLowerCase()
      ) {
        return false;
      }

      if (selectedLanguage !== "all") {
        if (
          !repo.language ||
          repo.language.toLowerCase() !== selectedLanguage.toLowerCase()
        ) {
          return false;
        }
      }

      if (query) {
        const nameMatch = repo.name.toLowerCase().includes(query);
        const fullNameMatch = repo.full_name.toLowerCase().includes(query);
        const titleMatch = (repo.displayTitle || "")
          .toLowerCase()
          .includes(query);
        const descMatch = (repo.curatedSummary || repo.description || "")
          .toLowerCase()
          .includes(query);
        const topicMatch = repo.topics.some((t) =>
          t.toLowerCase().includes(query)
        );
        if (
          !nameMatch &&
          !fullNameMatch &&
          !titleMatch &&
          !descMatch &&
          !topicMatch
        ) {
          return false;
        }
      }

      return true;
    });

    return filtered.sort((a, b) => {
      if (sortBy === "updated") {
        return (
          new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
        );
      }
      if (sortBy === "created") {
        return (
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
      }
      if (sortBy === "stars") {
        if (b.stargazers_count !== a.stargazers_count) {
          return b.stargazers_count - a.stargazers_count;
        }
        return (
          new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
        );
      }
      if (sortBy === "alphabetical") {
        return a.name.localeCompare(b.name);
      }
      return 0;
    });
  }, [
    repositories,
    searchQuery,
    selectedCategory,
    selectedLanguage,
    selectedProfile,
    sortBy,
    isRepoFeatured,
  ]);

  const visibleRepos = filteredAndSortedRepos.slice(0, visibleCount);
  const hasMore = visibleCount < filteredAndSortedRepos.length;

  useEffect(() => {
    const container = pageRef.current;
    if (!container) return;
    registerGsapPlugins();
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.refresh();
    }, container);

    return () => ctx.revert();
  }, [loading, repositories.length, visibleCount]);

  const handleProfileCardFilter = (username: string) => {
    setSelectedProfile((prev) =>
      prev.toLowerCase() === username.toLowerCase() ? "all" : username
    );
  };

  const clearAllFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedLanguage("all");
    setSelectedProfile("all");
    setSortBy("updated");
  };

  return (
    <div ref={pageRef} className="pt-28">
      <PageHeaderBand
        index="03 / GITHUB"
        headingId="github-page-heading"
        titlePrefix="GitHub Profiles &"
        titleItalic="Repository"
        titleSuffix="Archive"
        description={
          <>
            Automatically retrieved and combined across{" "}
            <strong>@Aarushroy2007</strong> and <strong>@Rikverse</strong>.
            Deduplicated by <code>full_name</code> with original account
            ownership preserved.
          </>
        }
        metaRight={`${repositories.length} PUBLIC REPOSITORIES`}
      />

      <section
        id="github-archive"
        aria-labelledby="github-page-heading"
        className="pb-20 border-b border-hairline"
      >
        <div className="container-1200">
          {/* GitHub Page Signature: Mono Header Strip of Live Counts (Repos, Profiles, Featured, Languages) */}
          <div className="mb-10 card-surface px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <div className="flex items-center gap-2">
                <span className="text-muted uppercase tracking-[0.08em]">
                  LIVE REPOS
                </span>
                <span className="px-2 py-0.5 bg-accent text-on-accent font-semibold tabular-nums rounded-xs">
                  {String(repositories.length).padStart(2, "0")}
                </span>
              </div>
              <span aria-hidden="true" className="text-hairline hidden sm:inline">
                |
              </span>
              <div className="flex items-center gap-2">
                <span className="text-muted uppercase tracking-[0.08em]">
                  PROFILES
                </span>
                <span className="text-ink font-semibold tabular-nums">
                  {String(availableProfiles.length).padStart(2, "0")}
                </span>
                <span className="text-muted">
                  (@Aarushroy2007 · @Rikverse)
                </span>
              </div>
              <span aria-hidden="true" className="text-hairline hidden md:inline">
                |
              </span>
              <div className="flex items-center gap-2">
                <span className="text-muted uppercase tracking-[0.08em]">
                  FEATURED
                </span>
                <span className="text-accent-text font-semibold tabular-nums">
                  {String(categoryTabCounts.featured).padStart(2, "0")}
                </span>
              </div>
              { rateLimitRemaining !== null && (
                <>
                  <span
                    aria-hidden="true"
                    className="text-hairline hidden lg:inline"
                  >
                    |
                  </span>
                  <span className="text-muted tabular-nums">
                    QUOTA: {rateLimitRemaining} REM
                  </span>
                </>
              )}
            </div>

            <div className="flex items-center gap-4">
              {fetchedAt && (
                <span className="hidden sm:inline text-muted tabular-nums">
                  Synced{" "}
                  {new Date(fetchedAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              )}
              <button
                type="button"
                onClick={() => refreshGitHubData()}
                disabled={loading || refreshing}
                className="btn-secondary disabled:opacity-50 cursor-pointer whitespace-nowrap shrink-0"
              >
                <RefreshCw
                  aria-hidden="true"
                  className={`w-3.5 h-3.5 text-accent-text ${
                    loading || refreshing ? "animate-spin" : ""
                  }`}
                />
                <span>
                  {refreshing ? "Refreshing API..." : "Refresh GitHub Data"}
                </span>
              </button>
            </div>
          </div>

          {/* 1. Dual GitHub Profile Overview Cards */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-5">
              <h2 className="mono-kicker text-accent-text font-semibold">
                01 / CONNECTED GITHUB ACCOUNTS
              </h2>
              {selectedProfile !== "all" && (
                <button
                  type="button"
                  onClick={() => setSelectedProfile("all")}
                  className="min-h-[44px] px-2 text-xs font-mono text-accent-text hover:underline cursor-pointer"
                >
                  Show Both Accounts
                </button>
              )}
            </div>

            {loading && profiles.length === 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[0, 1].map((skeletonIdx) => (
                  <div
                    key={skeletonIdx}
                    className="card-surface p-7 h-56 animate-pulse flex flex-col justify-between"
                  >
                    <div className="h-4 w-36 bg-raised rounded-xs" />
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-xs bg-raised" />
                      <div className="space-y-2 flex-1">
                        <div className="h-5 w-40 bg-raised rounded-xs" />
                        <div className="h-3 w-28 bg-raised rounded-xs" />
                      </div>
                    </div>
                    <div className="h-4 w-56 bg-raised rounded-xs" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {profiles.map((profile) => (
                  <GitHubProfileCard
                    key={profile.login}
                    profile={profile}
                    isSelectedSource={
                      selectedProfile.toLowerCase() ===
                      profile.login.toLowerCase()
                    }
                    onFilterByProfile={handleProfileCardFilter}
                  />
                ))}
              </div>
            )}
          </div>

          {/* 2. GitHub Contribution & Push Activity Calendar (Dense Data-Dashboard Grid) */}
          <div className="mb-14 card-surface p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-6 border-b border-hairline">
              <div>
                <div className="mono-kicker text-xs text-accent-text font-semibold flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>02 / CONTRIBUTION & REPOSITORY PUSH CALENDAR</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-display text-ink mt-1">
                  12-Month Public Repository Activity (@Aarushroy2007 & @Rikverse)
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                <a
                  href="https://github.com/Aarushroy2007"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-accent-text hover:underline"
                >
                  <span>@Aarushroy2007 Graph</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="https://github.com/Rikverse"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-ink hover:text-accent-text hover:underline"
                >
                  <span>@Rikverse Graph</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {contributionMonths.map((bucket) => {
                const isHigh = bucket.total >= 5;
                const isMedium = bucket.total >= 2 && bucket.total < 5;

                return (
                  <div
                    key={bucket.key}
                    className={`rounded-xs border p-3.5 flex flex-col justify-between gap-2 transition-colors ${
                      isHigh
                        ? "border-accent bg-raised"
                        : isMedium
                        ? "border-hairline bg-raised/70"
                        : "border-hairline bg-canvas"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="font-semibold text-ink">
                        {bucket.label}
                      </span>
                      <span
                        className={`tabular-nums px-1.5 py-0.5 rounded-xs font-bold ${
                          isHigh
                            ? "bg-accent text-on-accent"
                            : "text-accent-text"
                        }`}
                      >
                        {bucket.total}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-[11px] font-mono text-muted">
                      <span>Aarush: {bucket.aarushCount}</span>
                      <span aria-hidden="true">·</span>
                      <span>Rik: {bucket.rikverseCount}</span>
                    </div>

                    <div className="text-[10px] font-mono text-muted truncate">
                      {bucket.repos.length > 0
                        ? bucket.repos.slice(0, 2).join(", ")
                        : "No public pushes"}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Partial or Full Error Notice */}
          {(error || partialErrors.length > 0) && (
            <div className="mb-10 rounded-xs border border-ember bg-surface p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <AlertCircle
                  className="w-5 h-5 text-ember shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="text-xs sm:text-sm text-ink space-y-1">
                  <div className="font-semibold font-mono uppercase">
                    GitHub API Notice
                  </div>
                  {error && <p>{error}</p>}
                  {partialErrors.map((pe) => (
                    <p key={pe.username}>
                      @{pe.username}: {pe.message}
                    </p>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={() => refreshGitHubData()}
                className="btn-primary cursor-pointer shrink-0"
              >
                Retry Request
              </button>
            </div>
          )}

          {/* 3. Search, Language Filter & Status Filter Control Deck */}
          <div className="mb-8 space-y-4">
            <div
              role="group"
              aria-label="Filter repositories by project classification"
              className="flex flex-wrap items-center gap-1.5 p-1 rounded-xs bg-surface border border-hairline w-fit"
            >
              {[
                {
                  id: "all",
                  label: SHOW_ONLY_LIVE_PROJECTS
                    ? `All Live Projects (${categoryTabCounts.all})`
                    : `All Repositories (${categoryTabCounts.all})`,
                },
                {
                  id: "featured",
                  label: `Featured (${categoryTabCounts.featured})`,
                },
                ...(!SHOW_ONLY_LIVE_PROJECTS
                  ? [
                      {
                        id: "in-development",
                        label: `In Dev (${categoryTabCounts["in-development"]})`,
                      },
                    ]
                  : []),
                {
                  id: "experimental",
                  label: `Experimental (${categoryTabCounts.experimental})`,
                },
                ...(!SHOW_ONLY_LIVE_PROJECTS || categoryTabCounts.archived > 0
                  ? [
                      {
                        id: "archived",
                        label: `Archived (${categoryTabCounts.archived})`,
                      },
                    ]
                  : []),
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() =>
                    setSelectedCategory(tab.id as ArchiveCategoryTab)
                  }
                  className={`min-h-[38px] px-3 py-1.5 text-xs font-mono uppercase tracking-[0.08em] rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedCategory === tab.id
                      ? "bg-accent text-on-accent font-semibold"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
              <div className="relative flex-1 max-w-xl">
                <Search
                  aria-hidden="true"
                  className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search repositories by name, description, or topic..."
                  aria-label="Search repositories by name, description, or topic"
                  className="min-h-[44px] w-full pl-10 pr-10 py-2.5 text-sm font-mono rounded-xs border border-hairline bg-surface text-ink placeholder:text-muted"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search query"
                    className="w-9 h-9 inline-flex items-center justify-center absolute right-1.5 top-1/2 -translate-y-1/2 text-muted hover:text-ink cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div
                  role="group"
                  aria-label="Filter by source GitHub profile"
                  className="flex flex-wrap items-center gap-1 p-1 rounded-xs bg-surface border border-hairline"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProfile("all")}
                    className={`min-h-[38px] px-3 py-1.5 text-xs font-mono rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedProfile === "all"
                        ? "bg-accent text-on-accent font-semibold"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    All Profiles ({repositories.length})
                  </button>
                  {availableProfiles.map((prof) => {
                    const count = repositories.filter(
                      (r) =>
                        r.sourceProfile.toLowerCase() === prof.toLowerCase() ||
                        r.owner.login.toLowerCase() === prof.toLowerCase()
                    ).length;
                    const isActive =
                      selectedProfile.toLowerCase() === prof.toLowerCase();
                    return (
                      <button
                        key={prof}
                        type="button"
                        onClick={() => setSelectedProfile(prof)}
                        className={`min-h-[38px] px-3 py-1.5 text-xs font-mono rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isActive
                            ? "bg-accent text-on-accent font-semibold"
                            : "text-muted hover:text-ink"
                        }`}
                      >
                        @{prof} ({count})
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <ArrowUpDown
                    className="w-3.5 h-3.5 text-muted shrink-0"
                    aria-hidden="true"
                  />
                  <select
                    aria-label="Sort repositories"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="min-h-[44px] px-3.5 py-2 text-xs font-mono rounded-xs border border-hairline bg-surface text-ink cursor-pointer"
                  >
                    <option value="updated">Sort: Recently Updated</option>
                    <option value="stars">Sort: Most Stars</option>
                    <option value="created">Sort: Newly Created</option>
                    <option value="alphabetical">
                      Sort: Alphabetical (A–Z)
                    </option>
                  </select>
                </div>
              </div>
            </div>

            {availableLanguages.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 pt-2">
                <span className="mono-kicker text-muted mr-2">
                  Language:
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedLanguage("all")}
                  className={`min-h-[38px] px-3 py-1.5 text-xs font-mono uppercase tracking-[0.08em] rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedLanguage === "all"
                      ? "bg-accent text-on-accent font-semibold"
                      : "bg-surface border border-hairline text-muted hover:text-ink"
                  }`}
                >
                  All Languages
                </button>
                {availableLanguages.map((lang) => {
                  const isActive =
                    selectedLanguage.toLowerCase() === lang.toLowerCase();
                  return (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setSelectedLanguage(lang)}
                      className={`min-h-[38px] px-3 py-1.5 text-xs font-mono rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? "bg-accent text-on-accent font-semibold"
                          : "bg-surface border border-hairline text-muted hover:text-ink"
                      }`}
                    >
                      {lang}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Active Filter Summary */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6 text-xs font-mono text-muted">
            <span>
              Showing{" "}
              <strong className="text-ink tabular-nums">
                {visibleRepos.length}
              </strong>{" "}
              of{" "}
              <strong className="text-ink tabular-nums">
                {filteredAndSortedRepos.length}
              </strong>{" "}
              matching repositories
            </span>

            {(searchQuery ||
              selectedCategory !== "all" ||
              selectedLanguage !== "all" ||
              selectedProfile !== "all") && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="min-h-[44px] px-2 text-accent-text hover:underline cursor-pointer"
              >
                Reset All Filters
              </button>
            )}
          </div>

          {/* 4. Wrapping 1/2/3-Column Repository Grid */}
          {loading && repositories.length === 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="card-surface p-7 h-64 animate-pulse flex flex-col justify-between"
                >
                  <div className="h-3.5 w-32 bg-raised rounded-xs" />
                  <div className="space-y-2">
                    <div className="h-6 w-48 bg-raised rounded-xs" />
                    <div className="h-3.5 w-full bg-raised rounded-xs" />
                    <div className="h-3.5 w-3/4 bg-raised rounded-xs" />
                  </div>
                  <div className="h-3.5 w-40 bg-raised rounded-xs" />
                </div>
              ))}
            </div>
          ) : filteredAndSortedRepos.length === 0 ? (
            <div className="card-surface p-12 text-center max-w-xl mx-auto my-6">
              <FolderGit2
                className="w-10 h-10 text-accent-text mx-auto mb-3"
                aria-hidden="true"
              />
              <h2 className="text-2xl font-display text-ink mb-1">
                No Matching Repositories Found
              </h2>
              <p className="text-sm text-muted mb-5">
                No public repositories match your current search query or
                language/profile filters.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="btn-primary cursor-pointer"
              >
                Clear Active Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {visibleRepos.map((repo) => (
                  <GitHubRepoCard
                    key={repo.full_name}
                    repo={repo}
                    isFeatured={isRepoFeatured(repo.full_name)}
                    onToggleFeatured={toggleFeaturedRepo}
                    variant="archive"
                  />
                ))}
              </div>

              {hasMore && (
                <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleCount((prev) => prev + LOAD_MORE_STEP)
                    }
                    className="btn-primary cursor-pointer"
                  >
                    <span>
                      Load Next{" "}
                      {Math.min(
                        LOAD_MORE_STEP,
                        filteredAndSortedRepos.length - visibleCount
                      )}{" "}
                      Repositories
                    </span>
                    <ChevronDown className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setVisibleCount(filteredAndSortedRepos.length)
                    }
                    className="btn-secondary cursor-pointer"
                  >
                    Show All ({filteredAndSortedRepos.length})
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <NextPageStrip
        kicker="04 / NEXT CHAPTER"
        title="LeetCode Analytics & Algorithmic Problem Solving"
        description="Inspect verified solved counts, difficulty breakdown, 23 DSA topic tags, languages, badges, and milestones for @Aarush2025."
        to="/leetcode"
        ctaLabel="Continue to LeetCode"
      />
    </div>
  );
};

export default GitHubPage;
