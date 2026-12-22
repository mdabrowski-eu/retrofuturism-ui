import { useState } from "react";
import { useInterval } from "./use-interval";

export interface FluctuationProfile {
  baseline: number;
  variance: number;
  min: number;
  max: number;
}

const BASELINE_PULL = 0.15;

export function nextFluctuatingValue(currentValue: number, profile: FluctuationProfile): number {
  const randomStep = (Math.random() - 0.5) * profile.variance;
  const pullTowardsBaseline = (profile.baseline - currentValue) * BASELINE_PULL;
  return Math.min(profile.max, Math.max(profile.min, currentValue + randomStep + pullTowardsBaseline));
}

export function useFluctuatingReading(profile: FluctuationProfile, refreshIntervalMs = 1400): number {
  const [reading, setReading] = useState(profile.baseline);
  useInterval(() => setReading((currentValue) => nextFluctuatingValue(currentValue, profile)), refreshIntervalMs);
  return reading;
}
