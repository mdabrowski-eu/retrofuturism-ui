import { describe, expect, it } from "vitest";
import { describeArc, polarToCartesian } from "./polar";
import { clamp, normalizeToRange, snapToStep, wrapToUnitInterval } from "./range";

describe("range helpers", () => {
  it("clamps into the inclusive range", () => {
    expect(clamp(-5, 0, 10)).toBe(0);
    expect(clamp(15, 0, 10)).toBe(10);
    expect(clamp(4, 0, 10)).toBe(4);
  });

  it("normalizes to 0..1 and guards an empty range", () => {
    expect(normalizeToRange(25, 0, 100)).toBe(0.25);
    expect(normalizeToRange(150, 0, 100)).toBe(1);
    expect(normalizeToRange(5, 5, 5)).toBe(0);
  });

  it("snaps to the nearest step without floating point drift", () => {
    expect(snapToStep(0.30000000000000004, 0, 1, 0.1)).toBe(0.3);
    expect(snapToStep(47, 0, 100, 5)).toBe(45);
    expect(snapToStep(48, 0, 100, 5)).toBe(50);
    expect(snapToStep(130, 0, 100, 5)).toBe(100);
  });

  it("wraps negative and large values into 0..1", () => {
    expect(wrapToUnitInterval(1.25)).toBeCloseTo(0.25);
    expect(wrapToUnitInterval(-0.25)).toBeCloseTo(0.75);
  });
});

describe("polar geometry", () => {
  const center = { x: 50, y: 50 };

  it("measures angles clockwise from 12 o'clock", () => {
    const top = polarToCartesian(center, 10, 0);
    const right = polarToCartesian(center, 10, 90);
    expect(top.x).toBeCloseTo(50);
    expect(top.y).toBeCloseTo(40);
    expect(right.x).toBeCloseTo(60);
    expect(right.y).toBeCloseTo(50);
  });

  it("sets the large-arc flag only for sweeps over 180 degrees", () => {
    expect(describeArc(center, 10, -120, 120)).toContain(" 0 1 1 ");
    expect(describeArc(center, 10, 0, 90)).toContain(" 0 0 1 ");
  });
});
