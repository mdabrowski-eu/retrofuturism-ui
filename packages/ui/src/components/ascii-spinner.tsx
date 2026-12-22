import type { HTMLAttributes } from "react";
import { useSteppedFrame } from "../hooks/use-stepped-frame";
import { cn } from "../lib/class-names";

export const ASCII_SPINNER_FRAMES = {
  line: ["|", "/", "-", "\\"],
  dots: ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"],
  blocks: ["▖", "▘", "▝", "▗"],
  arc: ["◜", "◠", "◝", "◞", "◡", "◟"],
  pulse: ["·", "•", "●", "•"],
} as const satisfies Record<string, readonly string[]>;

export type AsciiSpinnerVariant = keyof typeof ASCII_SPINNER_FRAMES;

export interface AsciiSpinnerProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  variant?: AsciiSpinnerVariant;
  intervalMilliseconds?: number;
  /** Announced to screen readers and shown after the spinner. */
  label?: string;
  showLabel?: boolean;
}

/** A character-cell spinner. Holds its first frame when reduced motion is requested. */
export function AsciiSpinner({
  variant = "line",
  intervalMilliseconds = 100,
  label = "Loading",
  showLabel = false,
  className,
  ...props
}: AsciiSpinnerProps) {
  const frames = ASCII_SPINNER_FRAMES[variant];
  const frameIndex = useSteppedFrame(frames.length, intervalMilliseconds);

  return (
    <span role="status" className={cn("inline-flex items-baseline gap-2 font-crt text-crt-primary", className)} {...props}>
      <span aria-hidden="true" className="inline-block w-[1ch] text-center glow-text">
        {frames[frameIndex]}
      </span>
      <span className={showLabel ? "text-xs uppercase tracking-widest" : "sr-only"}>{label}</span>
    </span>
  );
}
