import { useState, useEffect, useRef, useCallback } from "react";
import {
  LeetCodeProfileData,
  VERIFIED_LEETCODE_SNAPSHOT,
} from "../data/leetcode";
import { fetchLeetCodeStatistics } from "../services/leetcode";

export interface UseLeetCodeDataOptions {
  deferUntilIdle?: boolean;
}

export interface UseLeetCodeDataResult {
  data: LeetCodeProfileData;
  loading: boolean;
  refreshing: boolean;
  notice: string | null;
  refresh: () => Promise<void>;
}

export function useLeetCodeData(
  options: UseLeetCodeDataOptions = {}
): UseLeetCodeDataResult {
  const { deferUntilIdle = false } = options;
  const [data, setData] = useState<LeetCodeProfileData>(
    VERIFIED_LEETCODE_SNAPSHOT
  );
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [notice, setNotice] = useState<string | null>(null);
  const mountedRef = useRef<boolean>(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const load = useCallback(async (forceRefresh = false) => {
    if (!mountedRef.current) return;

    if (forceRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setNotice(null);

    try {
      const result = await fetchLeetCodeStatistics({ forceRefresh });
      if (!mountedRef.current) return;
      setData(result.data);
      setNotice(result.warning);
    } catch {
      if (!mountedRef.current) return;
      setNotice(null);
    } finally {
      if (mountedRef.current) {
        setLoading(false);
        setRefreshing(false);
      }
    }
  }, []);

  useEffect(() => {
    if (!deferUntilIdle) {
      void load(false);
      return;
    }

    type IdleWindow = Window & {
      requestIdleCallback?: (
        callback: () => void,
        opts?: { timeout: number }
      ) => number;
      cancelIdleCallback?: (handle: number) => void;
    };

    const win =
      typeof window !== "undefined" ? (window as IdleWindow) : undefined;

    if (win && typeof win.requestIdleCallback === "function") {
      const idleId = win.requestIdleCallback(
        () => {
          void load(false);
        },
        { timeout: 2500 }
      );
      return () => {
        if (typeof win.cancelIdleCallback === "function") {
          win.cancelIdleCallback(idleId);
        }
      };
    }

    const timerId = globalThis.setTimeout(() => {
      void load(false);
    }, 200);

    return () => {
      globalThis.clearTimeout(timerId);
    };
  }, [deferUntilIdle, load]);

  const refresh = useCallback(async () => {
    await load(true);
  }, [load]);

  return {
    data,
    loading,
    refreshing,
    notice,
    refresh,
  };
}
