import { useRef, type HTMLAttributes } from "react";
import { cn } from "../lib/class-names";
import { gsap, useGSAP } from "../lib/gsap";
import { prefersReducedMotion } from "../lib/reduced-motion";

export type BlinkingCursorProps = HTMLAttributes<HTMLSpanElement>;

function createPhosphorBlinkTimeline(cursorElement: HTMLElement): gsap.core.Timeline {
  return gsap
    .timeline({ repeat: -1 })
    .to(cursorElement, { opacity: 0, duration: 0.12, ease: "power1.in", delay: 0.42 })
    .to(cursorElement, { opacity: 1, duration: 0.01, delay: 0.42 });
}

export function BlinkingCursor({ className, ...props }: BlinkingCursorProps) {
  const cursorRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (cursorRef.current && !prefersReducedMotion()) createPhosphorBlinkTimeline(cursorRef.current);
    },
    { scope: cursorRef },
  );

  return (
    <span
      ref={cursorRef}
      aria-hidden="true"
      className={cn("inline-block h-[1.15em] w-[1ch] bg-current align-[-0.2em] glow-box", className)}
      {...props}
    />
  );
}
