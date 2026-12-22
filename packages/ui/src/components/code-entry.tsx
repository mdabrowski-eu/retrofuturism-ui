import {
  forwardRef,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type InputHTMLAttributes,
} from "react";
import { useControllableState } from "../hooks/use-controllable-state";
import { cn } from "../lib/class-names";
import { sanitizeCode, type CodeEntryCharacterSet } from "../lib/code-sanitizer";
import { gsap } from "../lib/gsap";
import { prefersReducedMotion } from "../lib/reduced-motion";
import { BlinkingCursor } from "./blinking-cursor";

export type { CodeEntryCharacterSet };

export interface CodeEntryProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange" | "maxLength" | "type"> {
  length?: number;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Called once every cell is filled. */
  onComplete?: (value: string) => void;
  characterSet?: CodeEntryCharacterSet;
  /** Shows a block instead of each character. */
  masked?: boolean;
  /** Turns the cells critical and shakes them whenever it becomes `true`. */
  invalid?: boolean;
  wrapperClassName?: string;
}

function useShakeOnInvalid(isInvalid: boolean) {
  const shakeTargetRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!isInvalid || !shakeTargetRef.current || prefersReducedMotion()) return;
    const tween = gsap.to(shakeTargetRef.current, { keyframes: { x: [0, -7, 7, -5, 5, -2, 0] }, duration: 0.4, ease: "none" });
    return () => void tween.kill();
  }, [isInvalid]);
  return shakeTargetRef;
}

function useFocusTracking(onFocus?: (event: FocusEvent<HTMLInputElement>) => void, onBlur?: (event: FocusEvent<HTMLInputElement>) => void) {
  const [isFocused, setIsFocused] = useState(false);
  const focusHandlers = {
    onFocus: (event: FocusEvent<HTMLInputElement>) => {
      setIsFocused(true);
      onFocus?.(event);
    },
    onBlur: (event: FocusEvent<HTMLInputElement>) => {
      setIsFocused(false);
      onBlur?.(event);
    },
  };
  return { isFocused, focusHandlers };
}

interface CodeCellProps {
  character: string | undefined;
  isActive: boolean;
  masked: boolean;
  invalid: boolean;
}

function CodeCell({ character, isActive, masked, invalid }: CodeCellProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-10 items-center justify-center border bg-crt-background text-lg font-semibold tabular-nums glow-text",
        invalid ? "border-crt-critical text-crt-critical" : "border-crt-dim text-crt-primary",
        isActive && !invalid && "border-crt-primary glow-box",
      )}
    >
      {character !== undefined && (masked ? "■" : character)}
      {character === undefined && isActive && <BlinkingCursor />}
    </span>
  );
}

/** Segmented entry for authorisation codes and one-time passwords. Paste and autofill work natively. */
export const CodeEntry = forwardRef<HTMLInputElement, CodeEntryProps>(function CodeEntry(
  {
    length = 6,
    value,
    defaultValue = "",
    onValueChange,
    onComplete,
    characterSet = "numeric",
    masked = false,
    invalid = false,
    wrapperClassName,
    className,
    onFocus,
    onBlur,
    ...props
  },
  ref,
) {
  const [code, setCode] = useControllableState({ value, defaultValue, onChange: onValueChange });
  const { isFocused, focusHandlers } = useFocusTracking(onFocus, onBlur);
  const shakeTargetRef = useShakeOnInvalid(invalid);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextCode = sanitizeCode(event.target.value, characterSet, length);
    setCode(nextCode);
    if (nextCode.length === length && code.length < length) onComplete?.(nextCode);
  };

  return (
    <div ref={shakeTargetRef} className={cn("relative inline-flex w-fit gap-2 font-crt", wrapperClassName)}>
      {Array.from({ length }, (_, index) => (
        <CodeCell key={index} character={code[index]} isActive={isFocused && index === Math.min(code.length, length - 1)} masked={masked} invalid={invalid} />
      ))}
      <input
        ref={ref}
        type={masked ? "password" : "text"}
        inputMode={characterSet === "numeric" ? "numeric" : "text"}
        autoComplete="one-time-code"
        value={code}
        aria-invalid={invalid || undefined}
        onChange={handleChange}
        {...focusHandlers}
        className={cn("absolute inset-0 cursor-text text-base opacity-0", className)}
        {...props}
      />
    </div>
  );
});
