import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/class-names";
import { signalToneTextClassNames, type SignalTone } from "../lib/signal-tone";
import {
  buildTracePoints,
  resolveTraceBounds,
  thresholdToTraceY,
  TRACE_VIEWBOX_HEIGHT,
  type TraceBounds,
} from "../lib/trace-points";
import { Graticule } from "./graticule";
import { MeterReadout, stringOrUndefined } from "./meter-readout";
import { resolveThresholdTone, type MeterThresholds } from "../lib/thresholds";

export interface StripChartProps extends Omit<HTMLAttributes<HTMLDivElement>, "children">, MeterThresholds {
  /** Readings in chronological order; the newest is drawn at the right edge. */
  values: readonly number[];
  min?: number;
  max?: number;
  /** How many readings fit across the chart. */
  capacity?: number;
  label?: ReactNode;
  showValue?: boolean;
  formatValue?: (value: number) => ReactNode;
  /** Overrides the threshold-derived tone of the newest reading. */
  tone?: SignalTone;
  showGraticule?: boolean;
}

interface ThresholdLineProps {
  threshold: number | undefined;
  bounds: TraceBounds;
  capacity: number;
  className: string;
}

function ThresholdLine({ threshold, bounds, capacity, className }: ThresholdLineProps) {
  if (threshold === undefined) return null;
  const y = thresholdToTraceY(threshold, bounds);
  return (
    <line
      x1={0}
      x2={capacity - 1}
      y1={y}
      y2={y}
      className={className}
      stroke="currentColor"
      strokeDasharray="4 3"
      vectorEffect="non-scaling-stroke"
    />
  );
}

function TraceArea({ points, capacity }: { points: string; capacity: number }) {
  const firstX = points.split(",")[0] ?? "0";
  return (
    <>
      <polygon
        points={`${firstX},${TRACE_VIEWBOX_HEIGHT} ${points} ${capacity - 1},${TRACE_VIEWBOX_HEIGHT}`}
        fill="currentColor"
        opacity={0.08}
      />
      <polyline points={points} fill="none" stroke="currentColor" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
    </>
  );
}

function describeLatestReading(
  values: readonly number[],
  thresholds: MeterThresholds,
  formatValue: (value: number) => ReactNode,
  toneOverride: SignalTone | undefined,
) {
  const latestValue = values.at(-1);
  if (latestValue === undefined) return { tone: toneOverride ?? "muted", formattedValue: "---" };
  return {
    tone: toneOverride ?? resolveThresholdTone(latestValue, thresholds),
    formattedValue: formatValue(latestValue),
  };
}

/** A scrolling chart-recorder trace with dashed warning and critical limits. */
export function StripChart({
  values,
  min = 0,
  max = 100,
  capacity = 60,
  label,
  showValue = true,
  formatValue = (reading) => reading.toFixed(1),
  tone,
  showGraticule = true,
  warningThreshold,
  criticalThreshold,
  alertWhen = "above",
  className,
  ...props
}: StripChartProps) {
  const bounds = resolveTraceBounds(values, { min, max });
  const thresholds = { warningThreshold, criticalThreshold, alertWhen };
  const { tone: resolvedTone, formattedValue } = describeLatestReading(values, thresholds, formatValue, tone);
  const points = buildTracePoints(values, capacity, bounds);

  return (
    <div
      role="img"
      aria-label={[stringOrUndefined(label), stringOrUndefined(formattedValue)].filter(Boolean).join(": ") || undefined}
      className={cn("flex min-w-0 flex-col gap-1.5 font-crt", className)}
      {...props}
    >
      <MeterReadout label={label} value={showValue ? formattedValue : undefined} tone={resolvedTone} />
      <div className={cn("relative h-24 border border-crt-dim bg-crt-background", signalToneTextClassNames[resolvedTone])}>
        {showGraticule && <Graticule columns={12} rows={4} />}
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${Math.max(capacity - 1, 1)} ${TRACE_VIEWBOX_HEIGHT}`}
          preserveAspectRatio="none"
          className="absolute inset-0 size-full overflow-visible glow-drop"
        >
          <ThresholdLine threshold={warningThreshold} bounds={bounds} capacity={capacity} className="text-crt-warning" />
          <ThresholdLine threshold={criticalThreshold} bounds={bounds} capacity={capacity} className="text-crt-critical" />
          {points && <TraceArea points={points} capacity={capacity} />}
        </svg>
      </div>
    </div>
  );
}
