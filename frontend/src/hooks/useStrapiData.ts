import { useState, useEffect } from "react";
import { fetchAPI } from "../services/api";

interface UseStrapiDataResult<T> {
  data: T;
  loading: boolean;
  error: string | null;
}

/**
 * Generic hook to fetch data from Strapi with static fallback.
 * If Strapi is unreachable, returns the fallback data seamlessly.
 */
export function useStrapiData<T>(
  endpoint: string,
  fallback: T,
  params?: Record<string, string>,
  transform?: (raw: unknown) => T
): UseStrapiDataResult<T> {
  const [data, setData] = useState<T>(fallback);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetchAPI<unknown>(endpoint, params);
        if (cancelled) return;

        const result = transform ? transform(res.data) : (res.data as T);
        setData(result);
        setError(null);
      } catch (err) {
        if (cancelled) return;
        console.warn(`Strapi fetch failed for ${endpoint}, using fallback:`, err);
        setData(fallback);
        setError(err instanceof Error ? err.message : "Failed to fetch");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [endpoint]);

  return { data, loading, error };
}

/**
 * Generic hook for Strapi single types.
 */
export function useStrapiSingle<T>(
  endpoint: string,
  fallback: T,
  params?: Record<string, string>,
  transform?: (raw: unknown) => T
): UseStrapiDataResult<T> {
  return useStrapiData<T>(endpoint, fallback, params, transform);
}
