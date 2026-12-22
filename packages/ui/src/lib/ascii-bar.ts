import { clamp } from "./range";

export interface AsciiBarGlyphs {
  filled: string;
  empty: string;
}

export const DEFAULT_ASCII_BAR_GLYPHS: AsciiBarGlyphs = { filled: "#", empty: "." };

/** "[#####.....]" for a 0..1 ratio. Rounds down so the bar only reads full at 100%. */
export function renderDeterminateBar(ratio: number, width: number, glyphs: AsciiBarGlyphs = DEFAULT_ASCII_BAR_GLYPHS): string {
  const filledCount = Math.floor(clamp(ratio, 0, 1) * width);
  return `[${glyphs.filled.repeat(filledCount)}${glyphs.empty.repeat(width - filledCount)}]`;
}

/** Number of distinct positions a block of `blockWidth` takes bouncing across `width` and back. */
export function countBounceFrames(width: number, blockWidth: number): number {
  const travel = Math.max(width - blockWidth, 0);
  return Math.max(travel * 2, 1);
}

/** "[..###.....]": a block bouncing left-to-right and back, for work of unknown length. */
export function renderIndeterminateBar(
  frameIndex: number,
  width: number,
  blockWidth: number,
  glyphs: AsciiBarGlyphs = DEFAULT_ASCII_BAR_GLYPHS,
): string {
  const clampedBlockWidth = Math.min(blockWidth, width);
  const travel = width - clampedBlockWidth;
  const cyclePosition = frameIndex % countBounceFrames(width, clampedBlockWidth);
  const offset = cyclePosition <= travel ? cyclePosition : travel * 2 - cyclePosition;
  const trailing = width - offset - clampedBlockWidth;
  return `[${glyphs.empty.repeat(offset)}${glyphs.filled.repeat(clampedBlockWidth)}${glyphs.empty.repeat(trailing)}]`;
}

export function formatPercentage(ratio: number): string {
  return `${Math.floor(clamp(ratio, 0, 1) * 100)}%`.padStart(4, " ");
}
