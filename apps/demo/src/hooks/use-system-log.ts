import type { LogLevel, TerminalLogEntry } from "@michal.dabrowski/retrofuturism-ui";
import { useCallback, useMemo, useRef, useState, type ReactNode } from "react";
import { INITIAL_LOG_MESSAGES } from "../data/log-messages";

const MAXIMUM_RETAINED_ENTRIES = 200;

export interface SystemLog {
  entries: TerminalLogEntry[];
  appendLogEntry: (level: LogLevel, message: ReactNode) => void;
  clearLog: () => void;
}

function createInitialEntries(): TerminalLogEntry[] {
  const now = Date.now();
  return INITIAL_LOG_MESSAGES.map(([level, message], index) => ({
    id: `initial-${index}`,
    level,
    message,
    timestamp: now - (INITIAL_LOG_MESSAGES.length - index) * 4000,
  }));
}

export function useSystemLog(): SystemLog {
  const [entries, setEntries] = useState(createInitialEntries);
  const nextEntryIdRef = useRef(0);

  const appendLogEntry = useCallback((level: LogLevel, message: ReactNode) => {
    const entry = { id: nextEntryIdRef.current++, level, message, timestamp: Date.now() };
    setEntries((currentEntries) => [...currentEntries, entry].slice(-MAXIMUM_RETAINED_ENTRIES));
  }, []);

  const clearLog = useCallback(() => setEntries([]), []);

  return useMemo(() => ({ entries, appendLogEntry, clearLog }), [entries, appendLogEntry, clearLog]);
}
