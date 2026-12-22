export type SegmentName = "a" | "b" | "c" | "d" | "e" | "f" | "g";

export const SEGMENT_NAMES: readonly SegmentName[] = ["a", "b", "c", "d", "e", "f", "g"];

/** Lit segments per character: a top, b upper right, c lower right, d bottom, e lower left, f upper left, g middle. */
const CHARACTER_SEGMENTS: Readonly<Record<string, string>> = {
  "0": "abcdef", "1": "bc", "2": "abdeg", "3": "abcdg", "4": "bcfg",
  "5": "acdfg", "6": "acdefg", "7": "abc", "8": "abcdefg", "9": "abcdfg",
  A: "abcefg", b: "cdefg", C: "adef", c: "deg", d: "bcdeg", E: "adefg", F: "aefg",
  G: "acdef", H: "bcefg", h: "cefg", I: "ef", J: "bcde", L: "def", n: "ceg", o: "cdeg",
  P: "abefg", r: "eg", S: "acdfg", t: "defg", U: "bcdef", u: "cde", y: "bcdfg",
  "-": "g", _: "d", "°": "abfg", " ": "",
};

export interface SevenSegmentDigit {
  kind: "digit";
  character: string;
  segments: ReadonlySet<SegmentName>;
  hasDecimalPoint: boolean;
}

export type SevenSegmentGlyph = SevenSegmentDigit | { kind: "colon" };

export function segmentsForCharacter(character: string): ReadonlySet<SegmentName> {
  const pattern =
    CHARACTER_SEGMENTS[character] ?? CHARACTER_SEGMENTS[character.toUpperCase()] ?? CHARACTER_SEGMENTS[character.toLowerCase()] ?? "";
  return new Set(Array.from(pattern) as SegmentName[]);
}

function createDigitGlyph(character: string): SevenSegmentDigit {
  return { kind: "digit", character, segments: segmentsForCharacter(character), hasDecimalPoint: false };
}

function attachDecimalPoint(glyphs: SevenSegmentGlyph[]) {
  const previousGlyph = glyphs.at(-1);
  if (previousGlyph?.kind === "digit" && !previousGlyph.hasDecimalPoint) {
    glyphs[glyphs.length - 1] = { ...previousGlyph, hasDecimalPoint: true };
  } else {
    glyphs.push({ ...createDigitGlyph(" "), hasDecimalPoint: true });
  }
}

function padToMinimumDigits(glyphs: SevenSegmentGlyph[], minimumDigits: number): SevenSegmentGlyph[] {
  const digitCount = glyphs.filter((glyph) => glyph.kind === "digit").length;
  const padding = Array.from({ length: Math.max(minimumDigits - digitCount, 0) }, () => createDigitGlyph(" "));
  return [...padding, ...glyphs];
}

/** Splits text into display cells. A "." joins the previous digit as its decimal point; ":" becomes a colon cell. */
export function parseSevenSegmentText(text: string, minimumDigits = 0): SevenSegmentGlyph[] {
  const glyphs: SevenSegmentGlyph[] = [];
  for (const character of text) {
    if (character === ".") attachDecimalPoint(glyphs);
    else if (character === ":") glyphs.push({ kind: "colon" });
    else glyphs.push(createDigitGlyph(character));
  }
  return padToMinimumDigits(glyphs, minimumDigits);
}
