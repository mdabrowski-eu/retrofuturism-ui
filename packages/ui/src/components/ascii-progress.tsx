import type { HTMLAttributes, ReactNode } from "react";
import { useSteppedFrame } from "../hooks/use-stepped-frame";
import {
  countBounceFrames,
  DEFAULT_ASCII_BAR_GLYPHS,
  formatPercentage,
  renderDeterminateBar,
  renderIndeterminateBar,
  type AsciiBarGlyphs,
} from "../lib/ascii-bar";
import { cn } from "../lib/class-names";
import { normalizeToRange } from "../lib/range";
import { stringOrUndefined } from "./meter-readout";

export interface AsciiProgressProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** Omit for an indeterminate bouncing bar. */
  value?: number;
  min?: number;
  max?: number;
  /** Characters between the brackets. */
  width?: number;
  label?: ReactNode;
  glyphs?: AsciiBarGlyphs;
  showPercentage?: boolean;
}

const INDETERMINATE_BLOCK_WIDTH = 4;
const INDETERMINATE_FRAME_MILLISECONDS = 70;

function useAsciiBarText(ratio: number | undefined, width: number, glyphs: AsciiBarGlyphs): string {
  const isIndeterminate = ratio === undefined;
  const frameIndex = useSteppedFrame(
    countBounceFrames(width, INDETERMINATE_BLOCK_WIDTH),
    INDETERMINATE_FRAME_MILLISECONDS,
    isIndeterminate,
  );
  if (isIndeterminate) return renderIndeterminateBar(frameIndex, width, INDETERMINATE_BLOCK_WIDTH, glyphs);
  return renderDeterminateBar(ratio, width, glyphs);
}

/** A text-mode progress bar: `[########........]  52%`. */
export function AsciiProgress({
  value,
  min = 0,
  max = 100,
  width = 24,
  label,
  glyphs = DEFAULT_ASCII_BAR_GLYPHS,
  showPercentage = true,
  className,
  ...props
}: AsciiProgressProps) {
  const ratio = value === undefined ? undefined : normalizeToRange(value, min, max);
  const barText = useAsciiBarText(ratio, width, glyphs);

  return (
    <div
      role="progressbar"
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-label={stringOrUndefined(label)}
      className={cn("flex flex-wrap items-baseline gap-x-3 font-crt text-sm text-crt-primary", className)}
      {...props}
    >
      {label !== undefined && <span className="text-xs uppercase tracking-widest text-crt-primary-muted">{label}</span>}
      <span aria-hidden="true" className="whitespace-pre glow-text">
        {barText}
        {showPercentage && ratio !== undefined && ` ${formatPercentage(ratio)}`}
      </span>
    </div>
  );
}
