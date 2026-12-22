import { useRef, type KeyboardEvent, type PointerEvent } from "react";
import { snapToStep } from "../lib/range";

interface KnobRange {
  value: number;
  min: number;
  max: number;
  step: number;
  disabled: boolean;
  onValueChange: (value: number) => void;
}

/** Pixels of vertical drag needed to sweep the whole range. */
const FULL_SWEEP_DRAG_PIXELS = 160;
const LARGE_STEP_MULTIPLIER = 10;

function keyboardTargetValue(key: string, { value, min, max, step }: KnobRange): number | undefined {
  const largeStep = step * LARGE_STEP_MULTIPLIER;
  const targetsByKey: Record<string, number> = {
    ArrowUp: value + step,
    ArrowRight: value + step,
    ArrowDown: value - step,
    ArrowLeft: value - step,
    PageUp: value + largeStep,
    PageDown: value - largeStep,
    Home: min,
    End: max,
  };
  return targetsByKey[key];
}

function useVerticalDrag(range: KnobRange, commit: (value: number) => void) {
  const dragOriginRef = useRef<{ pointerY: number; value: number } | null>(null);
  const endDrag = () => void (dragOriginRef.current = null);
  return {
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      if (range.disabled || event.button !== 0) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      event.currentTarget.focus();
      dragOriginRef.current = { pointerY: event.clientY, value: range.value };
    },
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      const origin = dragOriginRef.current;
      if (!origin) return;
      commit(origin.value + ((origin.pointerY - event.clientY) / FULL_SWEEP_DRAG_PIXELS) * (range.max - range.min));
    },
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
  };
}

/** Rotary-control input: drag up/down (pointer captured) or use the standard slider keys. */
export function useKnobInteraction(range: KnobRange) {
  const commit = (nextValue: number) => {
    const snappedValue = snapToStep(nextValue, range.min, range.max, range.step);
    if (snappedValue !== range.value) range.onValueChange(snappedValue);
  };
  const dragHandlers = useVerticalDrag(range, commit);
  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const targetValue = range.disabled ? undefined : keyboardTargetValue(event.key, range);
    if (targetValue === undefined) return;
    event.preventDefault();
    commit(targetValue);
  };
  return { ...dragHandlers, onKeyDown };
}
