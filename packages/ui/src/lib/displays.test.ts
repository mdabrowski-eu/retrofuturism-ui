import { describe, expect, it } from "vitest";
import { countBounceFrames, formatPercentage, renderDeterminateBar, renderIndeterminateBar } from "./ascii-bar";
import { formatHex, splitIntoRows, toPrintableCharacter } from "./hex-format";
import { parseSevenSegmentText, segmentsForCharacter } from "./seven-segment";
import { characterAfterSteps, countFlapSteps, normalizeSplitFlapText, SPLIT_FLAP_CHARACTERS } from "./split-flap";

describe("seven-segment parsing", () => {
  it("lights the right segments, case-insensitively where unambiguous", () => {
    expect([...segmentsForCharacter("1")]).toEqual(["b", "c"]);
    expect([...segmentsForCharacter("e")]).toEqual([...segmentsForCharacter("E")]);
    expect(segmentsForCharacter("%").size).toBe(0);
  });

  it("attaches a decimal point to the preceding digit", () => {
    const glyphs = parseSevenSegmentText("12.5");
    expect(glyphs).toHaveLength(3);
    expect(glyphs[1]).toMatchObject({ kind: "digit", character: "2", hasDecimalPoint: true });
  });

  it("gives a leading decimal point its own blank cell", () => {
    expect(parseSevenSegmentText(".5")[0]).toMatchObject({ kind: "digit", character: " ", hasDecimalPoint: true });
  });

  it("turns colons into separator cells and left-pads to the minimum digit count", () => {
    const glyphs = parseSevenSegmentText("1:05", 4);
    expect(glyphs.map((glyph) => (glyph.kind === "digit" ? glyph.character : ":"))).toEqual([" ", "1", ":", "0", "5"]);
  });
});

describe("split-flap drum", () => {
  it("uppercases, blanks unsupported characters and pads to the cell count", () => {
    expect(normalizeSplitFlapText("gate b?", 9, SPLIT_FLAP_CHARACTERS).join("")).toBe("GATE B   ");
  });

  it("only turns forward, wrapping around the drum", () => {
    expect(countFlapSteps("A", "C", SPLIT_FLAP_CHARACTERS)).toBe(2);
    expect(countFlapSteps("B", "A", SPLIT_FLAP_CHARACTERS)).toBe(SPLIT_FLAP_CHARACTERS.length - 1);
    expect(countFlapSteps("A", "A", SPLIT_FLAP_CHARACTERS)).toBe(0);
  });

  it("finds the character showing after a number of flips", () => {
    expect(characterAfterSteps("Y", 3, SPLIT_FLAP_CHARACTERS)).toBe("1");
    expect(characterAfterSteps("/", 1, SPLIT_FLAP_CHARACTERS)).toBe(" ");
  });
});

describe("hex formatting", () => {
  it("pads uppercase hex and replaces control characters", () => {
    expect(formatHex(255, 4)).toBe("00FF");
    expect(toPrintableCharacter(0x41)).toBe("A");
    expect(toPrintableCharacter(0x0a)).toBe(".");
  });

  it("splits data into addressed rows with a short final row", () => {
    const rows = splitIntoRows(20, 8, 0x1000);
    expect(rows.map(({ address }) => address)).toEqual([0x1000, 0x1008, 0x1010]);
    expect(rows[2]?.byteOffsets).toEqual([16, 17, 18, 19]);
  });
});

describe("ASCII progress bar", () => {
  it("fills proportionally and only reads full at 100%", () => {
    expect(renderDeterminateBar(0.5, 10)).toBe("[#####.....]");
    expect(renderDeterminateBar(0.99, 10)).toBe("[#########.]");
    expect(renderDeterminateBar(2, 4)).toBe("[####]");
  });

  it("bounces a block from edge to edge and back", () => {
    const frameCount = countBounceFrames(6, 2);
    const frames = Array.from({ length: frameCount }, (_, frameIndex) => renderIndeterminateBar(frameIndex, 6, 2));
    expect(frameCount).toBe(8);
    expect(frames[0]).toBe("[##....]");
    expect(frames[4]).toBe("[....##]");
    expect(frames[7]).toBe("[.##...]");
    expect(renderIndeterminateBar(frameCount, 6, 2)).toBe(frames[0]);
  });

  it("right-aligns the percentage label", () => {
    expect(formatPercentage(0.052)).toBe("  5%");
    expect(formatPercentage(1)).toBe("100%");
  });
});
