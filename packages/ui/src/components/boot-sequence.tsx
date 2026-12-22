import { useCallback, useRef, useState, type HTMLAttributes } from "react";
import { cn } from "../lib/class-names";
import { gsap, useGSAP } from "../lib/gsap";
import { prefersReducedMotion } from "../lib/reduced-motion";
import { BlinkingCursor } from "./blinking-cursor";

interface BootTimelineOptions {
  itemSelector: string;
  lineIntervalSeconds: number;
  itemStaggerSeconds: number;
}

function appendBootLines(timeline: gsap.core.Timeline, overlay: HTMLElement, lineIntervalSeconds: number) {
  timeline
    .from(overlay.querySelectorAll("[data-boot-line]"), { autoAlpha: 0, duration: 0.01, stagger: lineIntervalSeconds })
    .to(overlay, { clipPath: "inset(50% 0% 50% 0%)", duration: 0.28, ease: "power4.in" }, "+=0.4")
    .set(overlay, { autoAlpha: 0 });
}

function appendItemReveal(timeline: gsap.core.Timeline, items: Element[], itemStaggerSeconds: number) {
  timeline.from(items, {
    autoAlpha: 0,
    clipPath: "inset(0% 100% 0% 0%)",
    duration: 0.34,
    ease: "steps(8)",
    stagger: itemStaggerSeconds,
    clearProps: "clipPath,opacity,visibility",
  });
}

function createBootTimeline(container: HTMLElement, options: BootTimelineOptions): gsap.core.Timeline {
  const timeline = gsap.timeline();
  const overlay = container.querySelector<HTMLElement>("[data-boot-overlay]");
  const items = Array.from(container.querySelectorAll(options.itemSelector));
  if (overlay) appendBootLines(timeline, overlay, options.lineIntervalSeconds);
  if (items.length > 0) appendItemReveal(timeline, items, options.itemStaggerSeconds);
  return timeline;
}

export interface BootSequenceProps extends HTMLAttributes<HTMLDivElement> {
  /** Lines printed on a terminal overlay before the content powers on. */
  bootLines?: readonly string[];
  /** Descendants matching this selector are revealed one after another. */
  itemSelector?: string;
  lineIntervalSeconds?: number;
  itemStaggerSeconds?: number;
  skip?: boolean;
  onBootComplete?: () => void;
}

export function BootSequence({
  bootLines = [],
  itemSelector = "[data-boot-item]",
  lineIntervalSeconds = 0.09,
  itemStaggerSeconds = 0.07,
  skip = false,
  onBootComplete,
  className,
  children,
  ...props
}: BootSequenceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isOverlayMounted, setIsOverlayMounted] = useState(!skip && bootLines.length > 0);

  const completeBoot = useCallback(() => {
    setIsOverlayMounted(false);
    onBootComplete?.();
  }, [onBootComplete]);

  useGSAP(
    () => {
      if (!containerRef.current || skip || prefersReducedMotion()) return completeBoot();
      const options = { itemSelector, lineIntervalSeconds, itemStaggerSeconds };
      createBootTimeline(containerRef.current, options).eventCallback("onComplete", completeBoot);
    },
    { scope: containerRef },
  );

  return (
    <div ref={containerRef} className={cn("relative", className)} {...props}>
      {children}
      {isOverlayMounted && <BootOverlay bootLines={bootLines} />}
    </div>
  );
}

function BootOverlay({ bootLines }: { bootLines: readonly string[] }) {
  return (
    <div
      data-boot-overlay=""
      aria-hidden="true"
      className="absolute inset-0 z-40 flex flex-col gap-1 bg-crt-background p-6 font-crt text-sm uppercase tracking-wider text-crt-primary glow-text"
    >
      {bootLines.map((bootLine, lineIndex) => (
        <p key={lineIndex} data-boot-line="">
          <span className="text-crt-primary-muted">&gt; </span>
          {bootLine}
        </p>
      ))}
      <BlinkingCursor className="mt-1" />
    </div>
  );
}
