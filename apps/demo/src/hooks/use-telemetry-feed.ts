import { useState } from "react";
import { TELEMETRY_CHANNELS, type TelemetryChannel } from "../data/telemetry-channels";
import { nextFluctuatingValue } from "./use-fluctuating-reading";
import { useInterval } from "./use-interval";

export interface TelemetryReading {
  channel: TelemetryChannel;
  value: number;
  delta: number;
}

function createInitialReadings(): TelemetryReading[] {
  return TELEMETRY_CHANNELS.map((channel) => ({ channel, value: channel.profile.baseline, delta: 0 }));
}

function sampleReading(reading: TelemetryReading): TelemetryReading {
  const value = nextFluctuatingValue(reading.value, reading.channel.profile);
  return { ...reading, value, delta: value - reading.value };
}

export function useTelemetryFeed(refreshIntervalMs = 1200): TelemetryReading[] {
  const [readings, setReadings] = useState(createInitialReadings);
  useInterval(() => setReadings((currentReadings) => currentReadings.map(sampleReading)), refreshIntervalMs);
  return readings;
}
