import type { LogLevel } from "@michal.dabrowski/retrofuturism-ui";
import type { ReactNode } from "react";
import { AMBIENT_LOG_MESSAGES } from "../data/log-messages";
import { useInterval } from "./use-interval";

const AMBIENT_FEED_INTERVAL_MS = 3200;

function pickAmbientMessage(): readonly [LogLevel, string] {
  const messageIndex = Math.floor(Math.random() * AMBIENT_LOG_MESSAGES.length);
  return AMBIENT_LOG_MESSAGES[messageIndex] ?? ["info", "Heartbeat"];
}

export function useAmbientLogFeed(appendLogEntry: (level: LogLevel, message: ReactNode) => void, isEnabled: boolean) {
  useInterval(
    () => {
      const [level, message] = pickAmbientMessage();
      appendLogEntry(level, message);
    },
    isEnabled ? AMBIENT_FEED_INTERVAL_MS : null,
  );
}
