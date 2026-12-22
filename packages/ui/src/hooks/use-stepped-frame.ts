import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "./use-prefers-reduced-motion";

/** Cycles an index through `frameCount` frames, one step per interval. Holds frame 0 under reduced motion. */
export function useSteppedFrame(frameCount: number, intervalMilliseconds: number, isRunning = true): number {
  const [frameIndex, setFrameIndex] = useState(0);
  const shouldAnimate = isRunning && frameCount > 1 && !usePrefersReducedMotion();

  useEffect(() => {
    if (!shouldAnimate) return;
    const intervalId = window.setInterval(
      () => setFrameIndex((currentIndex) => (currentIndex + 1) % frameCount),
      intervalMilliseconds,
    );
    return () => window.clearInterval(intervalId);
  }, [frameCount, intervalMilliseconds, shouldAnimate]);

  return shouldAnimate ? frameIndex % frameCount : 0;
}
