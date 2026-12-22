import { useEffect, useRef, type HTMLAttributes } from "react";
import { useLatestRef } from "../hooks/use-latest-ref";
import { cn } from "../lib/class-names";
import { gsap } from "../lib/gsap";
import { prefersReducedMotion } from "../lib/reduced-motion";
import {
  characterAfterSteps,
  countFlapSteps,
  normalizeSplitFlapText,
  SPLIT_FLAP_CHARACTERS,
} from "../lib/split-flap";

export interface SplitFlapDisplayProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  text: string;
  /** Number of flap cells; defaults to the length of `text`. */
  length?: number;
  characterSet?: string;
  /** Time each single flap takes to fall. */
  flipDurationSeconds?: number;
  /** Delay between neighbouring cells starting to flip. */
  staggerSeconds?: number;
  onSettled?: () => void;
}

interface FlipCellOptions {
  characterSet: string;
  flipDurationSeconds: number;
  delaySeconds: number;
}

function flipCell(cell: HTMLElement, targetCharacter: string, options: FlipCellOptions): gsap.core.Tween | null {
  const fromCharacter = cell.textContent || " ";
  const steps = countFlapSteps(fromCharacter, targetCharacter, options.characterSet);
  if (steps === 0 || prefersReducedMotion()) {
    cell.textContent = targetCharacter;
    return null;
  }
  const progress = { step: 0 };
  return gsap.to(progress, {
    step: steps,
    duration: steps * options.flipDurationSeconds,
    delay: options.delaySeconds,
    ease: `steps(${steps})`,
    onUpdate: () => void (cell.textContent = characterAfterSteps(fromCharacter, Math.round(progress.step), options.characterSet)),
  });
}

/**
 * Departure-board text. Cell contents are written imperatively (React never renders them),
 * so a new `text` always flips onward from whatever character is currently showing.
 */
export function SplitFlapDisplay({
  text,
  length,
  characterSet = SPLIT_FLAP_CHARACTERS,
  flipDurationSeconds = 0.045,
  staggerSeconds = 0.05,
  onSettled,
  className,
  ...props
}: SplitFlapDisplayProps) {
  const targetCharacters = normalizeSplitFlapText(text, length ?? text.length, characterSet);
  const targetKey = targetCharacters.join("");
  const cellRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const onSettledRef = useLatestRef(onSettled);

  useEffect(() => {
    const tweens = Array.from(targetKey, (character, index) => {
      const cell = cellRefs.current[index];
      return cell ? flipCell(cell, character, { characterSet, flipDurationSeconds, delaySeconds: index * staggerSeconds }) : null;
    }).filter((tween): tween is gsap.core.Tween => tween !== null);
    const settleTimeline = gsap.timeline({ onComplete: () => onSettledRef.current?.() });
    tweens.forEach((tween) => settleTimeline.add(tween, 0));
    return () => void settleTimeline.kill();
  }, [targetKey, characterSet, flipDurationSeconds, staggerSeconds, onSettledRef]);

  return (
    <span className={cn("inline-flex gap-[3px] font-crt text-crt-primary", className)} {...props}>
      <span className="sr-only">{text}</span>
      {targetCharacters.map((_, index) => (
        <span
          key={index}
          aria-hidden="true"
          className={cn(
            "relative inline-flex h-[1.7em] w-[1.25em] items-center justify-center overflow-hidden border border-black/70",
            "bg-[linear-gradient(to_bottom,var(--rf-surface)_50%,var(--rf-background)_50%)] font-semibold uppercase glow-text",
            "after:absolute after:inset-x-0 after:top-1/2 after:h-px after:bg-black/80",
          )}
        >
          <span ref={(cell) => void (cellRefs.current[index] = cell)} className="whitespace-pre" />
        </span>
      ))}
    </span>
  );
}
