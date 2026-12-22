export type AnnunciatorState = "off" | "nominal" | "warning" | "critical";

export interface Annunciator {
  id: string;
  label: string;
  state: AnnunciatorState;
}

/** Maps an annunciator id to the alarm state that was acknowledged for it. */
export type Acknowledgements = ReadonlyMap<string, AnnunciatorState>;

export function isAlarmState(state: AnnunciatorState): boolean {
  return state === "warning" || state === "critical";
}

/** An escalation (warning → critical) counts as a new, unacknowledged alarm. */
export function isUnacknowledgedAlarm(annunciator: Annunciator, acknowledgements: Acknowledgements): boolean {
  return isAlarmState(annunciator.state) && acknowledgements.get(annunciator.id) !== annunciator.state;
}

export function acknowledgeAlarms(
  acknowledgements: Acknowledgements,
  annunciatorsToAcknowledge: readonly Annunciator[],
): Acknowledgements {
  const nextAcknowledgements = new Map(acknowledgements);
  for (const annunciator of annunciatorsToAcknowledge) {
    if (isAlarmState(annunciator.state)) nextAcknowledgements.set(annunciator.id, annunciator.state);
  }
  return nextAcknowledgements;
}

/** Forgets acknowledgements of alarms that have cleared, so a recurring fault flashes again. */
export function pruneClearedAcknowledgements(
  acknowledgements: Acknowledgements,
  annunciators: readonly Annunciator[],
): Acknowledgements {
  const alarmingIds = new Set(annunciators.filter((annunciator) => isAlarmState(annunciator.state)).map(({ id }) => id));
  const keptEntries = [...acknowledgements].filter(([id]) => alarmingIds.has(id));
  return keptEntries.length === acknowledgements.size ? acknowledgements : new Map(keptEntries);
}

export function mostSevereUnacknowledgedState(
  annunciators: readonly Annunciator[],
  acknowledgements: Acknowledgements,
): AnnunciatorState | undefined {
  const unacknowledgedStates = annunciators
    .filter((annunciator) => isUnacknowledgedAlarm(annunciator, acknowledgements))
    .map(({ state }) => state);
  if (unacknowledgedStates.includes("critical")) return "critical";
  return unacknowledgedStates.includes("warning") ? "warning" : undefined;
}
