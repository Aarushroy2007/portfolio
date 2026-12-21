import React, { useMemo } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpDown,
  Code2,
  RotateCcw,
  Search,
  User,
  X,
} from "lucide-react";
import {
  ToolbarDropdown,
  ToolbarDropdownOption,
} from "./ToolbarDropdown";

export type ToolbarSortOption =
  | "updated"
  | "stars"
  | "created"
  | "alphabetical";

export type ToolbarCategoryTab = {
  id: string;
  label: string;
  count: number;
};

interface ProjectFilterToolbarProps {
  categoryTabs: ToolbarCategoryTab[];
  selectedCategory: string;
  onSelectCategory: (id: string) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  sortBy: ToolbarSortOption;
  onSortChange: (value: ToolbarSortOption) => void;
  profileOptions: ToolbarDropdownOption[];
  selectedProfile: string;
  onProfileChange: (value: string) => void;
  languageOptions: ToolbarDropdownOption[];
  selectedLanguage: string;
  onLanguageChange: (value: string) => void;
  visibleCount: number;
  totalMatchingCount: number;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
}

const SORT_OPTIONS: ToolbarDropdownOption[] = [
  { value: "updated", label: "Recently Updated" },
  { value: "stars", label: "Most Stars" },
  { value: "created", label: "Newly Created" },
  { value: "alphabetical", label: "Alphabetical (A–Z)" },
];

export const ProjectFilterToolbar: React.FC<ProjectFilterToolbarProps> = ({
  categoryTabs,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  profileOptions,
  selectedProfile,
  onProfileChange,
  languageOptions,
  selectedLanguage,
  onLanguageChange,
  visibleCount,
  totalMatchingCount,
  hasActiveFilters,
  onResetFilters,
}) => {
  const reducedMotion = useReducedMotion();

  const countLabel = useMemo(() => {
    const noun = totalMatchingCount === 1 ? "project" : "projects";
    if (visibleCount < totalMatchingCount) {
      return (
        <>
          Showing <strong className="text-ink tabular-nums">{visibleCount}</strong>{" "}
          of <strong className="text-ink tabular-nums">{totalMatchingCount}</strong>{" "}
          {noun}
        </>
      );
    }
    return (
      <>
        <strong className="text-ink tabular-nums">{totalMatchingCount}</strong>{" "}
        {noun}
      </>
    );
  }, [visibleCount, totalMatchingCount]);

  return (
    <div
      role="region"
      aria-label="Project filtering, search, and sorting controls"
      className="relative z-30 mb-8 rounded-xs border border-hairline bg-surface/90 backdrop-blur-sm divide-y divide-hairline"
    >
      {/* Row 1 — Primary Project Categories */}
      <div className="px-3 py-3 sm:px-4 flex items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap sm:inline-flex sm:flex-nowrap items-center gap-1 p-1 rounded-xs border border-hairline bg-canvas/80 w-full sm:w-auto max-w-full"
        >
          {categoryTabs.map((tab) => {
            const isActive = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(tab.id)}
                className={`relative h-9 min-h-[36px] px-2.5 sm:px-3.5 rounded-xs font-mono text-[11px] sm:text-xs whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isActive
                    ? "text-on-accent font-semibold"
                    : "text-muted hover:text-ink"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-active-tab"
                    aria-hidden="true"
                    transition={{
                      duration: reducedMotion ? 0 : 0.2,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute inset-0 rounded-xs bg-accent"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
                <span
                  className={`relative z-10 tabular-nums text-[10px] sm:text-[11px] ${
                    isActive ? "text-on-accent/80" : "text-muted/80"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Row 2 — Search and Sorting */}
      <div className="px-3 py-3 sm:px-4 grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_220px] gap-3 items-center">
        <div className="relative w-full min-w-0">
          <Search
            aria-hidden="true"
            className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search projects..."
            aria-label="Search projects"
            className="h-11 min-h-[44px] w-full pl-10 pr-10 py-2 text-xs sm:text-sm font-mono rounded-xs border border-hairline bg-canvas/70 text-ink placeholder:text-muted transition-colors duration-150 focus:border-accent/60 focus:bg-canvas focus:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              className="w-8 h-8 rounded-xs inline-flex items-center justify-center absolute right-1.5 top-1/2 -translate-y-1/2 text-muted hover:text-ink hover:bg-raised/60 transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <ToolbarDropdown
          id="projects-sort-dropdown"
          ariaLabel="Sort projects"
          value={sortBy}
          onChange={(val) => onSortChange(val as ToolbarSortOption)}
          options={SORT_OPTIONS}
          icon={<ArrowUpDown className="w-3.5 h-3.5" />}
          isActive={sortBy !== "updated"}
          align="right"
        />
      </div>

      {/* Row 3 — Secondary Filters, Result Count & Reset */}
      <div className="px-3 py-3 sm:px-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="grid grid-cols-1 sm:flex sm:items-center gap-3 min-w-0">
          <ToolbarDropdown
            id="projects-profile-dropdown"
            ariaLabel="Filter by GitHub profile"
            value={selectedProfile}
            onChange={onProfileChange}
            options={profileOptions}
            icon={<User className="w-3.5 h-3.5" />}
            isActive={selectedProfile !== "all"}
            align="left"
            className="sm:w-[210px]"
          />

          <ToolbarDropdown
            id="projects-language-dropdown"
            ariaLabel="Filter by programming language"
            value={selectedLanguage}
            onChange={onLanguageChange}
            options={languageOptions}
            icon={<Code2 className="w-3.5 h-3.5" />}
            isActive={selectedLanguage !== "all"}
            align="left"
            className="sm:w-[196px]"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between lg:justify-end gap-x-3 gap-y-1.5 text-[11px] sm:text-xs font-mono text-muted min-w-0">
          <span aria-live="polite" className="whitespace-nowrap">
            {countLabel}
          </span>

          <button
            type="button"
            onClick={onResetFilters}
            disabled={!hasActiveFilters}
            className={`min-h-[36px] px-2.5 rounded-xs inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 ${
              hasActiveFilters
                ? "text-accent-text hover:bg-accent/10 cursor-pointer"
                : "text-muted/45 cursor-not-allowed"
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Reset filters</span>
          </button>
        </div>
      </div>
    </div>
  );
};
