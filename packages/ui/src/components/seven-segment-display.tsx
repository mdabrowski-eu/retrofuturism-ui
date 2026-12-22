import type { HTMLAttributes } from "react";
import { cn } from "../lib/class-names";
import { parseSevenSegmentText, SEGMENT_NAMES, type SegmentName, type SevenSegmentDigit } from "../lib/seven-segment";
import { signalToneTextClassNames, type SignalTone } from "../lib/signal-tone";

export interface SevenSegmentDisplayProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  value: string | number;
  /** Pads with blank digits on the left, e.g. 6 renders `42` as `    42`. */
  minimumDigits?: number;
  tone?: SignalTone;
  /** Shows unlit segments faintly, as on a real LED/VFD panel. */
  showUnlitSegments?: boolean;
}

const SEGMENT_THICKNESS = 1.6;

function horizontalSegment(y: number, startX: number, endX: number): string {
  const halfThickness = SEGMENT_THICKNESS / 2;
  return `${startX},${y} ${startX + halfThickness},${y - halfThickness} ${endX - halfThickness},${y - halfThickness} ${endX},${y} ${endX - halfThickness},${y + halfThickness} ${startX + halfThickness},${y + halfThickness}`;
}

function verticalSegment(x: number, startY: number, endY: number): string {
  const halfThickness = SEGMENT_THICKNESS / 2;
  return `${x},${startY} ${x + halfThickness},${startY + halfThickness} ${x + halfThickness},${endY - halfThickness} ${x},${endY} ${x - halfThickness},${endY - halfThickness} ${x - halfThickness},${startY + halfThickness}`;
}

const SEGMENT_POLYGONS: Record<SegmentName, string> = {
  a: horizontalSegment(1.5, 2.2, 9.8),
  b: verticalSegment(10.5, 2.2, 9.8),
  c: verticalSegment(10.5, 10.2, 17.8),
  d: horizontalSegment(18.5, 2.2, 9.8),
  e: verticalSegment(1.5, 10.2, 17.8),
  f: verticalSegment(1.5, 2.2, 9.8),
  g: horizontalSegment(10, 2.2, 9.8),
};

const UNLIT_SEGMENT_CLASS_NAME = "opacity-[0.09]";

function DigitCell({ glyph, showUnlitSegments }: { glyph: SevenSegmentDigit; showUnlitSegments: boolean }) {
  const isSegmentVisible = (isLit: boolean) => isLit || showUnlitSegments;
  return (
    <svg viewBox="0 0 13.5 20" className="h-[1.6em] w-auto skew-x-[-6deg]">
      {SEGMENT_NAMES.map((segmentName) => {
        const isLit = glyph.segments.has(segmentName);
        if (!isSegmentVisible(isLit)) return null;
        return (
          <polygon
            key={segmentName}
            points={SEGMENT_POLYGONS[segmentName]}
            fill="currentColor"
            className={isLit ? "glow-drop" : UNLIT_SEGMENT_CLASS_NAME}
          />
        );
      })}
      {isSegmentVisible(glyph.hasDecimalPoint) && (
        <circle cx={12.4} cy={18.5} r={0.95} fill="currentColor" className={glyph.hasDecimalPoint ? "glow-drop" : UNLIT_SEGMENT_CLASS_NAME} />
      )}
    </svg>
  );
}

function ColonCell() {
  return (
    <svg viewBox="0 0 4 20" className="h-[1.6em] w-auto">
      <rect x={1.2} y={5.5} width={1.6} height={1.6} fill="currentColor" className="glow-drop" />
      <rect x={1.2} y={12.9} width={1.6} height={1.6} fill="currentColor" className="glow-drop" />
    </svg>
  );
}

/** LED-style numeric readout. Supports digits, a hex-ish alphabet, decimal points and colons. */
export function SevenSegmentDisplay({
  value,
  minimumDigits = 0,
  tone = "nominal",
  showUnlitSegments = true,
  className,
  ...props
}: SevenSegmentDisplayProps) {
  const text = String(value);
  const glyphs = parseSevenSegmentText(text, minimumDigits);

  return (
    <span
      role="img"
      aria-label={text}
      className={cn("inline-flex items-end gap-[0.12em]", signalToneTextClassNames[tone], className)}
      {...props}
    >
      {glyphs.map((glyph, index) =>
        glyph.kind === "colon" ? (
          <ColonCell key={index} />
        ) : (
          <DigitCell key={index} glyph={glyph} showUnlitSegments={showUnlitSegments} />
        ),
      )}
    </span>
  );
}
