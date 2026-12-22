import { useEffect, useRef } from "react";

export function useInterval(callback: () => void, intervalMs: number | null): void {
  const latestCallbackRef = useRef(callback);
  latestCallbackRef.current = callback;

  useEffect(() => {
    if (intervalMs === null) return;
    const intervalId = window.setInterval(() => latestCallbackRef.current(), intervalMs);
    return () => window.clearInterval(intervalId);
  }, [intervalMs]);
}
