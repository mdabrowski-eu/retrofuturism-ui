import { useEffect, useState } from "react";
import { useInterval } from "./use-interval";

export type CommsLinkState = "linked" | "lost" | "reacquiring";

const REACQUISITION_MS = 2600;
const MESSAGE_PAUSE_MS = 1800;
const VISIBLE_MESSAGE_COUNT = 5;

export function useCommsLink(): [CommsLinkState, (state: CommsLinkState) => void] {
  const [linkState, setLinkState] = useState<CommsLinkState>("linked");
  useEffect(() => {
    if (linkState !== "reacquiring") return;
    const timeoutId = window.setTimeout(() => setLinkState("linked"), REACQUISITION_MS);
    return () => window.clearTimeout(timeoutId);
  }, [linkState]);
  return [linkState, setLinkState];
}

export interface RelayTranscript {
  /** Message indices to display, oldest first; the last one is still being typed. */
  visibleMessageNumbers: number[];
  markLatestTyped: () => void;
}

export function useRelayTranscript(isLinked: boolean): RelayTranscript {
  const [deliveredCount, setDeliveredCount] = useState(1);
  const [isLatestTyped, setIsLatestTyped] = useState(false);
  useInterval(
    () => {
      setDeliveredCount((count) => count + 1);
      setIsLatestTyped(false);
    },
    isLinked && isLatestTyped ? MESSAGE_PAUSE_MS : null,
  );
  const firstVisible = Math.max(0, deliveredCount - VISIBLE_MESSAGE_COUNT);
  const visibleMessageNumbers = Array.from({ length: deliveredCount - firstVisible }, (_, offset) => firstVisible + offset);
  return { visibleMessageNumbers, markLatestTyped: () => setIsLatestTyped(true) };
}
