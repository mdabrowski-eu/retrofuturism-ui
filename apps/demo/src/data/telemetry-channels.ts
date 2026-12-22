import type { MeterThresholds } from "@michal.dabrowski/retrofuturism-ui";
import type { FluctuationProfile } from "../hooks/use-fluctuating-reading";

export interface TelemetryChannel {
  code: string;
  subsystem: string;
  unit: string;
  fractionDigits: number;
  profile: FluctuationProfile;
  thresholds: MeterThresholds;
}

export const TELEMETRY_CHANNELS: TelemetryChannel[] = [
  {
    code: "CH-01",
    subsystem: "Reactor core temp",
    unit: "K",
    fractionDigits: 0,
    profile: { baseline: 612, variance: 40, min: 400, max: 900 },
    thresholds: { warningThreshold: 640, criticalThreshold: 700 },
  },
  {
    code: "CH-02",
    subsystem: "Coolant flow",
    unit: "L/s",
    fractionDigits: 1,
    profile: { baseline: 48.2, variance: 4, min: 0, max: 80 },
    thresholds: { warningThreshold: 44, criticalThreshold: 38, alertWhen: "below" },
  },
  {
    code: "CH-03",
    subsystem: "Main bus voltage",
    unit: "kV",
    fractionDigits: 2,
    profile: { baseline: 11.4, variance: 0.3, min: 9, max: 13 },
    thresholds: { warningThreshold: 11.0, criticalThreshold: 10.5, alertWhen: "below" },
  },
  {
    code: "CH-04",
    subsystem: "Hull stress",
    unit: "MPa",
    fractionDigits: 1,
    profile: { baseline: 182, variance: 12, min: 0, max: 320 },
    thresholds: { warningThreshold: 200, criticalThreshold: 260 },
  },
  {
    code: "CH-05",
    subsystem: "Antenna gain",
    unit: "dBi",
    fractionDigits: 1,
    profile: { baseline: 31.5, variance: 3, min: 0, max: 45 },
    thresholds: { warningThreshold: 30, criticalThreshold: 24, alertWhen: "below" },
  },
  {
    code: "CH-06",
    subsystem: "Cryo bay 3 temp",
    unit: "K",
    fractionDigits: 1,
    profile: { baseline: 96, variance: 4, min: 60, max: 140 },
    thresholds: { warningThreshold: 92, criticalThreshold: 95 },
  },
  {
    code: "CH-07",
    subsystem: "Thrust vector",
    unit: "deg",
    fractionDigits: 2,
    profile: { baseline: 0.12, variance: 0.08, min: -2, max: 2 },
    thresholds: {},
  },
  {
    code: "CH-08",
    subsystem: "Gyro drift",
    unit: "arcsec",
    fractionDigits: 2,
    profile: { baseline: 0.8, variance: 0.3, min: 0, max: 5 },
    thresholds: { warningThreshold: 1.5, criticalThreshold: 3 },
  },
];
