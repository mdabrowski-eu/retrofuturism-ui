import { useEffect } from "react";
import { gsap } from "../lib/gsap";
import { useLatestRef } from "./use-latest-ref";

export type FrameCallback = (elapsedSeconds: number, deltaSeconds: number) => void;

/** Runs `onFrame` on GSAP's shared ticker so canvas loops stay in sync with every other animation. */
export function useFrameLoop(onFrame: FrameCallback, isRunning: boolean) {
  const onFrameRef = useLatestRef(onFrame);

  useEffect(() => {
    if (!isRunning) return;
    let elapsedSeconds = 0;
    const tick = (_time: number, deltaMilliseconds: number) => {
      const deltaSeconds = deltaMilliseconds / 1000;
      elapsedSeconds += deltaSeconds;
      onFrameRef.current(elapsedSeconds, deltaSeconds);
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [isRunning, onFrameRef]);
}
