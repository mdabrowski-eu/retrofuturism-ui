import { resolveThresholdTone, Ticker, type SignalTone } from "@michal.dabrowski/retrofuturism-ui";
import type { HTMLAttributes } from "react";
import { CHANNEL_CODES } from "../data/telemetry-channel-codes";
import { findReading, type TelemetryReading } from "../hooks/use-telemetry-feed";

const STATIC_HEADLINES = [
  "Kestrel-7 holding high orbit over Titan",
  "Relay station Erebus: next contact window 04:12 MET",
  "Solar wind 412 km/s, no flare activity expected",
  "Docking bay 2 cleared for the Prospector supply run",
];

const HEADLINE_TONE_CLASS_NAMES: Record<SignalTone, string | undefined> = {
  nominal: undefined,
  muted: undefined,
  warning: "text-crt-warning",
  critical: "text-crt-critical",
};

function describeReactor(readings: readonly TelemetryReading[]) {
  const reactor = findReading(readings, CHANNEL_CODES.reactorCoreTemperature);
  if (!reactor) return null;
  const tone = resolveThresholdTone(reactor.value, reactor.channel.thresholds);
  return <span className={HEADLINE_TONE_CLASS_NAMES[tone]}>Reactor core {Math.round(reactor.value)} K</span>;
}

interface MissionNewsTickerProps extends HTMLAttributes<HTMLDivElement> {
  readings: readonly TelemetryReading[];
}

export function MissionNewsTicker({ readings, ...props }: MissionNewsTickerProps) {
  return <Ticker {...props} label="Mission news" items={[describeReactor(readings), ...STATIC_HEADLINES]} pixelsPerSecond={55} />;
}
