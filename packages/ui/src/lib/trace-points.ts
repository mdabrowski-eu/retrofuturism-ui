import { normalizeToRange } from "./range";

export interface TraceBounds {
  min: number;
  max: number;
}

/** Height of the SVG coordinate space used by chart traces. */
export const TRACE_VIEWBOX_HEIGHT = 100;

export function resolveTraceBounds(values: readonly number[], bounds: Partial<TraceBounds>): TraceBounds {
  const min = bounds.min ?? Math.min(...values);
  const max = bounds.max ?? Math.max(...values);
  return Number.isFinite(min) && Number.isFinite(max) ? { min, max } : { min: 0, max: 1 };
}

/**
 * Converts the most recent `capacity` values into SVG polyline points, right-aligned so the
 * newest reading always sits at the right edge, like paper leaving a chart recorder.
 */
export function buildTracePoints(values: readonly number[], capacity: number, bounds: TraceBounds): string {
  const visibleValues = values.slice(-capacity);
  const firstColumn = capacity - visibleValues.length;
  return visibleValues
    .map((value, index) => {
      const y = TRACE_VIEWBOX_HEIGHT - normalizeToRange(value, bounds.min, bounds.max) * TRACE_VIEWBOX_HEIGHT;
      return `${firstColumn + index},${Number(y.toFixed(2))}`;
    })
    .join(" ");
}

export function thresholdToTraceY(threshold: number, bounds: TraceBounds): number {
  return TRACE_VIEWBOX_HEIGHT - normalizeToRange(threshold, bounds.min, bounds.max) * TRACE_VIEWBOX_HEIGHT;
}
