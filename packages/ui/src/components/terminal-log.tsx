import { forwardRef, useCallback, useRef, type HTMLAttributes, type ReactNode } from "react";
import { useIsomorphicLayoutEffect } from "../hooks/use-isomorphic-layout-effect";
import { useMergedRefs } from "../hooks/use-merged-refs";
import { cn } from "../lib/class-names";
import { BlinkingCursor } from "./blinking-cursor";

export type LogLevel = "info" | "success" | "warning" | "error";

export interface TerminalLogEntry {
  id: string | number;
  timestamp: Date | number | string;
  message: ReactNode;
  level?: LogLevel;
}

const LOG_LEVEL_PRESENTATION: Record<LogLevel, { tag: string; className: string }> = {
  info: { tag: "INFO", className: "text-crt-primary-muted" },
  success: { tag: " OK ", className: "text-crt-primary glow-text" },
  warning: { tag: "WARN", className: "text-crt-warning glow-text" },
  error: { tag: "FAIL", className: "text-crt-critical glow-text" },
};

const STICK_TO_BOTTOM_TOLERANCE_PX = 24;

export function formatLogTimestamp(timestamp: TerminalLogEntry["timestamp"]): string {
  if (typeof timestamp === "string") return timestamp;
  return new Date(timestamp).toLocaleTimeString("en-GB", { hour12: false });
}

function useStickToBottom(contentVersion: unknown, isEnabled: boolean) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isPinnedToBottomRef = useRef(true);

  const handleScroll = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const distanceFromBottom = container.scrollHeight - container.scrollTop - container.clientHeight;
    isPinnedToBottomRef.current = distanceFromBottom <= STICK_TO_BOTTOM_TOLERANCE_PX;
  }, []);

  useIsomorphicLayoutEffect(() => {
    const container = containerRef.current;
    if (container && isEnabled && isPinnedToBottomRef.current) container.scrollTop = container.scrollHeight;
  }, [contentVersion, isEnabled]);

  return { containerRef, handleScroll };
}

export interface TerminalLogProps extends HTMLAttributes<HTMLDivElement> {
  entries: readonly TerminalLogEntry[];
  /** Keeps the newest entry in view unless the operator has scrolled up. */
  autoScroll?: boolean;
  showCursor?: boolean;
  prompt?: ReactNode;
  formatTimestamp?: (timestamp: TerminalLogEntry["timestamp"]) => string;
}

export const TerminalLog = forwardRef<HTMLDivElement, TerminalLogProps>(function TerminalLog(
  { entries, autoScroll = true, showCursor = true, prompt = ">", formatTimestamp = formatLogTimestamp, className, ...props },
  forwardedRef,
) {
  const { containerRef, handleScroll } = useStickToBottom(entries, autoScroll);
  const mergedRef = useMergedRefs(forwardedRef, containerRef);

  return (
    <div
      ref={mergedRef}
      role="log"
      aria-live="polite"
      tabIndex={0}
      onScroll={handleScroll}
      className={cn(
        "scrollbar-crt h-64 overflow-y-auto border border-crt-dim bg-crt-background p-3 font-crt text-xs leading-relaxed text-crt-primary",
        "outline-hidden focus-visible:border-crt-primary",
        className,
      )}
      {...props}
    >
      <ol className="flex flex-col gap-0.5">
        {entries.map((entry) => (
          <TerminalLogLine key={entry.id} entry={entry} formatTimestamp={formatTimestamp} />
        ))}
      </ol>
      {showCursor && (
        <div aria-hidden="true" className="mt-1 flex items-center gap-2">
          <span className="text-crt-primary-muted">{prompt}</span>
          <BlinkingCursor />
        </div>
      )}
    </div>
  );
});

interface TerminalLogLineProps {
  entry: TerminalLogEntry;
  formatTimestamp: (timestamp: TerminalLogEntry["timestamp"]) => string;
}

function TerminalLogLine({ entry, formatTimestamp }: TerminalLogLineProps) {
  const presentation = LOG_LEVEL_PRESENTATION[entry.level ?? "info"];
  return (
    <li className="grid grid-cols-[auto_auto_1fr] gap-x-3 motion-safe:animate-crt-line-in">
      <time className="tabular-nums text-crt-primary-muted/80">{formatTimestamp(entry.timestamp)}</time>
      <span className={cn("whitespace-pre font-semibold", presentation.className)}>[{presentation.tag}]</span>
      <span className="min-w-0 break-words">{entry.message}</span>
    </li>
  );
}
