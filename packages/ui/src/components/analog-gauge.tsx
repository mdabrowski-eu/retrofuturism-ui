import { useEffect, useRef, type HTMLAttributes, type ReactNode } from "react";
import { useIsomorphicLayoutEffect } from "../hooks/use-isomorphic-layout-effect";
import { cn } from "../lib/class-names";
import { gsap } from "../lib/gsap";
import { describeArc, polarToCartesian } from "../lib/polar";
import { normalizeToRange } from "../lib/range";
import { prefersReducedMotion } from "../lib/reduced-motion";
import { resolveAlertZones, resolveThresholdTone, type AlertZone, type MeterThresholds } from "../lib/thresholds";
import { MeterReadout, stringOrUndefined } from "./meter-readout";

export interface AnalogGaugeProps extends Omit<HTMLAttributes<HTMLDivElement>, "children">, MeterThresholds {
  value: number;
  min?: number;
  max?: number;
  label?: ReactNode;
  /** Number of labelled intervals around the dial. */
  majorTickCount?: number;
  minorTicksPerMajor?: number;
  formatValue?: (value: number) => ReactNode;
  formatTickLabel?: (value: number) => string;
}

const DIAL_CENTER = { x: 50, y: 52 };
const DIAL_RADIUS = 40;
const START_ANGLE = -120;
const SWEEP_ANGLE = 240;
const NEEDLE_ORIGIN = `${DIAL_CENTER.x} ${DIAL_CENTER.y}`;

const zoneClassNames: Record<AlertZone["tone"], string> = {
  warning: "text-crt-warning",
  critical: "text-crt-critical",
};

function valueToAngle(value: number, min: number, max: number): number {
  return START_ANGLE + normalizeToRange(value, min, max) * SWEEP_ANGLE;
}

/** The needle overshoots and settles on every change, like a damped galvanometer. */
function useNeedleSwing(angle: number) {
  const needleRef = useRef<SVGGElement>(null);

  useIsomorphicLayoutEffect(() => {
    gsap.set(needleRef.current, { rotation: START_ANGLE, svgOrigin: NEEDLE_ORIGIN });
  }, []);

  useEffect(() => {
    const swingDurationSeconds = prefersReducedMotion() ? 0 : 1.2;
    const tween = gsap.to(needleRef.current, {
      rotation: angle,
      svgOrigin: NEEDLE_ORIGIN,
      duration: swingDurationSeconds,
      ease: "elastic.out(1, 0.45)",
    });
    return () => void tween.kill();
  }, [angle]);

  return needleRef;
}

interface DialTicksProps {
  min: number;
  max: number;
  majorTickCount: number;
  minorTicksPerMajor: number;
  formatTickLabel: (value: number) => string;
}

function DialTicks({ min, max, majorTickCount, minorTicksPerMajor, formatTickLabel }: DialTicksProps) {
  const totalTicks = majorTickCount * minorTicksPerMajor;
  return Array.from({ length: totalTicks + 1 }, (_, tickIndex) => {
    const isMajor = tickIndex % minorTicksPerMajor === 0;
    const angle = START_ANGLE + (tickIndex / totalTicks) * SWEEP_ANGLE;
    const inner = polarToCartesian(DIAL_CENTER, DIAL_RADIUS - (isMajor ? 6 : 3), angle);
    const outer = polarToCartesian(DIAL_CENTER, DIAL_RADIUS, angle);
    const labelPosition = polarToCartesian(DIAL_CENTER, DIAL_RADIUS - 11, angle);
    const tickValue = min + (tickIndex / totalTicks) * (max - min);
    return (
      <g key={tickIndex}>
        <line x1={inner.x} y1={inner.y} x2={outer.x} y2={outer.y} stroke="currentColor" strokeWidth={isMajor ? 1.2 : 0.5} />
        {isMajor && (
          <text x={labelPosition.x} y={labelPosition.y} textAnchor="middle" dominantBaseline="middle" fontSize={5} fill="currentColor">
            {formatTickLabel(tickValue)}
          </text>
        )}
      </g>
    );
  });
}

function DialZones({ zones, min, max }: { zones: AlertZone[]; min: number; max: number }) {
  return zones.map((zone) => (
    <path
      key={zone.tone}
      d={describeArc(DIAL_CENTER, DIAL_RADIUS + 3, valueToAngle(zone.from, min, max), valueToAngle(zone.to, min, max))}
      className={zoneClassNames[zone.tone]}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
    />
  ));
}

function DialNeedle({ angle }: { angle: number }) {
  const needleRef = useNeedleSwing(angle);
  return (
    <>
      <g ref={needleRef} className="glow-drop">
        <line x1={DIAL_CENTER.x} y1={DIAL_CENTER.y + 6} x2={DIAL_CENTER.x} y2={DIAL_CENTER.y - DIAL_RADIUS + 4} stroke="currentColor" strokeWidth={1.4} />
      </g>
      <circle cx={DIAL_CENTER.x} cy={DIAL_CENTER.y} r={3} className="fill-crt-background" stroke="currentColor" strokeWidth={1} />
    </>
  );
}

/** A swing-needle dial with labelled ticks and coloured warning/critical arcs. */
export function AnalogGauge({
  value,
  min = 0,
  max = 100,
  label,
  majorTickCount = 5,
  minorTicksPerMajor = 4,
  formatValue = (reading) => Math.round(reading),
  formatTickLabel = (tickValue) => String(Math.round(tickValue)),
  warningThreshold,
  criticalThreshold,
  alertWhen = "above",
  className,
  ...props
}: AnalogGaugeProps) {
  const thresholds = { warningThreshold, criticalThreshold, alertWhen };
  const formattedValue = formatValue(value);

  return (
    <div
      role="meter"
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-valuetext={stringOrUndefined(formattedValue)}
      aria-label={stringOrUndefined(label)}
      className={cn("flex w-48 flex-col gap-1 font-crt", className)}
      {...props}
    >
      <svg aria-hidden="true" viewBox="0 6 100 78" className="w-full text-crt-primary">
        <path d={describeArc(DIAL_CENTER, DIAL_RADIUS, START_ANGLE, START_ANGLE + SWEEP_ANGLE)} fill="none" stroke="currentColor" strokeWidth={0.6} className="text-crt-dim" />
        <DialZones zones={resolveAlertZones(min, max, thresholds)} min={min} max={max} />
        <g className="text-crt-primary-muted">
          <DialTicks min={min} max={max} majorTickCount={majorTickCount} minorTicksPerMajor={minorTicksPerMajor} formatTickLabel={formatTickLabel} />
        </g>
        <DialNeedle angle={valueToAngle(value, min, max)} />
      </svg>
      <MeterReadout label={label} value={formattedValue} tone={resolveThresholdTone(value, thresholds)} />
    </div>
  );
}
