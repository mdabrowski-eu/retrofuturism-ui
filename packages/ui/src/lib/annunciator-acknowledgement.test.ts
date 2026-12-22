import { describe, expect, it } from "vitest";
import {
  acknowledgeAlarms,
  isUnacknowledgedAlarm,
  mostSevereUnacknowledgedState,
  pruneClearedAcknowledgements,
  type Acknowledgements,
  type Annunciator,
} from "./annunciator-acknowledgement";

const hydraulics: Annunciator = { id: "hydraulics", label: "HYD", state: "warning" };
const fuel: Annunciator = { id: "fuel", label: "FUEL", state: "critical" };
const doors: Annunciator = { id: "doors", label: "DOORS", state: "nominal" };
const none: Acknowledgements = new Map();

describe("annunciator acknowledgement", () => {
  it("treats warnings and criticals as alarms until acknowledged", () => {
    expect(isUnacknowledgedAlarm(hydraulics, none)).toBe(true);
    expect(isUnacknowledgedAlarm(doors, none)).toBe(false);
    expect(isUnacknowledgedAlarm(hydraulics, acknowledgeAlarms(none, [hydraulics]))).toBe(false);
  });

  it("re-alarms when an acknowledged warning escalates to critical", () => {
    const acknowledged = acknowledgeAlarms(none, [hydraulics]);
    expect(isUnacknowledgedAlarm({ ...hydraulics, state: "critical" }, acknowledged)).toBe(true);
  });

  it("never records acknowledgements for non-alarm lamps", () => {
    expect(acknowledgeAlarms(none, [doors]).size).toBe(0);
  });

  it("forgets cleared alarms so a recurrence flashes again", () => {
    const acknowledged = acknowledgeAlarms(none, [hydraulics, fuel]);
    const pruned = pruneClearedAcknowledgements(acknowledged, [{ ...hydraulics, state: "nominal" }, fuel]);
    expect([...pruned.keys()]).toEqual(["fuel"]);
  });

  it("returns the same map when nothing was pruned", () => {
    const acknowledged = acknowledgeAlarms(none, [fuel]);
    expect(pruneClearedAcknowledgements(acknowledged, [fuel, doors])).toBe(acknowledged);
  });

  it("reports the most severe outstanding alarm for the master caution", () => {
    expect(mostSevereUnacknowledgedState([hydraulics, fuel, doors], none)).toBe("critical");
    expect(mostSevereUnacknowledgedState([hydraulics, fuel], acknowledgeAlarms(none, [fuel]))).toBe("warning");
    expect(mostSevereUnacknowledgedState([doors], none)).toBeUndefined();
  });
});
