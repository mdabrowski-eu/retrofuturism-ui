import type { SVGAttributes } from "react";
import { cn } from "../lib/class-names";
import { signalToneTextClassNames, type SignalTone } from "../lib/signal-tone";
import { buildTracePoints, resolveTraceBounds, TRACE_VIEWBOX_HEIGHT } from "../lib/trace-points";

export interface SparklineProps extends Omit<SVGAttributes<SVGSVGElement>, "values"> {
  values: readonly number[];
  /** Defaults to the smallest value in `values`. */
  min?: number;
  /** Defaults to the largest value in `values`. */
  max?: number;
  tone?: SignalTone;
  /** Accessible summary; omit to hide the sparkline from assistive technology. */
  label?: string;
}

/** A word-sized trend line that sits inline with text and table cells. */
export function Sparkline({ values, min, max, tone = "nominal", label, className, ...props }: SparklineProps) {
  const capacity = Math.max(values.length, 2);
  const points = buildTracePoints(values, capacity, resolveTraceBounds(values, { min, max }));

  return (
    <svg
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      viewBox={`0 0 ${capacity - 1} ${TRACE_VIEWBOX_HEIGHT}`}
      preserveAspectRatio="none"
      className={cn("inline-block h-[1em] w-16 overflow-visible align-middle", signalToneTextClassNames[tone], className)}
      {...props}
    >
      <polyline points={points} fill="none" stroke="currentColor" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
