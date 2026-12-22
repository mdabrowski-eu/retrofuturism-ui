import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/class-names";
import { signalToneTextClassNames, type SignalTone } from "../lib/signal-tone";

export interface MeterThresholds {
  warningThreshold?: number;
  criticalThreshold?: number;
  /** Whether readings `above` or `below` the thresholds are dangerous. */
  alertWhen?: "above" | "below";
}

export function resolveThresholdTone(value: number, thresholds: MeterThresholds): SignalTone {
  const isBreached = (threshold: number | undefined) =>
    threshold !== undefined && (thresholds.alertWhen === "below" ? value <= threshold : value >= threshold);
  if (isBreached(thresholds.criticalThreshold)) return "critical";
  if (isBreached(thresholds.warningThreshold)) return "warning";
  return "nominal";
}

export interface SegmentedBarProps extends Omit<HTMLAttributes<HTMLDivElement>, "children">, MeterThresholds {
  value: number;
  min?: number;
  max?: number;
  segments?: number;
  label?: ReactNode;
  showValue?: boolean;
  formatValue?: (value: number) => ReactNode;
  orientation?: "horizontal" | "vertical";
  /** Overrides the threshold-derived tone. */
  tone?: SignalTone;
}

function countFilledSegments(value: number, min: number, max: number, segments: number): number {
  const ratio = max === min ? 0 : (value - min) / (max - min);
  return Math.round(Math.min(Math.max(ratio, 0), 1) * segments);
}

export function SegmentedBar({
  value,
  min = 0,
  max = 100,
  segments = 20,
  label,
  showValue = true,
  formatValue = (reading) => `${Math.round(reading)}%`,
  orientation = "horizontal",
  tone,
  warningThreshold,
  criticalThreshold,
  alertWhen = "above",
  className,
  ...props
}: SegmentedBarProps) {
  const resolvedTone = tone ?? resolveThresholdTone(value, { warningThreshold, criticalThreshold, alertWhen });
  const filledSegments = countFilledSegments(value, min, max, segments);
  const formattedValue = formatValue(value);

  return (
    <div
      role="meter"
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-valuetext={typeof formattedValue === "string" ? formattedValue : undefined}
      aria-label={typeof label === "string" ? label : undefined}
      className={cn("flex flex-col gap-1.5 font-crt", orientation === "vertical" && "items-center", className)}
      {...props}
    >
      <SegmentedBarReadout label={label} value={showValue ? formattedValue : undefined} tone={resolvedTone} />
      <SegmentTrack
        segments={segments}
        filledSegments={filledSegments}
        tone={resolvedTone}
        orientation={orientation}
      />
    </div>
  );
}

function SegmentedBarReadout({ label, value, tone }: { label: ReactNode; value: ReactNode; tone: SignalTone }) {
  if (label === undefined && value === undefined) return null;
  return (
    <div className="flex items-baseline justify-between gap-3 text-[11px] uppercase tracking-widest">
      {label !== undefined && <span className="text-crt-primary-muted">{label}</span>}
      {value !== undefined && <span className={cn("tabular-nums font-semibold", signalToneTextClassNames[tone])}>{value}</span>}
    </div>
  );
}

interface SegmentTrackProps {
  segments: number;
  filledSegments: number;
  tone: SignalTone;
  orientation: "horizontal" | "vertical";
}

function SegmentTrack({ segments, filledSegments, tone, orientation }: SegmentTrackProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex gap-[2px]",
        orientation === "horizontal" ? "h-3 w-full" : "h-32 w-4 flex-col-reverse",
        signalToneTextClassNames[tone],
        tone === "critical" && "motion-safe:animate-crt-blink",
      )}
    >
      {Array.from({ length: segments }, (_, segmentIndex) => (
        <span
          key={segmentIndex}
          className={cn(
            "flex-1 transition-colors duration-150",
            segmentIndex < filledSegments ? "bg-current glow-box" : "bg-crt-dim/40",
          )}
        />
      ))}
    </div>
  );
}
