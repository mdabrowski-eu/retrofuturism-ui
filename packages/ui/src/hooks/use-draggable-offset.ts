import { useRef, useState, type Dispatch, type KeyboardEvent, type PointerEvent, type SetStateAction } from "react";

export interface Offset {
  x: number;
  y: number;
}

const KEYBOARD_STEP_PIXELS = 8;
const KEYBOARD_LARGE_STEP_PIXELS = 40;
const ARROW_DIRECTIONS: Record<string, Offset> = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
};

function isFromInteractiveChild(event: PointerEvent<HTMLElement>): boolean {
  return event.target instanceof Element && event.target.closest("button, a, input, select, textarea") !== null;
}

function createNudgeKeyHandler(setOffset: Dispatch<SetStateAction<Offset>>) {
  return (event: KeyboardEvent<HTMLElement>) => {
    const direction = ARROW_DIRECTIONS[event.key];
    if (!direction) return;
    event.preventDefault();
    const stepPixels = event.shiftKey ? KEYBOARD_LARGE_STEP_PIXELS : KEYBOARD_STEP_PIXELS;
    setOffset((current) => ({ x: current.x + direction.x * stepPixels, y: current.y + direction.y * stepPixels }));
  };
}

function usePointerDrag(offset: Offset, setOffset: Dispatch<SetStateAction<Offset>>) {
  const dragOriginRef = useRef<{ pointer: Offset; offset: Offset } | null>(null);
  const endDrag = () => void (dragOriginRef.current = null);
  return {
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      if (event.button !== 0 || isFromInteractiveChild(event)) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      dragOriginRef.current = { pointer: { x: event.clientX, y: event.clientY }, offset };
    },
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      const origin = dragOriginRef.current;
      if (!origin) return;
      setOffset({ x: origin.offset.x + event.clientX - origin.pointer.x, y: origin.offset.y + event.clientY - origin.pointer.y });
    },
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
  };
}

/** Offset for a movable element: drag its handle with a pointer, or nudge it with arrow keys (Shift for bigger steps). */
export function useDraggableOffset() {
  const [offset, setOffset] = useState<Offset>({ x: 0, y: 0 });
  const dragHandleProps = usePointerDrag(offset, setOffset);
  const nudgeKeyHandler = createNudgeKeyHandler(setOffset);
  return { offset, dragHandleProps, nudgeKeyHandler };
}
