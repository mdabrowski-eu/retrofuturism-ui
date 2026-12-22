import { useCallback, useEffect, useRef } from "react";
import { createDegaussTimeline } from "../animations/crt-transitions";
import { prefersReducedMotion } from "../lib/reduced-motion";

const DEFAULT_DEGAUSS_TARGET_SELECTOR = "[data-rf-root]";

/**
 * Returns a `degauss()` trigger that wobbles `targetRef` (or, when the ref is unattached, the nearest
 * `<CRTProvider>` root on the page). Repeated presses while it is running are ignored, as on real hardware.
 */
export function useDegauss<Element extends HTMLElement = HTMLDivElement>() {
  const targetRef = useRef<Element>(null);
  const activeTimelineRef = useRef<gsap.core.Timeline | null>(null);

  const degauss = useCallback(() => {
    const target = targetRef.current ?? document.querySelector<HTMLElement>(DEFAULT_DEGAUSS_TARGET_SELECTOR);
    if (!target || prefersReducedMotion() || activeTimelineRef.current?.isActive()) return;
    activeTimelineRef.current = createDegaussTimeline(target);
  }, []);

  useEffect(() => () => void activeTimelineRef.current?.progress(1).kill(), []);

  return { targetRef, degauss };
}
