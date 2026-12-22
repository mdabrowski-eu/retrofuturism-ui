import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/class-names";
import { normalizeToRange } from "../lib/range";
import { signalToneTextClassNames, type SignalTone } from "../lib/signal-tone";
import { resolveThresholdTone, type MeterThresholds } from "../lib/thresholds";
import { MeterReadout } from "./meter-readout";

export { resolveThresholdTone, type MeterThresholds };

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
  return Math.round(normalizeToRange(value, min, max) * segments);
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
      <MeterReadout label={label} value={showValue ? formattedValue : undefined} tone={resolvedTone} />
      <SegmentTrack
        segments={segments}
        filledSegments={filledSegments}
        tone={resolvedTone}
        orientation={orientation}
      />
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
