import {
  forwardRef,
  useCallback,
  useRef,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
  type SyntheticEvent,
} from "react";
import { useMergedRefs } from "../hooks/use-merged-refs";
import { cn, fieldClassName } from "../lib/class-names";
import { BlinkingCursor } from "./blinking-cursor";

export interface TerminalInputProps extends InputHTMLAttributes<HTMLInputElement> {
  prompt?: ReactNode;
  wrapperClassName?: string;
}

interface CursorPosition {
  characterIndex: number;
  scrollOffset: number;
}

function readCursorPosition(input: HTMLInputElement): CursorPosition | null {
  const hasSelectedRange = input.selectionStart !== input.selectionEnd;
  if (hasSelectedRange) return null;
  return { characterIndex: input.selectionStart ?? input.value.length, scrollOffset: input.scrollLeft };
}

function useBlockCursorPosition() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [cursorPosition, setCursorPosition] = useState<CursorPosition | null>(null);
  const syncCursorPosition = useCallback(() => {
    const input = inputRef.current;
    setCursorPosition(input ? readCursorPosition(input) : null);
  }, []);
  const hideCursor = useCallback(() => setCursorPosition(null), []);
  return { inputRef, cursorPosition, syncCursorPosition, hideCursor };
}

function chainHandler<EventType extends SyntheticEvent>(
  externalHandler: ((event: EventType) => void) | undefined,
  internalHandler: () => void,
) {
  return (event: EventType) => {
    externalHandler?.(event);
    internalHandler();
  };
}

/** Monospace input with a prompt glyph and a blinking block cursor in place of the native caret. */
export const TerminalInput = forwardRef<HTMLInputElement, TerminalInputProps>(function TerminalInput(
  { prompt = ">", className, wrapperClassName, onFocus, onBlur, onSelect, onChange, onKeyUp, ...props },
  forwardedRef,
) {
  const { inputRef, cursorPosition, syncCursorPosition, hideCursor } = useBlockCursorPosition();
  const mergedRef = useMergedRefs(forwardedRef, inputRef);

  return (
    <div
      className={cn(
        fieldClassName,
        "flex h-9 items-center gap-2 focus-within:border-crt-primary focus-within:glow-box",
        "has-[[aria-invalid=true]]:border-crt-critical has-[[aria-invalid=true]]:[--rf-glow-color:var(--rf-critical)]",
        wrapperClassName,
      )}
    >
      <span aria-hidden="true" className="shrink-0 opacity-60">
        {prompt}
      </span>
      <div className="relative min-w-0 flex-1">
        <input
          ref={mergedRef}
          className={cn("w-full bg-transparent tracking-normal caret-transparent outline-hidden", className)}
          onFocus={chainHandler(onFocus, syncCursorPosition)}
          onBlur={chainHandler(onBlur, hideCursor)}
          onSelect={chainHandler(onSelect, syncCursorPosition)}
          onChange={chainHandler(onChange, syncCursorPosition)}
          onKeyUp={chainHandler(onKeyUp, syncCursorPosition)}
          {...props}
        />
        {cursorPosition && (
          <BlinkingCursor
            className="pointer-events-none absolute top-1/2 -translate-y-1/2"
            style={{ left: `calc(${cursorPosition.characterIndex}ch - ${cursorPosition.scrollOffset}px)` }}
          />
        )}
      </div>
    </div>
  );
});
