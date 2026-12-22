import type { SignalTone } from "./signal-tone";

export interface MeterThresholds {
  warningThreshold?: number;
  criticalThreshold?: number;
  /** Whether readings `above` or `below` the thresholds are dangerous. */
  alertWhen?: "above" | "below";
}

export function resolveThresholdTone(value: number, thresholds: MeterThresholds): SignalTone {
  const isBreached = (threshold: number | undefined) =>
    threshold !== undefined && (thresholds.alertWhen === "below" ? value <= threshold : value >= threshold);
  if (isBreached(thresholds.criticalThreshold)) return "critical";
  if (isBreached(thresholds.warningThreshold)) return "warning";
  return "nominal";
}

export interface AlertZone {
  tone: Extract<SignalTone, "warning" | "critical">;
  from: number;
  to: number;
}

function zonesAbove(min: number, max: number, warning?: number, critical?: number): AlertZone[] {
  const zones: AlertZone[] = [];
  if (warning !== undefined) zones.push({ tone: "warning", from: warning, to: critical ?? max });
  if (critical !== undefined) zones.push({ tone: "critical", from: critical, to: max });
  return zones.filter((zone) => zone.from < zone.to && zone.from >= min);
}

function zonesBelow(min: number, max: number, warning?: number, critical?: number): AlertZone[] {
  const zones: AlertZone[] = [];
  if (warning !== undefined) zones.push({ tone: "warning", from: critical ?? min, to: warning });
  if (critical !== undefined) zones.push({ tone: "critical", from: min, to: critical });
  return zones.filter((zone) => zone.from < zone.to && zone.to <= max);
}

/** The value ranges a dial should paint in warning and critical colours. */
export function resolveAlertZones(min: number, max: number, thresholds: MeterThresholds): AlertZone[] {
  const { warningThreshold, criticalThreshold, alertWhen = "above" } = thresholds;
  return alertWhen === "above"
    ? zonesAbove(min, max, warningThreshold, criticalThreshold)
    : zonesBelow(min, max, warningThreshold, criticalThreshold);
}
