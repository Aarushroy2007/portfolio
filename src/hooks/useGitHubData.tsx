import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useRef,
  useMemo,
} from "react";
import {
  GitHubProfile,
  GitHubRepository,
  GitHubRepositoryCollection,
  fetchCombinedGitHubCollection,
  buildFallbackGitHubCollection,
} from "../services/github";
import {
  DEFAULT_FEATURED_PROJECT_FULL_NAMES,
  SHOW_ONLY_LIVE_PROJECTS,
} from "../data/featuredProjects";

interface GitHubDataContextType {
  profiles: GitHubProfile[];
  repositories: GitHubRepository[];
  allRepositories: GitHubRepository[];
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  partialErrors: { username: string; message: string }[];
  fetchedAt: string | null;
  rateLimitRemaining: number | null;
  rateLimitReset: string | null;
  refreshGitHubData: () => Promise<void>;
  ensureGitHubDataLoaded: () => Promise<void>;
  featuredFullNames: string[];
  toggleFeaturedRepo: (fullName: string) => void;
  resetFeaturedRepos: () => void;
  isRepoFeatured: (fullName: string) => boolean;
}

const FEATURED_STORAGE_KEY = "aarush_roy_featured_repo_full_names_v6";

const GitHubDataContext = createContext<GitHubDataContextType | undefined>(undefined);

export const GitHubDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [collection, setCollection] = useState<GitHubRepositoryCollection>(() =>
    buildFallbackGitHubCollection()
  );
  const [loading, setLoading] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const hasFetchedRef = useRef<boolean>(false);

  const [featuredFullNames, setFeaturedFullNames] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(FEATURED_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage error
    }
    return DEFAULT_FEATURED_PROJECT_FULL_NAMES;
  });

  const exposedRepositories = useMemo(() => {
    if (!SHOW_ONLY_LIVE_PROJECTS) {
      return collection.repositories;
    }
    return collection.repositories.filter(
      (repo) =>
        repo.deploymentVerification === "verified-live" &&
        repo.verifiedLiveUrl !== null &&
        repo.verifiedLiveUrl.trim().length > 0
    );
  }, [collection.repositories]);

  const loadData = useCallback(async (forceRefresh = false) => {
    if (forceRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);

    try {
      const result = await fetchCombinedGitHubCollection({ forceRefresh });
      setCollection(result);
      hasFetchedRef.current = true;
    } catch {
      // Fall back to curated baseline without throwing or logging console errors
      setCollection((prev) => prev ?? buildFallbackGitHubCollection());
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  /**
   * Called only when /github, /projects, or a visible Home teaser requests live GitHub data.
   */
  const ensureGitHubDataLoaded = useCallback(async () => {
    if (hasFetchedRef.current) return;
    hasFetchedRef.current = true;
    await loadData(false);
  }, [loadData]);

  const refreshGitHubData = useCallback(async () => {
    await loadData(true);
  }, [loadData]);

  const isRepoFeatured = useCallback(
    (fullName: string) => {
      const lower = fullName.toLowerCase();
      return featuredFullNames.some((item) => item.toLowerCase() === lower);
    },
    [featuredFullNames]
  );

  const toggleFeaturedRepo = useCallback((fullName: string) => {
    setFeaturedFullNames((prev) => {
      const lower = fullName.toLowerCase();
      const exists = prev.some((item) => item.toLowerCase() === lower);
      const next = exists
        ? prev.filter((item) => item.toLowerCase() !== lower)
        : [...prev, fullName];
      try {
        localStorage.setItem(FEATURED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  }, []);

  const resetFeaturedRepos = useCallback(() => {
    setFeaturedFullNames(DEFAULT_FEATURED_PROJECT_FULL_NAMES);
    try {
      localStorage.removeItem(FEATURED_STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  return (
    <GitHubDataContext.Provider
      value={{
        profiles: collection.profiles,
        repositories: exposedRepositories,
        allRepositories: collection.repositories,
        loading,
        refreshing,
        error,
        partialErrors: collection.partialErrors,
        fetchedAt: collection.fetchedAt,
        rateLimitRemaining: collection.rateLimitRemaining,
        rateLimitReset: collection.rateLimitReset,
        refreshGitHubData,
        ensureGitHubDataLoaded,
        featuredFullNames,
        toggleFeaturedRepo,
        resetFeaturedRepos,
        isRepoFeatured,
      }}
    >
      {children}
    </GitHubDataContext.Provider>
  );
};

export function useGitHubData() {
  const ctx = useContext(GitHubDataContext);
  if (!ctx) {
    throw new Error("useGitHubData must be used within a GitHubDataProvider");
  }
  return ctx;
}
