export function clamp(value: number, minimum: number, maximum: number): number {
  return Math.min(Math.max(value, minimum), maximum);
}

/** Maps `value` from `[min, max]` onto `[0, 1]`, clamped. */
export function normalizeToRange(value: number, min: number, max: number): number {
  return max === min ? 0 : clamp((value - min) / (max - min), 0, 1);
}

export function snapToStep(value: number, min: number, max: number, step: number): number {
  const stepCount = Math.round((value - min) / step);
  const snappedValue = min + stepCount * step;
  const decimalPlaces = (String(step).split(".")[1] ?? "").length;
  return clamp(Number(snappedValue.toFixed(decimalPlaces)), min, max);
}

export function wrapToUnitInterval(value: number): number {
  return ((value % 1) + 1) % 1;
}
