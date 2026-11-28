import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  Search,
  X,
  ArrowDownRight,
  RotateCcw,
  FolderGit2,
  CheckCircle2,
} from "lucide-react";
import { useGitHubData } from "../hooks/useGitHubData";
import { GitHubRepository, ProjectCategoryType } from "../types/github";
import { CURATED_FEATURED_PROJECTS } from "../data/featuredProjects";
import { SectionHeading } from "../components/SectionHeading";
import { FeaturedGitHubProjectCard } from "../components/FeaturedGitHubProjectCard";
import { FeaturedProjectDetailModal } from "../components/FeaturedProjectDetailModal";
import { animateSectionReveal, refreshScrollTriggers } from "../animations/scrollAnimations";

type CategoryFilter = "ALL" | "LIVE" | "WORKING" | "IN DEVELOPMENT";

const CATEGORY_PRIORITY: Record<ProjectCategoryType, number> = {
  LIVE: 1,
  WORKING: 2,
  "IN DEVELOPMENT": 3,
  ARCHIVED: 4,
};

export const Projects: React.FC = () => {
  const {
    repositories,
    loading,
    featuredFullNames,
    toggleFeaturedRepo,
    resetFeaturedRepos,
    isRepoFeatured,
  } = useGitHubData();

  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedTech, setSelectedTech] = useState<string>("all");
  const [selectedProfile, setSelectedProfile] = useState<string>("all");
  const [inspectedRepo, setInspectedRepo] = useState<GitHubRepository | null>(null);

  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    return animateSectionReveal(sectionRef.current);
  }, []);

  useEffect(() => {
    if (!loading) {
      refreshScrollTriggers();
    }
  }, [loading, categoryFilter, searchQuery, selectedTech, selectedProfile, featuredFullNames.length]);

  // Build Featured Projects collection by matching featuredFullNames against live fetched repositories
  // (with fallback to verified metadata in CURATED_FEATURED_PROJECTS while loading)
  const featuredRepositories = useMemo(() => {
    const orderMap = new Map<string, number>();
    featuredFullNames.forEach((fullName, idx) => {
      orderMap.set(fullName.toLowerCase(), idx);
    });

    const matched: GitHubRepository[] = [];

    for (const fullName of featuredFullNames) {
      const lower = fullName.toLowerCase();
      const liveRepo = repositories.find((r) => r.full_name.toLowerCase() === lower);
      if (liveRepo) {
        matched.push(liveRepo);
        continue;
      }

      // If GitHub API is still loading or rate-limited, construct from verified CURATED_FEATURED_PROJECTS metadata
      const curated = CURATED_FEATURED_PROJECTS.find(
        (c) => c.fullName.toLowerCase() === lower
      );
      if (curated) {
        const [ownerLogin, repoName] = curated.fullName.split("/");
        matched.push({
          id: 0,
          name: repoName,
          full_name: curated.fullName,
          description: curated.curatedSummary,
          html_url: `https://github.com/${curated.fullName}`,
          homepage: curated.verifiedLiveUrl,
          verifiedLiveUrl: curated.verifiedLiveUrl,
          deploymentVerification: curated.verifiedLiveUrl ? "verified-live" : "no-deployment",
          category: curated.category,
          language: curated.technologies[0] || null,
          topics: [],
          technologies: curated.technologies,
          stargazers_count: 0,
          forks_count: 0,
          size: 100,
          has_pages: Boolean(curated.verifiedLiveUrl?.includes("github.io")),
          updated_at: new Date().toISOString(),
          created_at: new Date().toISOString(),
          pushed_at: new Date().toISOString(),
          fork: false,
          archived: false,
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
        });
      }
    }

    // Prioritize LIVE PROJECTS first, then WORKING PROJECTS, then IN DEVELOPMENT, preserving curated order within each tier
    return matched.sort((a, b) => {
      const prioDiff = CATEGORY_PRIORITY[a.category] - CATEGORY_PRIORITY[b.category];
      if (prioDiff !== 0) return prioDiff;
      const idxA = orderMap.get(a.full_name.toLowerCase()) ?? 999;
      const idxB = orderMap.get(b.full_name.toLowerCase()) ?? 999;
      return idxA - idxB;
    });
  }, [repositories, featuredFullNames]);

  // Distinct technologies across featured repositories
  const availableTechnologies = useMemo(() => {
    const techSet = new Set<string>();
    for (const repo of featuredRepositories) {
      for (const tech of repo.technologies) {
        techSet.add(tech);
      }
    }
    return Array.from(techSet).sort((a, b) => a.localeCompare(b));
  }, [featuredRepositories]);

  // Category counts for filter tabs
  const categoryCounts = useMemo(() => {
    return {
      ALL: featuredRepositories.filter((r) => r.category !== "ARCHIVED").length,
      LIVE: featuredRepositories.filter((r) => r.category === "LIVE").length,
      WORKING: featuredRepositories.filter((r) => r.category === "WORKING").length,
      "IN DEVELOPMENT": featuredRepositories.filter((r) => r.category === "IN DEVELOPMENT")
        .length,
    };
  }, [featuredRepositories]);

  // Apply category, profile, technology, and search filters
  const filteredFeaturedRepos = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return featuredRepositories.filter((repo) => {
      // Exclude archived from main showcase unless explicitly pinned
      if (categoryFilter === "ALL" && repo.category === "ARCHIVED") {
        return false;
      }
      if (categoryFilter !== "ALL" && repo.category !== categoryFilter) {
        return false;
      }

      if (
        selectedProfile !== "all" &&
        repo.owner.login.toLowerCase() !== selectedProfile.toLowerCase() &&
        repo.sourceProfile.toLowerCase() !== selectedProfile.toLowerCase()
      ) {
        return false;
      }

      if (selectedTech !== "all") {
        const hasTech = repo.technologies.some(
          (t) => t.toLowerCase() === selectedTech.toLowerCase()
        );
        if (!hasTech) return false;
      }

      if (query) {
        const titleMatch = repo.displayTitle.toLowerCase().includes(query);
        const nameMatch = repo.name.toLowerCase().includes(query);
        const fullMatch = repo.full_name.toLowerCase().includes(query);
        const descMatch = (repo.curatedSummary || repo.description || "")
          .toLowerCase()
          .includes(query);
        const techMatch = repo.technologies.some((t) => t.toLowerCase().includes(query));
        if (!titleMatch && !nameMatch && !fullMatch && !descMatch && !techMatch) {
          return false;
        }
      }

      return true;
    });
  }, [featuredRepositories, categoryFilter, selectedProfile, selectedTech, searchQuery]);

  const clearFilters = () => {
    setCategoryFilter("ALL");
    setSearchQuery("");
    setSelectedTech("all");
    setSelectedProfile("all");
  };

  const scrollToArchive = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById("github-archive");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-24 sm:py-28 border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          index="04"
          kicker="Verified Deployments & Working Applications"
          title="Featured Projects Showcase"
          description="Curated from @Aarushroy2007 and @Rikverse via src/data/featuredProjects.ts. Prioritizes verified LIVE deployments and functional WORKING builds while keeping experimental trials in the repository archive below."
        />

        {/* Verification & Curation Status Strip */}
        <div
          data-gsap-reveal
          className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-200/80 dark:border-slate-800/80 text-xs font-mono text-slate-500 dark:text-slate-400"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{categoryCounts.LIVE} Verified Live Deployments</span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-blue-600 dark:text-blue-400 font-semibold">
              {categoryCounts.WORKING} Functional Working Projects
            </span>
            <span aria-hidden="true">·</span>
            <span>@Aarushroy2007 & @Rikverse</span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={resetFeaturedRepos}
              className="inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
              title="Reset Featured Projects selection to default curated list in src/data/featuredProjects.ts"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Curated Selection</span>
            </button>
            <span aria-hidden="true">·</span>
            <a
              href="#github-archive"
              onClick={scrollToArchive}
              className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 font-semibold hover:underline"
            >
              <span>Explore Full Repository Archive ({repositories.length})</span>
              <ArrowDownRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Multi-Dimensional Filter Deck: Category + Profile + Search + Technology */}
        <div data-gsap-reveal className="space-y-4 mb-10">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            {/* 1. Status Category Filter Tabs */}
            <div
              role="group"
              aria-label="Filter featured projects by completion and deployment status"
              className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-slate-200/80 dark:bg-slate-900/90 border border-slate-300/60 dark:border-slate-800"
            >
              {[
                { id: "ALL", label: `All Featured (${categoryCounts.ALL})` },
                { id: "LIVE", label: `Live Projects (${categoryCounts.LIVE})` },
                { id: "WORKING", label: `Working Projects (${categoryCounts.WORKING})` },
                {
                  id: "IN DEVELOPMENT",
                  label: `In Development (${categoryCounts["IN DEVELOPMENT"]})`,
                },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategoryFilter(tab.id as CategoryFilter)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    categoryFilter === tab.id
                      ? "bg-white dark:bg-blue-600 text-slate-950 dark:text-white shadow-xs"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* 2. Search Input + GitHub Profile Filter */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Search by project name */}
              <div className="relative min-w-[230px]">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search project name..."
                  aria-label="Search featured projects by name"
                  className="w-full pl-9 pr-8 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-[#0B0F1A] text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-2 focus:outline-blue-500"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear project search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Filter by GitHub profile */}
              <div
                role="group"
                aria-label="Filter featured projects by GitHub profile"
                className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/80 dark:bg-slate-900/90 border border-slate-300/60 dark:border-slate-800"
              >
                {[
                  { id: "all", label: "Both Profiles" },
                  { id: "Aarushroy2007", label: "@Aarushroy2007" },
                  { id: "Rikverse", label: "@Rikverse" },
                ].map((prof) => (
                  <button
                    key={prof.id}
                    type="button"
                    onClick={() => setSelectedProfile(prof.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedProfile.toLowerCase() === prof.id.toLowerCase()
                        ? "bg-white dark:bg-blue-600 text-slate-950 dark:text-white shadow-xs"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
                    }`}
                  >
                    {prof.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 3. Filter by Technology Bar */}
          {availableTechnologies.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 mr-1.5">
                Technology:
              </span>
              <button
                type="button"
                onClick={() => setSelectedTech("all")}
                className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedTech === "all"
                    ? "bg-blue-600 text-white"
                    : "bg-white dark:bg-[#0B0F1A] border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
                }`}
              >
                All Technologies
              </button>
              {availableTechnologies.map((tech) => {
                const isActive = selectedTech.toLowerCase() === tech.toLowerCase();
                return (
                  <button
                    key={tech}
                    type="button"
                    onClick={() => setSelectedTech(tech)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? "bg-blue-600 text-white"
                        : "bg-white dark:bg-[#0B0F1A] border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
                    }`}
                  >
                    {tech}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Featured Projects Grid */}
        {filteredFeaturedRepos.length === 0 ? (
          <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white dark:bg-[#0B0F1A] p-12 text-center max-w-xl mx-auto my-6">
            <FolderGit2 className="w-10 h-10 text-blue-500 mx-auto mb-3 opacity-80" />
            <h3 className="text-lg font-bold text-slate-950 dark:text-white mb-1">
              No Matching Featured Projects
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-5">
              No featured projects match your active category, technology, profile, or search filters.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition-colors cursor-pointer"
            >
              Reset Project Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {filteredFeaturedRepos.map((repo, index) => (
              <FeaturedGitHubProjectCard
                key={repo.full_name}
                repo={repo}
                index={index}
                featuredLayout={index === 0 && categoryFilter === "ALL" && !searchQuery && selectedTech === "all" && selectedProfile === "all"}
                isPinned={isRepoFeatured(repo.full_name)}
                onTogglePin={toggleFeaturedRepo}
                onInspect={(r) => setInspectedRepo(r)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Detailed Project Architecture & Verification Modal */}
      <FeaturedProjectDetailModal
        repo={inspectedRepo}
        onClose={() => setInspectedRepo(null)}
        isPinned={inspectedRepo ? isRepoFeatured(inspectedRepo.full_name) : false}
        onTogglePin={toggleFeaturedRepo}
      />
    </section>
  );
};
