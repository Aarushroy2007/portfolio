import React, { useState, useEffect, useRef, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  X,
  ArrowUpRight,
  RotateCcw,
  FolderGit2,
  CheckCircle2,
  Globe,
  Github,
} from "lucide-react";
import { useGitHubData } from "../hooks/useGitHubData";
import {
  GitHubRepository,
  ProjectCategoryType,
  ProjectDomainCategory,
} from "../types/github";
import {
  ALL_CURATED_FEATURED_PROJECTS,
  getProjectSlug,
  inferProjectDomainCategory,
} from "../data/featuredProjects";
import {
  FeaturedGitHubProjectCard,
  renderProjectStatusBadge,
} from "../components/FeaturedGitHubProjectCard";
import { ProjectArchitecturalPreview } from "../components/ProjectArchitecturalPreview";
import { useCursorTarget } from "../components/CursorFloatingTarget";
import { PageHeaderBand } from "../components/PageHeaderBand";
import { NextPageStrip } from "../components/NextPageStrip";
import {
  gsap,
  ScrollTrigger,
  registerGsapPlugins,
  prefersReducedMotion,
} from "../animations/gsapConfig";

type DomainFilter = "ALL" | ProjectDomainCategory;
type StatusFilter =
  | "ALL"
  | "LIVE"
  | "WORKING"
  | "IN DEVELOPMENT"
  | "EXPERIMENTAL"
  | "UNVERIFIED";

const DOMAIN_CATEGORIES: ProjectDomainCategory[] = [
  "Web Development",
  "AI & Automation",
  "Data & Research",
  "Experiments",
];

const STATUS_PRIORITY: Record<ProjectCategoryType, number> = {
  LIVE: 1,
  WORKING: 2,
  "IN DEVELOPMENT": 3,
  EXPERIMENTAL: 4,
  ARCHIVED: 5,
};

