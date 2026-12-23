import { useCallback, useEffect, useRef } from "react";

const DEFAULT_SECONDS = 30;

/**
 * Sends requests for one component, one at a time. Each has a time limit, and is dropped when a
 * newer one starts or the person leaves the page. It throws when that happens; after a time limit,
 * what was sent may still have been saved.
 */
export function useRequest() {
  const active = useRef<AbortController | null>(null);
  useEffect(() => () => active.current?.abort(), []);

  /** `read` runs within the time limit too, because a download can stall halfway. */
  return useCallback(
    async <T>(
      url: string,
      init: RequestInit,
      read: (response: Response) => Promise<T>,
      seconds = DEFAULT_SECONDS
    ): Promise<T> => {
      active.current?.abort();
      const controller = new AbortController();
      active.current = controller;
      const timer = setTimeout(() => controller.abort(), seconds * 1000);
      try {
        return await read(await fetch(url, { ...init, signal: controller.signal }));
      } finally {
        clearTimeout(timer);
      }
    },
    []
  );
}

export const jsonPost = (body: unknown): RequestInit => ({
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});
