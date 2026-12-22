import type { HTMLAttributes, ReactNode } from "react";
import { useControllableState } from "../hooks/use-controllable-state";
import { useKnobInteraction } from "../hooks/use-knob-interaction";
import { cn, focusRingClassName } from "../lib/class-names";
import { polarToCartesian } from "../lib/polar";
import { normalizeToRange } from "../lib/range";
import { MeterReadout, stringOrUndefined } from "./meter-readout";

export interface KnobProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: ReactNode;
  formatValue?: (value: number) => ReactNode;
  /** Number of lamps in the ring around the knob. */
  segments?: number;
  disabled?: boolean;
}

const KNOB_CENTER = { x: 50, y: 50 };
const START_ANGLE = -135;
const SWEEP_ANGLE = 270;

function SegmentRing({ segments, litSegments }: { segments: number; litSegments: number }) {
  return Array.from({ length: segments }, (_, segmentIndex) => {
    const angle = START_ANGLE + (segmentIndex / Math.max(segments - 1, 1)) * SWEEP_ANGLE;
    const inner = polarToCartesian(KNOB_CENTER, 40, angle);
    const outer = polarToCartesian(KNOB_CENTER, 47, angle);
    const isLit = segmentIndex < litSegments;
    return (
      <line
        key={segmentIndex}
        x1={inner.x}
        y1={inner.y}
        x2={outer.x}
        y2={outer.y}
        stroke="currentColor"
        strokeWidth={3}
        className={isLit ? "text-crt-primary glow-drop" : "text-crt-dim"}
      />
    );
  });
}

function KnobBody({ angle }: { angle: number }) {
  return (
    <g className="text-crt-primary">
      <circle cx={50} cy={50} r={33} className="fill-crt-surface" stroke="currentColor" strokeWidth={1} />
      <circle cx={50} cy={50} r={27} fill="none" stroke="currentColor" strokeWidth={0.4} strokeDasharray="1.5 2.5" className="text-crt-dim" />
      <g style={{ transform: `rotate(${angle}deg)`, transformOrigin: "50px 50px" }} className="transition-transform duration-75">
        <line x1={50} y1={45} x2={50} y2={21} stroke="currentColor" strokeWidth={3} className="glow-drop" />
      </g>
    </g>
  );
}

/** A rotary control with a lamp ring. Drag vertically or use arrow, Page and Home/End keys. */
export function Knob({
  value,
  defaultValue,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  formatValue = (reading) => Math.round(reading),
  segments = 21,
  disabled = false,
  className,
  ...props
}: KnobProps) {
  const [currentValue, setCurrentValue] = useControllableState({ value, defaultValue: defaultValue ?? min, onChange: onValueChange });
  const interactionHandlers = useKnobInteraction({ value: currentValue, min, max, step, disabled, onValueChange: setCurrentValue });
  const ratio = normalizeToRange(currentValue, min, max);
  const formattedValue = formatValue(currentValue);

  return (
    <div className={cn("flex w-28 flex-col gap-1.5 font-crt", disabled && "opacity-40", className)}>
      <div
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={currentValue}
        aria-valuetext={stringOrUndefined(formattedValue)}
        aria-label={stringOrUndefined(label)}
        aria-orientation="vertical"
        aria-disabled={disabled || undefined}
        className={cn("cursor-ns-resize touch-none select-none", focusRingClassName)}
        {...props}
        {...interactionHandlers}
      >
        <svg aria-hidden="true" viewBox="0 0 100 100" className="w-full">
          <SegmentRing segments={segments} litSegments={Math.round(ratio * segments)} />
          <KnobBody angle={START_ANGLE + ratio * SWEEP_ANGLE} />
        </svg>
      </div>
      <MeterReadout label={label} value={formattedValue} tone="nominal" />
    </div>
  );
}
