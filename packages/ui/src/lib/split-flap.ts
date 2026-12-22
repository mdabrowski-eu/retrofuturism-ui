export const SPLIT_FLAP_CHARACTERS = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.-:/";

/** Uppercases, swaps unsupported characters for blanks and pads/truncates to `cellCount`. */
export function normalizeSplitFlapText(text: string, cellCount: number, characterSet: string): string[] {
  const normalizedCharacters = Array.from(text.toUpperCase(), (character) =>
    characterSet.includes(character) ? character : " ",
  );
  return Array.from({ length: cellCount }, (_, index) => normalizedCharacters[index] ?? " ");
}

/** Flaps only turn forward, so going from "B" to "A" wraps all the way round the drum. */
export function countFlapSteps(fromCharacter: string, toCharacter: string, characterSet: string): number {
  const fromIndex = Math.max(characterSet.indexOf(fromCharacter), 0);
  const toIndex = Math.max(characterSet.indexOf(toCharacter), 0);
  return (toIndex - fromIndex + characterSet.length) % characterSet.length;
}

export function characterAfterSteps(fromCharacter: string, steps: number, characterSet: string): string {
  const fromIndex = Math.max(characterSet.indexOf(fromCharacter), 0);
  return characterSet.charAt((fromIndex + steps) % characterSet.length);
}
