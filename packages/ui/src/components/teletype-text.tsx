import { useRef, type HTMLAttributes } from "react";
import { useLatestRef } from "../hooks/use-latest-ref";
import { cn } from "../lib/class-names";
import { gsap, useGSAP } from "../lib/gsap";
import { prefersReducedMotion } from "../lib/reduced-motion";
import { BlinkingCursor } from "./blinking-cursor";

export interface TeletypeTextProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  text: string;
  charactersPerSecond?: number;
  delaySeconds?: number;
  showCursor?: boolean;
  onTypingComplete?: () => void;
}

function startTyping(element: HTMLElement, text: string, charactersPerSecond: number, delaySeconds: number, onComplete: () => void) {
  const progress = { typedCount: 0 };
  element.textContent = "";
  return gsap.to(progress, {
    typedCount: text.length,
    duration: text.length / charactersPerSecond,
    delay: delaySeconds,
    ease: `steps(${Math.max(text.length, 1)})`,
    onUpdate: () => void (element.textContent = text.slice(0, Math.round(progress.typedCount))),
    onComplete,
  });
}

/** Types `text` out one character at a time, like a teleprinter. Screen readers only ever hear the full `text`. */
export function TeletypeText({
  text,
  charactersPerSecond = 40,
  delaySeconds = 0,
  showCursor = true,
  onTypingComplete,
  className,
  ...props
}: TeletypeTextProps) {
  const typedRef = useRef<HTMLSpanElement>(null);
  const onTypingCompleteRef = useLatestRef(onTypingComplete);

  useGSAP(
    () => {
      const element = typedRef.current;
      if (!element) return;
      if (prefersReducedMotion()) {
        element.textContent = text;
        onTypingCompleteRef.current?.();
        return;
      }
      startTyping(element, text, charactersPerSecond, delaySeconds, () => onTypingCompleteRef.current?.());
    },
    { dependencies: [text, charactersPerSecond, delaySeconds], revertOnUpdate: true },
  );

  return (
    <span className={cn("whitespace-pre-wrap", className)} {...props}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        <span ref={typedRef}>{text}</span>
        {showCursor && <BlinkingCursor />}
      </span>
    </span>
  );
}
