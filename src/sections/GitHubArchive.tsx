import React, { useState, useMemo, useEffect, useRef } from "react";
import {
  Search,
  RefreshCw,
  AlertCircle,
  FolderGit2,
  ArrowUpDown,
  ChevronDown,
  X,
} from "lucide-react";
import { useGitHubData } from "../hooks/useGitHubData";
import { SectionHeading } from "../components/SectionHeading";
import { GitHubProfileCard } from "../components/GitHubProfileCard";
import { GitHubRepoCard } from "../components/GitHubRepoCard";
import { animateSectionReveal, refreshScrollTriggers } from "../animations/scrollAnimations";

type SortOption = "updated" | "stars" | "created" | "alphabetical";
type ArchiveCategoryTab = "all" | "featured" | "in-development" | "experimental" | "archived";

const INITIAL_VISIBLE_COUNT = 12;
const LOAD_MORE_STEP = 12;

export const GitHubArchive: React.FC = () => {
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
    isRepoFeatured,
    toggleFeaturedRepo,
  } = useGitHubData();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ArchiveCategoryTab>("all");
  const [selectedLanguage, setSelectedLanguage] = useState<string>("all");
  const [selectedProfile, setSelectedProfile] = useState<string>("all");
  const [sortBy, setSortBy] = useState<SortOption>("updated");
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_VISIBLE_COUNT);

  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    return animateSectionReveal(sectionRef.current);
  }, []);

  useEffect(() => {
    if (!loading) {
      refreshScrollTriggers();
    }
  }, [loading, repositories.length, visibleCount]);

  useEffect(() => {
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  }, [searchQuery, selectedCategory, selectedLanguage, selectedProfile, sortBy]);

  const categoryTabCounts = useMemo(() => {
    return {
      all: repositories.length,
      featured: repositories.filter((r) => isRepoFeatured(r.full_name)).length,
      "in-development": repositories.filter((r) => r.category === "IN DEVELOPMENT").length,
      experimental: repositories.filter((r) => r.category === "EXPERIMENTAL").length,
      archived: repositories.filter((r) => r.category === "ARCHIVED" || r.archived).length,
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
      if (selectedCategory === "in-development" && repo.category !== "IN DEVELOPMENT") {
        return false;
      }
      if (selectedCategory === "experimental" && repo.category !== "EXPERIMENTAL") {
        return false;
      }
      if (selectedCategory === "archived" && repo.category !== "ARCHIVED" && !repo.archived) {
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
        if (!repo.language || repo.language.toLowerCase() !== selectedLanguage.toLowerCase()) {
          return false;
        }
      }

      if (query) {
        const nameMatch = repo.name.toLowerCase().includes(query);
        const fullNameMatch = repo.full_name.toLowerCase().includes(query);
        const titleMatch = (repo.displayTitle || "").toLowerCase().includes(query);
        const descMatch = (repo.curatedSummary || repo.description || "")
          .toLowerCase()
          .includes(query);
        const topicMatch = repo.topics.some((t) => t.toLowerCase().includes(query));
        if (!nameMatch && !fullNameMatch && !titleMatch && !descMatch && !topicMatch) {
          return false;
        }
      }

      return true;
    });

    return filtered.sort((a, b) => {
      if (sortBy === "updated") {
        return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
      }
      if (sortBy === "created") {
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      }
      if (sortBy === "stars") {
        if (b.stargazers_count !== a.stargazers_count) {
          return b.stargazers_count - a.stargazers_count;
        }
        return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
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
    <section
      id="github-archive"
      ref={sectionRef}
      aria-labelledby="github-archive-heading"
      className="section-padding border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="container-1200">
        <SectionHeading
          index="05"
          kicker="GitHub Archive"
          title="Explore My GitHub & Repository Archive"
          description="Automatically retrieved and combined from public GitHub REST APIs across @Aarushroy2007 and @Rikverse. Deduplicated by full_name with original owner attribution preserved."
          align="offset"
          headingId="github-archive-heading"
        />

        {/* Session Status & Refresh Bar */}
        <div
          data-gsap-reveal
          className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-slate-200/80 dark:border-slate-800/80 text-xs font-mono text-[#525767] dark:text-[#949bb0]"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span>Connected Profiles: @Aarushroy2007 · @Rikverse</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums text-slate-900 dark:text-slate-200 font-semibold">
              {repositories.length} Total Public Repositories
            </span>
            {rateLimitRemaining !== null && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">API Quota: {rateLimitRemaining} rem</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-4">
            {fetchedAt && (
              <span className="hidden sm:inline tabular-nums">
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
              className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#12141c] text-[#111318] dark:text-[#f3f4f8] hover:border-blue-500 disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RefreshCw
                aria-hidden="true"
                className={`w-3.5 h-3.5 text-blue-500 ${
                  loading || refreshing ? "animate-spin" : ""
                }`}
              />
              <span>{refreshing ? "Refreshing API..." : "Refresh GitHub Data"}</span>
            </button>
          </div>
        </div>

        {/* 1. Dual GitHub Profile Overview Cards */}
        <div className="mb-14">
          <div className="flex items-center justify-between mb-5">
            <h3 className="mono-kicker text-[#111318] dark:text-slate-300">
              01 / Connected GitHub Accounts
            </h3>
            {selectedProfile !== "all" && (
              <button
                type="button"
                onClick={() => setSelectedProfile("all")}
                className="min-h-[44px] px-2 text-xs font-mono text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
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
                  className="rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#12141c] p-7 h-56 animate-pulse flex flex-col justify-between"
                >
                  <div className="h-4 w-36 bg-slate-200 dark:bg-slate-800 rounded" />
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-lg bg-slate-200 dark:bg-slate-800" />
                    <div className="space-y-2 flex-1">
                      <div className="h-5 w-40 bg-slate-200 dark:bg-slate-800 rounded" />
                      <div className="h-3 w-28 bg-slate-200 dark:bg-slate-800 rounded" />
                    </div>
                  </div>
                  <div className="h-4 w-56 bg-slate-200 dark:bg-slate-800 rounded" />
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
                    selectedProfile.toLowerCase() === profile.login.toLowerCase()
                  }
                  onFilterByProfile={handleProfileCardFilter}
                />
              ))}
            </div>
          )}
        </div>

        {/* Partial or Full Error Notice */}
        {(error || partialErrors.length > 0) && (
          <div className="mb-10 rounded-xl border border-amber-500/40 bg-amber-500/5 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-xs sm:text-sm text-[#111318] dark:text-slate-300 space-y-1">
                <div className="font-semibold text-slate-950 dark:text-white">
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
              className="min-h-[44px] px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition-colors cursor-pointer shrink-0"
            >
              Retry Request
            </button>
          </div>
        )}

        {/* 2. Search, Filter & Sort Control Deck */}
        <div className="mb-8 space-y-4">
          {/* Repository Category Classification Tabs */}
          <div
            role="group"
            aria-label="Filter repositories by project classification"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-slate-200/80 dark:bg-[#12141c] border border-slate-300/70 dark:border-slate-800 w-fit"
          >
            {[
              { id: "all", label: `All Repositories (${categoryTabCounts.all})` },
              { id: "featured", label: `Featured Projects (${categoryTabCounts.featured})` },
              {
                id: "in-development",
                label: `In Development (${categoryTabCounts["in-development"]})`,
              },
              {
                id: "experimental",
                label: `Experimental (${categoryTabCounts.experimental})`,
              },
              { id: "archived", label: `Archived (${categoryTabCounts.archived})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedCategory(tab.id as ArchiveCategoryTab)}
                className={`min-h-[44px] px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === tab.id
                    ? "bg-white dark:bg-blue-600 text-slate-950 dark:text-white shadow-xs"
                    : "text-[#525767] dark:text-[#949bb0] hover:text-slate-950 dark:hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
            {/* Search by Repository Name, Description, or Topic */}
            <div className="relative flex-1 max-w-xl">
              <Search
                aria-hidden="true"
                className="w-4 h-4 text-[#525767] dark:text-[#949bb0] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search repositories by name, description, or topic..."
                aria-label="Search repositories by name, description, or topic"
                className="min-h-[44px] w-full pl-10 pr-10 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-[#12141c] text-slate-900 dark:text-white placeholder:text-[#525767] dark:placeholder:text-[#949bb0]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search query"
                  className="w-9 h-9 inline-flex items-center justify-center absolute right-1.5 top-1/2 -translate-y-1/2 text-[#525767] dark:text-[#949bb0] hover:text-slate-900 dark:hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Source Profile Segmented Filter + Sort Dropdown */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Source Profile Filter */}
              <div
                role="group"
                aria-label="Filter by source GitHub profile"
                className="flex flex-wrap items-center gap-1 p-1.5 rounded-xl bg-slate-200/80 dark:bg-[#12141c] border border-slate-300/70 dark:border-slate-800"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProfile("all")}
                  className={`min-h-[44px] px-3 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedProfile === "all"
                      ? "bg-white dark:bg-blue-600 text-slate-950 dark:text-white shadow-xs"
                      : "text-[#525767] dark:text-[#949bb0] hover:text-slate-950 dark:hover:text-white"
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
                  const isActive = selectedProfile.toLowerCase() === prof.toLowerCase();
                  return (
                    <button
                      key={prof}
                      type="button"
                      onClick={() => setSelectedProfile(prof)}
                      className={`min-h-[44px] px-3 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? "bg-white dark:bg-blue-600 text-slate-950 dark:text-white shadow-xs"
                          : "text-[#525767] dark:text-[#949bb0] hover:text-slate-950 dark:hover:text-white"
                      }`}
                    >
                      @{prof} ({count})
                    </button>
                  );
                })}
              </div>

              {/* Sort Dropdown */}
              <div className="flex items-center gap-2">
                <ArrowUpDown className="w-3.5 h-3.5 text-[#525767] dark:text-[#949bb0] shrink-0" aria-hidden="true" />
                <select
                  aria-label="Sort repositories"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="min-h-[44px] px-3.5 py-2 text-xs font-medium rounded-xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-[#12141c] text-[#111318] dark:text-slate-200 cursor-pointer"
                >
                  <option value="updated">Sort: Recently Updated</option>
                  <option value="stars">Sort: Most Stars</option>
                  <option value="created">Sort: Newly Created</option>
                  <option value="alphabetical">Sort: Alphabetical (A–Z)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Programming Language Filter Bar */}
          {availableLanguages.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 pt-2">
              <span className="mono-kicker text-[#525767] dark:text-[#949bb0] mr-2">
                Language:
              </span>
              <button
                type="button"
                onClick={() => setSelectedLanguage("all")}
                className={`min-h-[44px] px-3 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedLanguage === "all"
                    ? "bg-blue-600 text-white"
                    : "bg-white dark:bg-[#12141c] border border-slate-200 dark:border-slate-800 text-[#525767] dark:text-[#949bb0] hover:text-slate-950 dark:hover:text-white"
                }`}
              >
                All Languages
              </button>
              {availableLanguages.map((lang) => {
                const isActive = selectedLanguage.toLowerCase() === lang.toLowerCase();
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setSelectedLanguage(lang)}
                    className={`min-h-[44px] px-3 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? "bg-blue-600 text-white"
                        : "bg-white dark:bg-[#12141c] border border-slate-200 dark:border-slate-800 text-[#525767] dark:text-[#949bb0] hover:text-slate-950 dark:hover:text-white"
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
        <div className="flex flex-wrap items-center justify-between gap-2 mb-6 text-xs font-mono text-[#525767] dark:text-[#949bb0]">
          <span>
            Showing{" "}
            <strong className="text-slate-900 dark:text-white tabular-nums">
              {visibleRepos.length}
            </strong>{" "}
            of{" "}
            <strong className="text-slate-900 dark:text-white tabular-nums">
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
              className="min-h-[44px] px-2 text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
            >
              Reset All Filters
            </button>
          )}
        </div>

        {/* 3. Repository Grid / Loading / Empty States */}
        {loading && repositories.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#12141c] p-7 h-64 animate-pulse flex flex-col justify-between"
              >
                <div className="h-3.5 w-32 bg-slate-200 dark:bg-slate-800 rounded" />
                <div className="space-y-2">
                  <div className="h-6 w-48 bg-slate-200 dark:bg-slate-800 rounded" />
                  <div className="h-3.5 w-full bg-slate-200 dark:bg-slate-800 rounded" />
                  <div className="h-3.5 w-3/4 bg-slate-200 dark:bg-slate-800 rounded" />
                </div>
                <div className="h-3.5 w-40 bg-slate-200 dark:bg-slate-800 rounded" />
              </div>
            ))}
          </div>
        ) : filteredAndSortedRepos.length === 0 ? (
          <div className="rounded-xl surface-gradient-border bg-white dark:bg-[#12141c] p-12 text-center max-w-xl mx-auto my-6">
            <FolderGit2 className="w-10 h-10 text-blue-500 mx-auto mb-3 opacity-80" aria-hidden="true" />
            <h3 className="text-lg font-bold font-display text-slate-950 dark:text-white mb-1">
              No Matching Repositories Found
            </h3>
            <p className="text-sm text-[#525767] dark:text-[#949bb0] mb-5">
              {repositories.length === 0
                ? "No public repositories were returned from GitHub. Check your network connection or API rate limit."
                : "No public repositories match your current search query or language/profile filters."}
            </p>
            {(searchQuery ||
              selectedCategory !== "all" ||
              selectedLanguage !== "all" ||
              selectedProfile !== "all") && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="min-h-[44px] px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition-colors cursor-pointer"
              >
                Clear Active Filters
              </button>
            )}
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

            {/* Progressive Pagination Controls */}
            {hasMore && (
              <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + LOAD_MORE_STEP)}
                  className="min-h-[44px] inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition-colors cursor-pointer"
                >
                  <span>
                    Load Next{" "}
                    {Math.min(LOAD_MORE_STEP, filteredAndSortedRepos.length - visibleCount)}{" "}
                    Repositories
                  </span>
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => setVisibleCount(filteredAndSortedRepos.length)}
                  className="min-h-[44px] px-5 py-3 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#12141c] text-[#111318] dark:text-slate-300 hover:border-blue-500 transition-colors cursor-pointer"
                >
                  Show All ({filteredAndSortedRepos.length})
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};
