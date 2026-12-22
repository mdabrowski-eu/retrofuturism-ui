import { useCallback, useRef, type RefCallback } from "react";
import { prefersReducedMotion } from "../lib/reduced-motion";

/**
 * Plays a GSAP animation whenever the referenced element is attached.
 * Radix portals mount their content lazily (only while open), so effects in the
 * wrapping component never see the node; a callback ref does.
 */
export function useMountAnimationRef<TargetElement extends HTMLElement>(
  createAnimation: (element: TargetElement) => gsap.core.Animation,
): RefCallback<TargetElement> {
  const runningAnimationRef = useRef<gsap.core.Animation | null>(null);

  return useCallback(
    (element: TargetElement | null) => {
      runningAnimationRef.current?.kill();
      runningAnimationRef.current = null;
      if (element && !prefersReducedMotion()) {
        runningAnimationRef.current = createAnimation(element);
      }
    },
    [createAnimation],
  );
}
