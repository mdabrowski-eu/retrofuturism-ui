import { useRef, type HTMLAttributes } from "react";
import { cn } from "../lib/class-names";
import { gsap, useGSAP } from "../lib/gsap";
import { prefersReducedMotion } from "../lib/reduced-motion";

export const DEFAULT_CIPHER_CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=<>/\\|░▒▓█▀▄";

export type CipherScrambleTrigger = "mount" | "hover" | "mount-and-hover";

interface ScrambleOptions {
  text: string;
  durationSeconds: number;
  delaySeconds: number;
  characterSet: string;
  onComplete?: () => void;
}

function pickRandomCharacter(characterSet: string): string {
  return characterSet.charAt(Math.floor(Math.random() * characterSet.length));
}

export function scrambleText(finalText: string, progress: number, characterSet: string): string {
  const revealedCharacterCount = Math.floor(finalText.length * progress);
  return Array.from(finalText, (character, index) =>
    index < revealedCharacterCount || character.trim() === "" ? character : pickRandomCharacter(characterSet),
  ).join("");
}

function startScramble(element: HTMLElement | null, options: ScrambleOptions): gsap.core.Tween | null {
  if (!element || prefersReducedMotion()) return null;
  const progress = { value: 0 };
  element.textContent = scrambleText(options.text, 0, options.characterSet);
  return gsap.to(progress, {
    value: 1,
    duration: options.durationSeconds,
    delay: options.delaySeconds,
    ease: "none",
    onUpdate: () => void (element.textContent = scrambleText(options.text, progress.value, options.characterSet)),
    onComplete: () => {
      element.textContent = options.text;
      options.onComplete?.();
    },
  });
}

function useCipherScramble(trigger: CipherScrambleTrigger, options: ScrambleOptions) {
  const targetRef = useRef<HTMLSpanElement>(null);
  const activeTweenRef = useRef<gsap.core.Tween | null>(null);

  const { contextSafe } = useGSAP(
    () => {
      if (trigger !== "hover") activeTweenRef.current = startScramble(targetRef.current, options);
    },
    { dependencies: [options.text, trigger], revertOnUpdate: true },
  );

  const replayScramble = contextSafe(() => {
    if (trigger === "mount" || activeTweenRef.current?.isActive()) return;
    activeTweenRef.current = startScramble(targetRef.current, { ...options, delaySeconds: 0 });
  });

  return { targetRef, replayScramble };
}

export interface CipherTextProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  text: string;
  scrambleOn?: CipherScrambleTrigger;
  durationSeconds?: number;
  delaySeconds?: number;
  characterSet?: string;
  onScrambleComplete?: () => void;
}

/** Scrambles through random glyphs before resolving to `text`. Screen readers only ever hear `text`. */
export function CipherText({
  text,
  scrambleOn = "mount",
  durationSeconds = 1,
  delaySeconds = 0,
  characterSet = DEFAULT_CIPHER_CHARACTERS,
  onScrambleComplete,
  className,
  onMouseEnter,
  onFocus,
  ...props
}: CipherTextProps) {
  const scrambleOptions = { text, durationSeconds, delaySeconds, characterSet, onComplete: onScrambleComplete };
  const { targetRef, replayScramble } = useCipherScramble(scrambleOn, scrambleOptions);

  return (
    <span
      className={cn("inline-block whitespace-pre tabular-nums", className)}
      onMouseEnter={(event) => {
        onMouseEnter?.(event);
        replayScramble();
      }}
      onFocus={(event) => {
        onFocus?.(event);
        replayScramble();
      }}
      {...props}
    >
      <span className="sr-only">{text}</span>
      <span ref={targetRef} aria-hidden="true">
        {text}
      </span>
    </span>
  );
}
