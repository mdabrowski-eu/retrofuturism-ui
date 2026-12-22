import { useCallback, useEffect, useRef, type RefObject } from "react";
import { gsap } from "../lib/gsap";
import { useLatestRef } from "./use-latest-ref";

interface HoldToConfirmOptions {
  holdDurationMilliseconds: number;
  /** Progress is drawn in this many discrete steps, like segments lighting up. */
  steps: number;
  onConfirm: () => void;
}

const RELEASE_REWIND_SECONDS = 0.25;
const CONFIRMED_HOLD_SECONDS = 0.6;

function paintProgress(fill: HTMLElement | null, progress: number, steps: number) {
  if (!fill) return;
  const steppedProgress = Math.floor(progress * steps) / steps;
  fill.style.clipPath = `inset(0 ${100 - steppedProgress * 100}% 0 0)`;
}

/** Drives a fill element while a press is held; fires `onConfirm` once the hold completes. */
export function useHoldToConfirm(fillRef: RefObject<HTMLElement | null>, options: HoldToConfirmOptions) {
  const optionsRef = useLatestRef(options);
  const progressRef = useRef({ value: 0 });
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const isConfirmedRef = useRef(false);

  const animateTo = useCallback(
    (target: number, durationSeconds: number, onComplete?: () => void) => {
      tweenRef.current?.kill();
      tweenRef.current = gsap.to(progressRef.current, {
        value: target,
        duration: durationSeconds,
        ease: "none",
        onUpdate: () => paintProgress(fillRef.current, progressRef.current.value, optionsRef.current.steps),
        onComplete,
      });
    },
    [fillRef, optionsRef],
  );

  const confirm = useCallback(() => {
    isConfirmedRef.current = true;
    optionsRef.current.onConfirm();
    gsap.delayedCall(CONFIRMED_HOLD_SECONDS, () => {
      isConfirmedRef.current = false;
      animateTo(0, RELEASE_REWIND_SECONDS);
    });
  }, [animateTo, optionsRef]);

  const startHold = useCallback(() => {
    if (isConfirmedRef.current) return;
    const remainingSeconds = ((1 - progressRef.current.value) * optionsRef.current.holdDurationMilliseconds) / 1000;
    animateTo(1, remainingSeconds, confirm);
  }, [animateTo, confirm, optionsRef]);

  const releaseHold = useCallback(() => {
    if (isConfirmedRef.current) return;
    animateTo(0, progressRef.current.value * RELEASE_REWIND_SECONDS);
  }, [animateTo]);

  useEffect(() => () => void tweenRef.current?.kill(), []);

  return { startHold, releaseHold };
}
