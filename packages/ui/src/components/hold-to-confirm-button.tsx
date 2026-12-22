import {
  useId,
  useRef,
  type ButtonHTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from "react";
import { useHoldToConfirm } from "../hooks/use-hold-to-confirm";
import { cn } from "../lib/class-names";
import { buttonBaseClassName, buttonSizeClassNames } from "./button";

export type HoldToConfirmTone = "nominal" | "warning" | "critical";

export interface HoldToConfirmButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  onConfirm: () => void;
  holdDurationMilliseconds?: number;
  tone?: HoldToConfirmTone;
  size?: "sm" | "md" | "lg";
  /** Number of discrete fill steps. */
  steps?: number;
}

const toneClassNames: Record<HoldToConfirmTone, string> = {
  nominal: "border-crt-primary text-crt-primary",
  warning: "border-crt-warning text-crt-warning focus-visible:outline-crt-warning [--rf-glow-color:var(--rf-warning)]",
  critical: "border-crt-critical text-crt-critical focus-visible:outline-crt-critical [--rf-glow-color:var(--rf-critical)]",
};

const ACTIVATION_KEYS = new Set([" ", "Enter"]);

function createHoldGestureHandlers(startHold: () => void, releaseHold: () => void) {
  return {
    onPointerDown: (event: PointerEvent<HTMLButtonElement>) => {
      if (event.button !== 0) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      startHold();
    },
    onPointerUp: releaseHold,
    onPointerCancel: releaseHold,
    onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => {
      if (!ACTIVATION_KEYS.has(event.key)) return;
      event.preventDefault();
      if (!event.repeat) startHold();
    },
    onKeyUp: (event: KeyboardEvent<HTMLButtonElement>) => {
      if (ACTIVATION_KEYS.has(event.key)) releaseHold();
    },
    onBlur: releaseHold,
    onContextMenu: (event: MouseEvent<HTMLButtonElement>) => event.preventDefault(),
  };
}

/** A press-and-hold button for irreversible actions. A stepped fill shows progress; releasing early cancels. */
export function HoldToConfirmButton({
  onConfirm,
  holdDurationMilliseconds = 1500,
  tone = "critical",
  size = "md",
  steps = 16,
  className,
  children,
  ...props
}: HoldToConfirmButtonProps) {
  const fillRef = useRef<HTMLSpanElement>(null);
  const hintId = useId();
  const { startHold, releaseHold } = useHoldToConfirm(fillRef, { holdDurationMilliseconds, steps, onConfirm });
  const gestureHandlers = createHoldGestureHandlers(startHold, releaseHold);

  return (
    <button
      type="button"
      aria-describedby={hintId}
      className={cn(
        buttonBaseClassName,
        buttonSizeClassNames[size],
        "relative touch-none overflow-hidden bg-transparent glow-text",
        toneClassNames[tone],
        className,
      )}
      {...gestureHandlers}
      {...props}
    >
      {children}
      <span
        ref={fillRef}
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center bg-current [clip-path:inset(0_100%_0_0)]"
      >
        <span className="text-crt-background">{children}</span>
      </span>
      <span id={hintId} className="sr-only">
        Press and hold for {holdDurationMilliseconds / 1000} seconds to confirm
      </span>
    </button>
  );
}
