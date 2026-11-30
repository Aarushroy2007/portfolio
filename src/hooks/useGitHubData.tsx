import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import {
  GitHubProfile,
  GitHubRepository,
  GitHubRepositoryCollection,
  fetchCombinedGitHubCollection,
} from "../services/github";
import { DEFAULT_FEATURED_PROJECT_FULL_NAMES } from "../data/featuredProjects";

interface GitHubDataContextType {
  profiles: GitHubProfile[];
  repositories: GitHubRepository[];
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  partialErrors: { username: string; message: string }[];
  fetchedAt: string | null;
  rateLimitRemaining: number | null;
  rateLimitReset: string | null;
  refreshGitHubData: () => Promise<void>;
  featuredFullNames: string[];
  toggleFeaturedRepo: (fullName: string) => void;
  resetFeaturedRepos: () => void;
  isRepoFeatured: (fullName: string) => boolean;
}

const FEATURED_STORAGE_KEY = "aarush_roy_featured_repo_full_names_v4";

const GitHubDataContext = createContext<GitHubDataContextType | undefined>(undefined);

export const GitHubDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [collection, setCollection] = useState<GitHubRepositoryCollection | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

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
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Unable to load GitHub repositories from Aarushroy2007 and Rikverse.";
      setError(msg);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadData(false);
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
        profiles: collection?.profiles ?? [],
        repositories: collection?.repositories ?? [],
        loading,
        refreshing,
        error,
        partialErrors: collection?.partialErrors ?? [],
        fetchedAt: collection?.fetchedAt ?? null,
        rateLimitRemaining: collection?.rateLimitRemaining ?? null,
        rateLimitReset: collection?.rateLimitReset ?? null,
        refreshGitHubData,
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
