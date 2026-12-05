import React, { useState, useEffect, useRef, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  X,
  ArrowUpRight,
  RotateCcw,
  FolderGit2,
  CheckCircle2,
} from "lucide-react";
import { useGitHubData } from "../hooks/useGitHubData";
import { GitHubRepository, ProjectCategoryType } from "../types/github";
import {
  CURATED_FEATURED_PROJECTS,
  SHOW_ONLY_LIVE_PROJECTS,
} from "../data/featuredProjects";
import { FeaturedGitHubProjectCard } from "../components/FeaturedGitHubProjectCard";
import { PageHeaderBand } from "../components/PageHeaderBand";
import { NextPageStrip } from "../components/NextPageStrip";
import {
  gsap,
  ScrollTrigger,
  registerGsapPlugins,
  prefersReducedMotion,
} from "../animations/gsapConfig";

type CategoryFilter = "ALL" | "LIVE" | "WORKING" | "IN DEVELOPMENT" | "EXPERIMENTAL";

const CATEGORY_PRIORITY: Record<ProjectCategoryType, number> = {
  LIVE: 1,
  WORKING: 2,
  "IN DEVELOPMENT": 3,
  EXPERIMENTAL: 4,
  ARCHIVED: 5,
};

export const ProjectsPage: React.FC = () => {
  const {
    repositories,
    loading,
    featuredFullNames,
    toggleFeaturedRepo,
    resetFeaturedRepos,
    isRepoFeatured,
    ensureGitHubDataLoaded,
  } = useGitHubData();

  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedTech, setSelectedTech] = useState<string>("all");
  const [selectedProfile, setSelectedProfile] = useState<string>("all");

  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureGitHubDataLoaded();
  }, [ensureGitHubDataLoaded]);

  const featuredRepositories = useMemo(() => {
    const orderMap = new Map<string, number>();
    featuredFullNames.forEach((fullName, idx) => {
      orderMap.set(fullName.toLowerCase(), idx);
    });

    const matched: GitHubRepository[] = [];

    for (const fullName of featuredFullNames) {
      const lower = fullName.toLowerCase();
      const liveRepo = repositories.find(
        (r) => r.full_name.toLowerCase() === lower
      );
      if (liveRepo) {
        matched.push(liveRepo);
        continue;
      }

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
          deploymentVerification: curated.verifiedLiveUrl
            ? "verified-live"
            : "no-deployment",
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
        });
      }
    }

    return matched.sort((a, b) => {
      const prioDiff =
        CATEGORY_PRIORITY[a.category] - CATEGORY_PRIORITY[b.category];
      if (prioDiff !== 0) return prioDiff;
      const idxA = orderMap.get(a.full_name.toLowerCase()) ?? 999;
      const idxB = orderMap.get(b.full_name.toLowerCase()) ?? 999;
      return idxA - idxB;
    });
  }, [repositories, featuredFullNames]);

  const availableTechnologies = useMemo(() => {
    const techSet = new Set<string>();
    for (const repo of featuredRepositories) {
      for (const tech of repo.technologies) {
        techSet.add(tech);
      }
    }
    return Array.from(techSet).sort((a, b) => a.localeCompare(b));
  }, [featuredRepositories]);

  const categoryCounts = useMemo(() => {
    return {
      ALL: featuredRepositories.filter((r) => r.category !== "ARCHIVED").length,
      LIVE: featuredRepositories.filter((r) => r.category === "LIVE").length,
      WORKING: featuredRepositories.filter((r) => r.category === "WORKING")
        .length,
      "IN DEVELOPMENT": featuredRepositories.filter(
        (r) => r.category === "IN DEVELOPMENT"
      ).length,
    };
  }, [featuredRepositories]);

  const filteredFeaturedRepos = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return featuredRepositories.filter((repo) => {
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
        const techMatch = repo.technologies.some((t) =>
          t.toLowerCase().includes(query)
        );
        if (
          !titleMatch &&
          !nameMatch &&
          !fullMatch &&
          !descMatch &&
          !techMatch
        ) {
          return false;
        }
      }

      return true;
    });
  }, [
    featuredRepositories,
    categoryFilter,
    selectedProfile,
    selectedTech,
    searchQuery,
  ]);

  useEffect(() => {
    const container = pageRef.current;
    if (!container) return;
    registerGsapPlugins();
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const items = container.querySelectorAll<HTMLElement>("[data-gsap-reveal]");
      items.forEach((item, index) => {
        const slideDir = item.getAttribute("data-project-slide");
        const fromX =
          slideDir === "right" ? 28 : slideDir === "left" ? -28 : 0;
        gsap.fromTo(
          item,
          { x: fromX, y: 24, scale: 0.985, opacity: 0 },
          {
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.68,
            delay: Math.min(index * 0.06, 0.24),
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, container);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [
    loading,
    categoryFilter,
    searchQuery,
    selectedTech,
    selectedProfile,
    filteredFeaturedRepos.length,
  ]);

  const clearFilters = () => {
    setCategoryFilter("ALL");
    setSearchQuery("");
    setSelectedTech("all");
    setSelectedProfile("all");
  };

  return (
    <div ref={pageRef} className="pt-28">
      <PageHeaderBand
        index="PROJECTS"
        headingId="projects-page-heading"
        titlePrefix="Featured Projects &"
        titleItalic="Case"
        titleSuffix="Studies"
        description={
          <>
            Curated from @Aarushroy2007 and @Rikverse via{" "}
            <code>src/data/featuredProjects.ts</code>. Select any editorial row
            to open its dedicated architecture & verification page.
          </>
        }
        metaRight={`${categoryCounts.LIVE} VERIFIED LIVE · ${categoryCounts.ALL} FEATURED`}
      />

      <section
        id="projects"
        aria-labelledby="projects-page-heading"
        className="pb-20 border-b border-hairline overflow-x-clip"
      >
        <div className="container-1200">
          {/* Verification & Curation Status Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-hairline text-xs font-mono text-muted">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-accent-text font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{categoryCounts.LIVE} Verified Live Deployments</span>
              </span>
              {!SHOW_ONLY_LIVE_PROJECTS && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-ink font-semibold">
                    {categoryCounts.WORKING} Functional Working Projects
                  </span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>@Aarushroy2007 & @Rikverse</span>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={resetFeaturedRepos}
                className="min-h-[44px] inline-flex items-center gap-1.5 text-muted hover:text-ink transition-colors cursor-pointer"
                title="Reset Featured Projects selection to default curated list"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset Curated Selection</span>
              </button>
              <span aria-hidden="true" className="hidden sm:inline">
                ·
              </span>
              <Link
                to="/github"
                className="min-h-[44px] inline-flex items-center gap-1 text-accent-text font-semibold hover:underline"
              >
                <span>
                  {SHOW_ONLY_LIVE_PROJECTS
                    ? `Explore All Live Projects (${repositories.length})`
                    : `Explore Full Repository Archive (${repositories.length})`}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Multi-Dimensional Filter Deck */}
          <div className="space-y-4 mb-10">
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
              <div
                role="group"
                aria-label="Filter featured projects by completion and deployment status"
                className="flex flex-wrap items-center gap-1.5 p-1 rounded-xs bg-surface border border-hairline"
              >
                {[
                  { id: "ALL", label: `All Featured (${categoryCounts.ALL})` },
                  { id: "LIVE", label: `Live (${categoryCounts.LIVE})` },
                  ...(!SHOW_ONLY_LIVE_PROJECTS
                    ? [
                        {
                          id: "WORKING",
                          label: `Working (${categoryCounts.WORKING})`,
                        },
                        {
                          id: "IN DEVELOPMENT",
                          label: `In Dev (${categoryCounts["IN DEVELOPMENT"]})`,
                        },
                      ]
                    : []),
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCategoryFilter(tab.id as CategoryFilter)}
                    className={`min-h-[38px] px-3 py-1.5 text-xs font-mono uppercase tracking-[0.08em] rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      categoryFilter === tab.id
                        ? "bg-accent text-on-accent font-semibold"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 min-w-0">
                <div className="relative w-full sm:w-auto sm:min-w-[220px]">
                  <Search
                    aria-hidden="true"
                    className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search project name..."
                    aria-label="Search featured projects by name"
                    className="min-h-[44px] w-full pl-10 pr-10 py-2 text-xs font-mono rounded-xs border border-hairline bg-surface text-ink placeholder:text-muted"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear project search"
                      className="w-9 h-9 inline-flex items-center justify-center absolute right-1 top-1/2 -translate-y-1/2 text-muted hover:text-ink cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <div
                  role="group"
                  aria-label="Filter featured projects by GitHub profile"
                  className="flex flex-wrap items-center gap-1 p-1 rounded-xs bg-surface border border-hairline"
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
                      className={`min-h-[38px] px-3 py-1.5 text-xs font-mono rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        selectedProfile.toLowerCase() === prof.id.toLowerCase()
                          ? "bg-accent text-on-accent font-semibold"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      {prof.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {availableTechnologies.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="mono-kicker text-muted mr-2">
                  Technology:
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedTech("all")}
                  className={`min-h-[38px] px-3 py-1.5 text-xs font-mono uppercase tracking-[0.08em] rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedTech === "all"
                      ? "bg-accent text-on-accent font-semibold"
                      : "bg-surface border border-hairline text-muted hover:text-ink"
                  }`}
                >
                  All Technologies
                </button>
                {availableTechnologies.map((tech) => {
                  const isActive =
                    selectedTech.toLowerCase() === tech.toLowerCase();
                  return (
                    <button
                      key={tech}
                      type="button"
                      onClick={() => setSelectedTech(tech)}
                      className={`min-h-[38px] px-3 py-1.5 text-xs font-mono rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? "bg-accent text-on-accent font-semibold"
                          : "bg-surface border border-hairline text-muted hover:text-ink"
                      }`}
                    >
                      {tech}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Alternating Full-Width Editorial Rows with Large Media */}
          {filteredFeaturedRepos.length === 0 ? (
            <div className="card-surface p-12 text-center max-w-xl mx-auto my-6">
              <FolderGit2
                className="w-10 h-10 text-accent-text mx-auto mb-3"
                aria-hidden="true"
              />
              <h2 className="text-2xl font-display text-ink mb-1">
                No Matching Featured Projects
              </h2>
              <p className="text-sm text-muted mb-5">
                No featured projects match your active category, technology,
                profile, or search filters.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="btn-primary cursor-pointer"
              >
                Reset Project Filters
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-10 lg:gap-12 w-full min-w-0">
              {filteredFeaturedRepos.map((repo, index) => (
                <FeaturedGitHubProjectCard
                  key={repo.full_name}
                  repo={repo}
                  index={index}
                  isPinned={isRepoFeatured(repo.full_name)}
                  onTogglePin={toggleFeaturedRepo}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <NextPageStrip
        kicker="NEXT CHAPTER"
        title="GitHub Profiles, Contribution Calendar & Repository Archive"
        description="Explore both public GitHub accounts (@Aarushroy2007 and @Rikverse), activity calendar, and searchable repository grid."
        to="/github"
        ctaLabel="Continue to GitHub"
      />
    </div>
  );
};

export default ProjectsPage;
