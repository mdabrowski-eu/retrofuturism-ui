import { useRef, type HTMLAttributes, type RefObject } from "react";
import { createCrtPowerOffTimeline, createCrtPowerOnTimeline, POWERED_OFF_CLIP } from "../animations/crt-transitions";
import { useInertWhile } from "../hooks/use-inert-while";
import { useIsomorphicLayoutEffect } from "../hooks/use-isomorphic-layout-effect";
import { useLatestRef } from "../hooks/use-latest-ref";
import { cn } from "../lib/class-names";
import { gsap } from "../lib/gsap";
import { prefersReducedMotion } from "../lib/reduced-motion";

export interface CRTPowerScreenProps extends HTMLAttributes<HTMLDivElement> {
  powered: boolean;
  onTransitionComplete?: (powered: boolean) => void;
}

function setPowerStateInstantly(element: HTMLElement, powered: boolean) {
  gsap.set(element, powered ? { clearProps: "clipPath,filter" } : { clipPath: POWERED_OFF_CLIP });
}

function runPowerTransition(element: HTMLElement, powered: boolean, onComplete: () => void): gsap.core.Timeline | null {
  if (prefersReducedMotion()) {
    setPowerStateInstantly(element, powered);
    onComplete();
    return null;
  }
  const timeline = powered ? createCrtPowerOnTimeline(element) : createCrtPowerOffTimeline(element);
  return timeline.call(onComplete);
}

function usePowerTransition(elementRef: RefObject<HTMLElement | null>, powered: boolean, onTransitionComplete?: (powered: boolean) => void) {
  const previousPoweredRef = useRef(powered);
  const onTransitionCompleteRef = useLatestRef(onTransitionComplete);

  useIsomorphicLayoutEffect(() => {
    const element = elementRef.current;
    if (!element) return;
    if (previousPoweredRef.current === powered) return setPowerStateInstantly(element, powered);
    previousPoweredRef.current = powered;
    const timeline = runPowerTransition(element, powered, () => onTransitionCompleteRef.current?.(powered));
    return () => void timeline?.progress(1).kill();
  }, [elementRef, onTransitionCompleteRef, powered]);
}

/** A screen that collapses to a dot when switched off and warms back up when switched on. Changes to `powered` animate; the initial value does not. */
export function CRTPowerScreen({ powered, onTransitionComplete, className, children, ...props }: CRTPowerScreenProps) {
  const contentRef = useInertWhile(!powered);
  usePowerTransition(contentRef, powered, onTransitionComplete);

  return (
    <div className={cn("relative bg-black", className)} {...props}>
      <div ref={contentRef} aria-hidden={!powered || undefined} className="h-full">
        {children}
      </div>
    </div>
  );
}
