import { useState } from "react";
import { TELEMETRY_CHANNELS, type TelemetryChannel } from "../data/telemetry-channels";
import { nextFluctuatingValue } from "./use-fluctuating-reading";
import { useInterval } from "./use-interval";

const RETAINED_SAMPLE_COUNT = 48;

export interface TelemetryReading {
  channel: TelemetryChannel;
  value: number;
  delta: number;
  /** Recent samples, oldest first; the last entry equals `value`. */
  history: number[];
}

function createInitialReadings(): TelemetryReading[] {
  return TELEMETRY_CHANNELS.map((channel) => ({
    channel,
    value: channel.profile.baseline,
    delta: 0,
    history: [channel.profile.baseline],
  }));
}

function sampleReading(reading: TelemetryReading): TelemetryReading {
  const value = nextFluctuatingValue(reading.value, reading.channel.profile);
  const history = [...reading.history, value].slice(-RETAINED_SAMPLE_COUNT);
  return { ...reading, value, delta: value - reading.value, history };
}

export function useTelemetryFeed(refreshIntervalMs = 1200): TelemetryReading[] {
  const [readings, setReadings] = useState(createInitialReadings);
  useInterval(() => setReadings((currentReadings) => currentReadings.map(sampleReading)), refreshIntervalMs);
  return readings;
}

export function findReading(readings: readonly TelemetryReading[], channelCode: string): TelemetryReading | undefined {
  return readings.find((reading) => reading.channel.code === channelCode);
}
