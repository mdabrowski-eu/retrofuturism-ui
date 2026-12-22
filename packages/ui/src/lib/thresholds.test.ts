import { describe, expect, it } from "vitest";
import { resolveAlertZones, resolveThresholdTone } from "./thresholds";
import { buildTracePoints, resolveTraceBounds, thresholdToTraceY } from "./trace-points";

describe("resolveThresholdTone", () => {
  it("escalates as readings rise past the thresholds", () => {
    const thresholds = { warningThreshold: 70, criticalThreshold: 90 };
    expect(resolveThresholdTone(50, thresholds)).toBe("nominal");
    expect(resolveThresholdTone(70, thresholds)).toBe("warning");
    expect(resolveThresholdTone(95, thresholds)).toBe("critical");
  });

  it("escalates as readings fall when alerting below", () => {
    const thresholds = { warningThreshold: 30, criticalThreshold: 10, alertWhen: "below" as const };
    expect(resolveThresholdTone(50, thresholds)).toBe("nominal");
    expect(resolveThresholdTone(20, thresholds)).toBe("warning");
    expect(resolveThresholdTone(5, thresholds)).toBe("critical");
  });
});

describe("resolveAlertZones", () => {
  it("paints warning up to critical, then critical to the end of the dial", () => {
    expect(resolveAlertZones(0, 100, { warningThreshold: 70, criticalThreshold: 90 })).toEqual([
      { tone: "warning", from: 70, to: 90 },
      { tone: "critical", from: 90, to: 100 },
    ]);
  });

  it("mirrors the zones for low-is-bad readings", () => {
    expect(resolveAlertZones(0, 100, { warningThreshold: 30, criticalThreshold: 10, alertWhen: "below" })).toEqual([
      { tone: "warning", from: 10, to: 30 },
      { tone: "critical", from: 0, to: 10 },
    ]);
  });

  it("drops zones that fall outside the dial", () => {
    expect(resolveAlertZones(0, 100, { criticalThreshold: 120 })).toEqual([]);
  });
});

describe("trace points", () => {
  it("derives bounds from the data unless given, falling back for empty data", () => {
    expect(resolveTraceBounds([3, 9, 6], {})).toEqual({ min: 3, max: 9 });
    expect(resolveTraceBounds([3, 9, 6], { min: 0 })).toEqual({ min: 0, max: 9 });
    expect(resolveTraceBounds([], {})).toEqual({ min: 0, max: 1 });
  });

  it("right-aligns the newest values and inverts the y axis", () => {
    expect(buildTracePoints([0, 50, 100], 5, { min: 0, max: 100 })).toBe("2,100 3,50 4,0");
  });

  it("keeps only the last `capacity` values", () => {
    expect(buildTracePoints([10, 20, 30, 40], 2, { min: 0, max: 100 })).toBe("0,70 1,60");
  });

  it("maps a threshold onto the same y axis", () => {
    expect(thresholdToTraceY(75, { min: 0, max: 100 })).toBe(25);
  });
});
