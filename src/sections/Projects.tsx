import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  Search,
  X,
  ArrowDownRight,
  RotateCcw,
  FolderGit2,
  CheckCircle2,
  Columns3,
  LayoutGrid,
} from "lucide-react";
import { useGitHubData } from "../hooks/useGitHubData";
import { GitHubRepository, ProjectCategoryType } from "../types/github";
import { CURATED_FEATURED_PROJECTS } from "../data/featuredProjects";
import { SectionHeading } from "../components/SectionHeading";
import { FeaturedGitHubProjectCard } from "../components/FeaturedGitHubProjectCard";
import { FeaturedProjectDetailModal } from "../components/FeaturedProjectDetailModal";
import { animateSectionReveal, refreshScrollTriggers } from "../animations/scrollAnimations";
import { gsap, ScrollTrigger, registerGsapPlugins, prefersReducedMotion } from "../animations/gsapConfig";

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
  const [layoutMode, setLayoutMode] = useState<"horizontal" | "grid">("horizontal");
  const [inspectedRepo, setInspectedRepo] = useState<GitHubRepository | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return animateSectionReveal(sectionRef.current);
  }, []);

  // Build Featured Projects collection by matching featuredFullNames against live fetched repositories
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

  // Signature Moment #2: Desktop-Only Pinned Horizontal Scroll Project Gallery
  const useHorizontalGallery =
    layoutMode === "horizontal" && filteredFeaturedRepos.length >= 3;

  useEffect(() => {
    registerGsapPlugins();
    if (!useHorizontalGallery || prefersReducedMotion()) return;

    const pinWrapper = pinWrapperRef.current;
    const track = trackRef.current;
    if (!pinWrapper || !track) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const getScrollAmount = () => {
        const trackWidth = track.scrollWidth;
        const containerWidth = pinWrapper.clientWidth;
        return Math.max(0, trackWidth - containerWidth);
      };

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: pinWrapper,
          pin: true,
          scrub: 0.5,
          start: "top 110px",
          end: () => `+=${Math.max(getScrollAmount(), 400)}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              gsap.set(progressBarRef.current, { scaleX: self.progress });
            }
          },
        },
      });

      return () => {
        tween.kill();
      };
    });

    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }

    return () => {
      mm.revert();
    };
  }, [useHorizontalGallery, filteredFeaturedRepos.length, categoryFilter, selectedProfile, selectedTech, searchQuery]);

  useEffect(() => {
    if (!loading) {
      refreshScrollTriggers();
    }
  }, [loading, categoryFilter, searchQuery, selectedTech, selectedProfile, featuredFullNames.length, layoutMode]);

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
      aria-labelledby="projects-heading"
      className="section-padding border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="container-1200">
        <SectionHeading
          index="04"
          kicker="Projects"
          title="Featured Projects Showcase"
          description="Curated from @Aarushroy2007 and @Rikverse via src/data/featuredProjects.ts. Prioritizes verified LIVE deployments and functional WORKING builds while keeping experimental trials in the repository archive below."
          align="split"
          headingId="projects-heading"
        />

        {/* Verification & Curation Status Strip */}
        <div
          data-gsap-reveal
          className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-200/80 dark:border-slate-800/80 text-xs font-mono text-[#525767] dark:text-[#949bb0]"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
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
            {/* Desktop Layout Mode Switcher (Pinned Horizontal Reel vs Grid) */}
            <div
              role="group"
              aria-label="Toggle desktop project gallery layout"
              className="hidden lg:inline-flex items-center gap-1 p-1 rounded-lg bg-slate-200/80 dark:bg-[#12141c] border border-slate-300/70 dark:border-slate-800"
            >
              <button
                type="button"
                onClick={() => setLayoutMode("horizontal")}
                className={`min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-md inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  layoutMode === "horizontal"
                    ? "bg-white dark:bg-blue-600 text-slate-950 dark:text-white shadow-xs"
                    : "text-[#525767] dark:text-[#949bb0] hover:text-slate-950 dark:hover:text-white"
                }`}
              >
                <Columns3 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Pinned Reel</span>
              </button>
              <button
                type="button"
                onClick={() => setLayoutMode("grid")}
                className={`min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-md inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  layoutMode === "grid"
                    ? "bg-white dark:bg-blue-600 text-slate-950 dark:text-white shadow-xs"
                    : "text-[#525767] dark:text-[#949bb0] hover:text-slate-950 dark:hover:text-white"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Bento Grid</span>
              </button>
            </div>

            <button
              type="button"
              onClick={resetFeaturedRepos}
              className="min-h-[44px] inline-flex items-center gap-1.5 text-[#525767] dark:text-[#949bb0] hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
              title="Reset Featured Projects selection to default curated list in src/data/featuredProjects.ts"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Curated Selection</span>
            </button>
            <span aria-hidden="true">·</span>
            <a
              href="#github-archive"
              onClick={scrollToArchive}
              className="min-h-[44px] inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 font-semibold hover:underline"
            >
              <span>Explore Full Repository Archive ({repositories.length})</span>
              <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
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
              className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-slate-200/80 dark:bg-[#12141c] border border-slate-300/70 dark:border-slate-800"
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
                  className={`min-h-[44px] px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    categoryFilter === tab.id
                      ? "bg-white dark:bg-blue-600 text-slate-950 dark:text-white shadow-xs"
                      : "text-[#525767] dark:text-[#949bb0] hover:text-slate-950 dark:hover:text-white"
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
                <Search
                  aria-hidden="true"
                  className="w-4 h-4 text-[#525767] dark:text-[#949bb0] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search project name..."
                  aria-label="Search featured projects by name"
                  className="min-h-[44px] w-full pl-10 pr-10 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-[#12141c] text-slate-900 dark:text-white placeholder:text-[#525767] dark:placeholder:text-[#949bb0]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear project search"
                    className="w-9 h-9 inline-flex items-center justify-center absolute right-1 top-1/2 -translate-y-1/2 text-[#525767] dark:text-[#949bb0] hover:text-slate-900 dark:hover:text-white cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              {/* Filter by GitHub profile */}
              <div
                role="group"
                aria-label="Filter featured projects by GitHub profile"
                className="flex items-center gap-1 p-1.5 rounded-xl bg-slate-200/80 dark:bg-[#12141c] border border-slate-300/70 dark:border-slate-800"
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
                    className={`min-h-[44px] px-3 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedProfile.toLowerCase() === prof.id.toLowerCase()
                        ? "bg-white dark:bg-blue-600 text-slate-950 dark:text-white shadow-xs"
                        : "text-[#525767] dark:text-[#949bb0] hover:text-slate-950 dark:hover:text-white"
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
              <span className="mono-kicker text-[#525767] dark:text-[#949bb0] mr-2">
                Technology:
              </span>
              <button
                type="button"
                onClick={() => setSelectedTech("all")}
                className={`min-h-[44px] px-3 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedTech === "all"
                    ? "bg-blue-600 text-white"
                    : "bg-white dark:bg-[#12141c] border border-slate-200 dark:border-slate-800 text-[#525767] dark:text-[#949bb0] hover:text-slate-950 dark:hover:text-white"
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
                    className={`min-h-[44px] px-3 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? "bg-blue-600 text-white"
                        : "bg-white dark:bg-[#12141c] border border-slate-200 dark:border-slate-800 text-[#525767] dark:text-[#949bb0] hover:text-slate-950 dark:hover:text-white"
                    }`}
                  >
                    {tech}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Featured Projects Showcase: Desktop Pinned Horizontal Reel OR Responsive Grid */}
        {filteredFeaturedRepos.length === 0 ? (
          <div className="rounded-xl surface-gradient-border bg-white dark:bg-[#12141c] p-12 text-center max-w-xl mx-auto my-6">
            <FolderGit2 className="w-10 h-10 text-blue-500 mx-auto mb-3 opacity-80" aria-hidden="true" />
            <h3 className="text-lg font-bold font-display text-slate-950 dark:text-white mb-1">
              No Matching Featured Projects
            </h3>
            <p className="text-sm text-[#525767] dark:text-[#949bb0] mb-5">
              No featured projects match your active category, technology, profile, or search filters.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="min-h-[44px] px-4 py-2.5 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition-colors cursor-pointer"
            >
              Reset Project Filters
            </button>
          </div>
        ) : useHorizontalGallery ? (
          <div ref={pinWrapperRef} className="relative overflow-hidden py-2">
            {/* Desktop Horizontal Scroll Progress Indicator */}
            <div className="hidden lg:flex items-center justify-between gap-4 mb-5 text-xs font-mono text-[#525767] dark:text-[#949bb0]">
              <span>SCROLL TO TRAVERSE PINNED PROJECT GALLERY ({filteredFeaturedRepos.length} BUILDS)</span>
              <div className="w-48 h-1 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  ref={progressBarRef}
                  className="w-full h-full bg-linear-to-r from-blue-500 to-violet-500 origin-left scale-x-0"
                />
              </div>
            </div>

            {/* Track: Horizontal flex on Desktop (>=1024px), Vertical stack on Mobile/Tablet (<1024px) */}
            <div
              ref={trackRef}
              className="flex flex-col lg:flex-row items-stretch gap-8 will-change-transform"
            >
              {filteredFeaturedRepos.map((repo, index) => (
                <FeaturedGitHubProjectCard
                  key={repo.full_name}
                  repo={repo}
                  index={index}
                  horizontalCard={true}
                  isPinned={isRepoFeatured(repo.full_name)}
                  onTogglePin={toggleFeaturedRepo}
                  onInspect={(r) => setInspectedRepo(r)}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {filteredFeaturedRepos.map((repo, index) => (
              <FeaturedGitHubProjectCard
                key={repo.full_name}
                repo={repo}
                index={index}
                featuredLayout={
                  index === 0 &&
                  categoryFilter === "ALL" &&
                  !searchQuery &&
                  selectedTech === "all" &&
                  selectedProfile === "all"
                }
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