function buildCuratedFallbackRepo(
  curated: (typeof ALL_CURATED_FEATURED_PROJECTS)[number]
): GitHubRepository {
  const [ownerLogin, repoName] = curated.fullName.split("/");
  return {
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
    domainCategory: curated.domainCategory,
    language: curated.technologies[0] || null,
    topics: [],
    technologies: curated.technologies,
    stargazers_count: 0,
    forks_count: 0,
    size: 100,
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
}

export const ProjectsPage: React.FC = () => {
  const {
    allRepositories,
    loading,
    featuredFullNames,
    toggleFeaturedRepo,
    resetFeaturedRepos,
    isRepoFeatured,
    ensureGitHubDataLoaded,
  } = useGitHubData();

  const [domainFilter, setDomainFilter] = useState<DomainFilter>("ALL");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedTech, setSelectedTech] = useState<string>("all");
  const [selectedProfile, setSelectedProfile] = useState<string>("all");
  const [spotlightFullName, setSpotlightFullName] =
    useState<string>("Rikverse/SIH");

  const pageRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const spotlightCursorProps = useCursorTarget("VIEW PROJECT");

  useEffect(() => {
    ensureGitHubDataLoaded();
  }, [ensureGitHubDataLoaded]);

  // Merge curated project records with live GitHub repository metadata
  const featuredRepositories = useMemo(() => {
    const targetFullNames = Array.from(
      new Set([
        ...featuredFullNames,
        ...ALL_CURATED_FEATURED_PROJECTS.map((p) => p.fullName),
      ])
    );

    const orderMap = new Map<string, number>();
    ALL_CURATED_FEATURED_PROJECTS.forEach((p, idx) => {
      orderMap.set(p.fullName.toLowerCase(), idx);
    });
    targetFullNames.forEach((fullName, idx) => {
      const lower = fullName.toLowerCase();
      if (!orderMap.has(lower)) {
        orderMap.set(lower, 100 + idx);
      }
    });

    const matched: GitHubRepository[] = [];
    const seen = new Set<string>();

    for (const fullName of targetFullNames) {
      const lower = fullName.toLowerCase();
      if (seen.has(lower)) continue;

      const curated = ALL_CURATED_FEATURED_PROJECTS.find(
        (c) => c.fullName.toLowerCase() === lower
      );
      const liveRepo = allRepositories.find(
        (r) => r.full_name.toLowerCase() === lower
      );

      if (liveRepo && curated) {
        matched.push({
          ...liveRepo,
          displayTitle: curated.displayTitle,
          curatedSummary: curated.curatedSummary,
          architectureHighlights: curated.architectureHighlights,
          domainCategory: curated.domainCategory,
          previewImage: curated.previewImage || liveRepo.previewImage,
          fallbackPreviewImage: curated.fallbackPreviewImage,
          documentedContribution: curated.documentedContribution,
          caseStudy: curated.caseStudy,
        });
        seen.add(lower);
      } else if (liveRepo) {
        matched.push({
          ...liveRepo,
          domainCategory: inferProjectDomainCategory(liveRepo),
        });
        seen.add(lower);
      } else if (curated) {
        matched.push(buildCuratedFallbackRepo(curated));
        seen.add(lower);
      }
    }

    return matched
      .filter((r) => r.category !== "ARCHIVED")
      .sort((a, b) => {
        const prioDiff =
          STATUS_PRIORITY[a.category] - STATUS_PRIORITY[b.category];
        if (prioDiff !== 0) return prioDiff;
        const idxA = orderMap.get(a.full_name.toLowerCase()) ?? 999;
        const idxB = orderMap.get(b.full_name.toLowerCase()) ?? 999;
        return idxA - idxB;
      });
  }, [allRepositories, featuredFullNames]);

  // Verified live projects eligible for Flagship Spotlight
  const verifiedLiveProjects = useMemo(
    () =>
      featuredRepositories.filter(
        (r) => r.category === "LIVE" && Boolean(r.verifiedLiveUrl)
      ),
    [featuredRepositories]
  );

  const spotlightProject = useMemo(() => {
    return (
      verifiedLiveProjects.find(
        (r) => r.full_name.toLowerCase() === spotlightFullName.toLowerCase()
      ) ||
      verifiedLiveProjects[0] ||
      featuredRepositories[0] ||
      null
    );
  }, [verifiedLiveProjects, spotlightFullName, featuredRepositories]);

  const domainCounts = useMemo(() => {
    const counts: Record<DomainFilter, number> = {
      ALL: featuredRepositories.length,
      "Web Development": 0,
      "AI & Automation": 0,
      "Data & Research": 0,
      Experiments: 0,
    };
    for (const repo of featuredRepositories) {
      const cat = inferProjectDomainCategory(repo);
      counts[cat] = (counts[cat] || 0) + 1;
    }
    return counts;
  }, [featuredRepositories]);

  const statusCounts = useMemo(() => {
    const counts: Record<StatusFilter, number> = {
      ALL: featuredRepositories.length,
      LIVE: 0,
      WORKING: 0,
      "IN DEVELOPMENT": 0,
      EXPERIMENTAL: 0,
      UNVERIFIED: 0,
    };
    for (const repo of featuredRepositories) {
      if (repo.deploymentVerification === "unverified") {
        counts.UNVERIFIED += 1;
      } else if (repo.category === "LIVE") {
        counts.LIVE += 1;
      } else if (repo.category === "WORKING") {
        counts.WORKING += 1;
      } else if (repo.category === "IN DEVELOPMENT") {
        counts["IN DEVELOPMENT"] += 1;
      } else if (repo.category === "EXPERIMENTAL") {
        counts.EXPERIMENTAL += 1;
      }
    }
    return counts;
  }, [featuredRepositories]);

  // Only expose statuses supported by actual project data (count > 0)
  const supportedStatusTabs = useMemo(() => {
    const candidates: { id: StatusFilter; label: string; count: number }[] = [
      { id: "ALL", label: "All Statuses", count: statusCounts.ALL },
      { id: "LIVE", label: "Live", count: statusCounts.LIVE },
      { id: "WORKING", label: "Working", count: statusCounts.WORKING },
      {
        id: "IN DEVELOPMENT",
        label: "In Development",
        count: statusCounts["IN DEVELOPMENT"],
      },
      {
        id: "EXPERIMENTAL",
        label: "Experimental",
        count: statusCounts.EXPERIMENTAL,
      },
      {
        id: "UNVERIFIED",
        label: "Unverified",
        count: statusCounts.UNVERIFIED,
      },
    ];
    return candidates.filter((t) => t.id === "ALL" || t.count > 0);
  }, [statusCounts]);

  const supportedDomainTabs = useMemo(() => {
    const candidates: { id: DomainFilter; label: string; count: number }[] = [
      { id: "ALL", label: "All Categories", count: domainCounts.ALL },
      ...DOMAIN_CATEGORIES.map((cat) => ({
        id: cat as DomainFilter,
        label: cat,
        count: domainCounts[cat] || 0,
      })),
    ];
    return candidates.filter((t) => t.id === "ALL" || t.count > 0);
  }, [domainCounts]);

  const availableTechnologies = useMemo(() => {
    const techSet = new Set<string>();
    for (const repo of featuredRepositories) {
      for (const tech of repo.technologies) {
        techSet.add(tech);
      }
    }
    return Array.from(techSet).sort((a, b) => a.localeCompare(b));
  }, [featuredRepositories]);

  const filteredFeaturedRepos = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return featuredRepositories.filter((repo) => {
      if (domainFilter !== "ALL") {
        const repoDomain = inferProjectDomainCategory(repo);
        if (repoDomain !== domainFilter) return false;
      }

      if (statusFilter !== "ALL") {
        if (statusFilter === "UNVERIFIED") {
          if (repo.deploymentVerification !== "unverified") return false;
        } else if (repo.category !== statusFilter) {
          return false;
        }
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
    domainFilter,
    statusFilter,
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
      const items =
        container.querySelectorAll<HTMLElement>("[data-gsap-reveal]");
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
    domainFilter,
    statusFilter,
    searchQuery,
    selectedTech,
    selectedProfile,
    filteredFeaturedRepos.length,
  ]);

  const hasActiveFilters =
    domainFilter !== "ALL" ||
    statusFilter !== "ALL" ||
    searchQuery.trim() !== "" ||
    selectedTech !== "all" ||
    selectedProfile !== "all";

  const clearFilters = () => {
    setDomainFilter("ALL");
    setStatusFilter("ALL");
    setSearchQuery("");
    setSelectedTech("all");
    setSelectedProfile("all");
  };

  return (
    <div ref={pageRef} className="pt-28">
      {/* 1. Editorial Page Header */}
      <PageHeaderBand
        index="PROJECTS"
        headingId="projects-page-heading"
        titlePrefix="Selected Engineering Works &"
        titleItalic="Case"
        titleSuffix="Studies"
        description={
          <>
            Full-stack web applications, atmospheric and research dashboards,
            and human-in-the-loop AI workflow systems built across{" "}
            <strong>@Aarushroy2007</strong> and <strong>@Rikverse</strong>. Each
            project pairs verified deployment status and source code with a
            structured architectural case study.
          </>
        }
        metaRight={`${featuredRepositories.length} PROJECTS · ${statusCounts.LIVE} VERIFIED LIVE`}
      />

      <section
        id="projects"
        aria-labelledby="projects-page-heading"
        className="pb-20 border-b border-hairline overflow-x-clip"
      >
        <div className="container-1200">
          {/* Editorial Summary Ledger Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pb-8 mb-10 border-b border-hairline">
            <div className="card-surface p-4 sm:p-5">
              <div className="mono-kicker text-[11px] text-accent-text font-semibold">
                01 / Collection
              </div>
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-ink tabular-nums mt-1">
                {String(featuredRepositories.length).padStart(2, "0")}
              </div>
              <div className="text-xs text-muted mt-1">
                {statusCounts.LIVE} Live · {statusCounts.WORKING} Working
              </div>
            </div>

            <div className="card-surface p-4 sm:p-5">
              <div className="mono-kicker text-[11px] text-accent-text font-semibold">
                02 / Live Deployments
              </div>
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-ink tabular-nums mt-1">
                {String(statusCounts.LIVE).padStart(2, "0")}
              </div>
              <div className="text-xs text-muted mt-1">
                Verified HTTP 200 on Vercel & GitHub Pages
              </div>
            </div>

            <div className="card-surface p-4 sm:p-5">
              <div className="mono-kicker text-[11px] text-accent-text font-semibold">
                03 / Engineering Domains
              </div>
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-ink tabular-nums mt-1">
                {String(supportedDomainTabs.length - 1).padStart(2, "0")}
              </div>
              <div className="text-xs text-muted mt-1">
                Web · AI · Data & Research · Experiments
              </div>
            </div>

            <div className="card-surface p-4 sm:p-5">
              <div className="mono-kicker text-[11px] text-accent-text font-semibold">
                04 / Source Accounts
              </div>
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-ink tabular-nums mt-1">
                02
              </div>
              <div className="text-xs text-muted mt-1">
                @Aarushroy2007 & @Rikverse
              </div>
            </div>
          </div>

          {/* 2. Flagship Verified Project Presentation */}
          {spotlightProject && (
            <div className="mb-14 pb-12 border-b border-hairline">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
                <div>
                  <div className="mono-kicker text-xs text-accent-text font-semibold mb-1.5">
                    FLAGSHIP VERIFIED DEPLOYMENT
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-display text-ink">
                    Featured Production Case Study
                  </h2>
                </div>

                {/* Switchable Verified Live Spotlight Selector */}
                {verifiedLiveProjects.length > 1 && (
                  <div
                    role="group"
                    aria-label="Select verified live project for flagship preview"
                    className="flex flex-wrap items-center gap-1 p-1 rounded-xs bg-surface border border-hairline"
                  >
                    {verifiedLiveProjects.map((liveProj, idx) => {
                      const isSelected =
                        liveProj.full_name.toLowerCase() ===
                        spotlightProject.full_name.toLowerCase();
                      const shortName = liveProj.displayTitle
                        .split("—")[0]
                        .trim();
                      return (
                        <button
                          key={liveProj.full_name}
                          type="button"
                          onClick={() =>
                            setSpotlightFullName(liveProj.full_name)
                          }
                          className={`min-h-[36px] px-2.5 py-1 text-xs font-mono rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            isSelected
                              ? "bg-accent text-on-accent font-semibold"
                              : "text-muted hover:text-ink"
                          }`}
                        >
                          0{idx + 1}. {shortName}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <article
                {...spotlightCursorProps}
                onClick={(e) => {
                  const target = e.target as HTMLElement | null;
                  if (
                    target &&
                    target.closest('[data-cursor="none"], a, button')
                  ) {
                    return;
                  }
                  navigate(`/projects/${getProjectSlug(spotlightProject)}`);
                }}
                className="group card-interactive overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                {/* Left 7 Cols: Prominent Live Screenshot / Architectural Preview */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() =>
                    navigate(`/projects/${getProjectSlug(spotlightProject)}`)
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      navigate(`/projects/${getProjectSlug(spotlightProject)}`);
                    }
                  }}
                  aria-label={`Open ${spotlightProject.displayTitle} case study`}
                  className="photo-frame-animated relative lg:col-span-7 aspect-16/10 lg:aspect-auto lg:h-full min-h-[280px] sm:min-h-[360px] lg:min-h-[460px] bg-raised border-b lg:border-b-0 lg:border-r border-hairline overflow-hidden"
                >
                  <ProjectArchitecturalPreview
                    repo={spotlightProject}
                    displayIndex="FLAGSHIP"
                    loading="eager"
                  />
                </div>

                {/* Right 5 Cols: Flagship Case Study Overview */}
                <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-muted pb-3 border-b border-hairline">
                      {renderProjectStatusBadge(
                        spotlightProject.category,
                        spotlightProject.deploymentVerification
                      )}
                      <span aria-hidden="true">·</span>
                      <span className="text-ink">
                        {inferProjectDomainCategory(spotlightProject)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>@{spotlightProject.owner.login}</span>
                    </div>

                    <h3 className="text-3xl sm:text-4xl font-display text-ink group-hover:text-accent-text transition-colors leading-[1.02] text-balance">
                      <Link
                        to={`/projects/${getProjectSlug(spotlightProject)}`}
                      >
                        {spotlightProject.displayTitle}
                      </Link>
                    </h3>

                    <p className="text-sm sm:text-base text-muted leading-relaxed">
                      {spotlightProject.curatedSummary ||
                        spotlightProject.description}
                    </p>

                    {spotlightProject.caseStudy?.problem && (
                      <div className="pt-3 border-t border-hairline space-y-1">
                        <div className="mono-kicker text-[11px] text-accent-text font-semibold">
                          Problem & Engineering Focus
                        </div>
                        <p className="text-xs sm:text-sm text-ink/90 leading-relaxed">
                          {spotlightProject.caseStudy.problem}
                        </p>
                      </div>
                    )}

                    {(spotlightProject.documentedContribution ||
                      spotlightProject.caseStudy?.myContribution) && (
                      <div className="pt-3 border-t border-hairline space-y-1">
                        <div className="mono-kicker text-[11px] text-accent-text font-semibold">
                          My Contribution
                        </div>
                        <p className="text-xs sm:text-sm text-muted leading-relaxed">
                          {spotlightProject.documentedContribution ||
                            spotlightProject.caseStudy?.myContribution}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-hairline space-y-4">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-muted">
                      {spotlightProject.technologies.map((tech, idx) => (
                        <React.Fragment key={tech}>
                          <span className="text-ink">{tech}</span>
                          {idx < spotlightProject.technologies.length - 1 && (
                            <span aria-hidden="true">·</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <Link
                        to={`/projects/${getProjectSlug(spotlightProject)}`}
                        data-cursor="none"
                        onClick={(e) => e.stopPropagation()}
                        className="btn-primary whitespace-nowrap shrink-0"
                      >
                        <span>Read Case Study</span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5"
                          aria-hidden="true"
                        />
                      </Link>

                      {spotlightProject.verifiedLiveUrl && (
                        <a
                          href={spotlightProject.verifiedLiveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="none"
                          onClick={(e) => e.stopPropagation()}
                          className="btn-secondary whitespace-nowrap shrink-0"
                        >
                          <Globe
                            className="w-3.5 h-3.5 text-accent-text"
                            aria-hidden="true"
                          />
                          <span>Open Live Site</span>
                          <ArrowUpRight
                            className="w-3.5 h-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      )}

                      <a
                        href={spotlightProject.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="none"
                        onClick={(e) => e.stopPropagation()}
                        className="btn-secondary whitespace-nowrap shrink-0"
                      >
                        <Github className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          )}

          {/* 3. Separated Filter Deck: Categories vs. Statuses */}
          <div className="space-y-4 mb-10 pb-8 border-b border-hairline">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="mono-kicker text-xs text-accent-text font-semibold">
                  PROJECT DIRECTORY & FILTERS
                </div>
                <h2 className="text-2xl sm:text-3xl font-display text-ink mt-0.5">
                  Browse by Category, Status & Technology
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="min-h-[38px] inline-flex items-center gap-1.5 text-accent-text font-semibold hover:underline cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Clear Active Filters</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={resetFeaturedRepos}
                  className="min-h-[38px] inline-flex items-center gap-1.5 text-muted hover:text-ink transition-colors cursor-pointer"
                  title="Restore default curated project list"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset Curated Selection</span>
                </button>

                <Link
                  to="/github"
                  className="min-h-[38px] inline-flex items-center gap-1 text-accent-text font-semibold hover:underline"
                >
                  <span>Full GitHub Archive</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 shrink-0"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            {/* Row 1: Domain Categories (Separated from Status) */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 pt-2">
              <span className="mono-kicker text-xs text-muted w-24 shrink-0">
                Category:
              </span>
              <div
                role="group"
                aria-label="Filter projects by engineering category"
                className="flex flex-wrap items-center gap-1.5 p-1 rounded-xs bg-surface border border-hairline"
              >
                {supportedDomainTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setDomainFilter(tab.id)}
                    className={`min-h-[38px] px-3 py-1.5 text-xs font-mono rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      domainFilter === tab.id
                        ? "bg-accent text-on-accent font-semibold"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    {tab.label} ({tab.count})
                  </button>
                ))}
              </div>
            </div>

            {/* Row 2: Project Status (Only statuses supported by actual project data) + Search & Profile */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                <span className="mono-kicker text-xs text-muted w-24 shrink-0">
                  Status:
                </span>
                <div
                  role="group"
                  aria-label="Filter projects by deployment and completion status"
                  className="flex flex-wrap items-center gap-1.5 p-1 rounded-xs bg-surface border border-hairline"
                >
                  {supportedStatusTabs.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setStatusFilter(tab.id)}
                      className={`min-h-[38px] px-3 py-1.5 text-xs font-mono rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        statusFilter === tab.id
                          ? "bg-accent text-on-accent font-semibold"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      {tab.label} ({tab.count})
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 min-w-0">
                <div className="relative w-full sm:w-auto sm:min-w-[230px]">
                  <Search
                    aria-hidden="true"
                    className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search project or stack..."
                    aria-label="Search projects by name or technology"
                    className="min-h-[42px] w-full pl-10 pr-9 py-2 text-xs font-mono rounded-xs border border-hairline bg-surface text-ink placeholder:text-muted"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear project search"
                      className="w-8 h-8 inline-flex items-center justify-center absolute right-1 top-1/2 -translate-y-1/2 text-muted hover:text-ink cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <div
                  role="group"
                  aria-label="Filter projects by GitHub account"
                  className="flex flex-wrap items-center gap-1 p-1 rounded-xs bg-surface border border-hairline"
                >
                  {[
                    { id: "all", label: "Both Accounts" },
                    { id: "Aarushroy2007", label: "@Aarushroy2007" },
                    { id: "Rikverse", label: "@Rikverse" },
                  ].map((prof) => (
                    <button
                      key={prof.id}
                      type="button"
                      onClick={() => setSelectedProfile(prof.id)}
                      className={`min-h-[36px] px-2.5 py-1 text-xs font-mono rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

            {/* Row 3: Technology Filter */}
            {availableTechnologies.length > 0 && (
              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 pt-1">
                <span className="mono-kicker text-xs text-muted w-24 shrink-0">
                  Stack:
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedTech("all")}
                    className={`min-h-[34px] px-2.5 py-1 text-xs font-mono rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedTech === "all"
                        ? "bg-accent text-on-accent font-semibold"
                        : "bg-surface border border-hairline text-muted hover:text-ink"
                    }`}
                  >
                    All Stack
                  </button>
                  {availableTechnologies.map((tech) => {
                    const isActive =
                      selectedTech.toLowerCase() === tech.toLowerCase();
                    return (
                      <button
                        key={tech}
                        type="button"
                        onClick={() => setSelectedTech(tech)}
                        className={`min-h-[34px] px-2.5 py-1 text-xs font-mono rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
              </div>
            )}

            {/* Active Result Counter */}
            <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-muted">
              <span>
                Showing{" "}
                <strong className="text-ink tabular-nums">
                  {filteredFeaturedRepos.length}
                </strong>{" "}
                of{" "}
                <strong className="text-ink tabular-nums">
                  {featuredRepositories.length}
                </strong>{" "}
                projects
                {domainFilter !== "ALL" ? ` in ${domainFilter}` : ""}
                {statusFilter !== "ALL" ? ` · Status: ${statusFilter}` : ""}
              </span>
              <span className="inline-flex items-center gap-1.5 text-accent-text">
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  Click any project row to open its full architectural case
                  study
                </span>
              </span>
            </div>
          </div>

          {/* 4. Alternating Full-Width Editorial Project Collection */}
          {filteredFeaturedRepos.length === 0 ? (
            <div className="card-surface p-12 text-center max-w-xl mx-auto my-6">
              <FolderGit2
                className="w-10 h-10 text-accent-text mx-auto mb-3"
                aria-hidden="true"
              />
              <h3 className="text-2xl font-display text-ink mb-1">
                No Matching Projects
              </h3>
              <p className="text-sm text-muted mb-5">
                No projects match your current category, status, technology,
                account, or search filters.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="btn-primary cursor-pointer"
              >
                Reset All Filters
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
