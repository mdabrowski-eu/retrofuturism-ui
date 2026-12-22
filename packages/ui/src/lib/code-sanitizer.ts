export type CodeEntryCharacterSet = "numeric" | "alphanumeric";

const DISALLOWED_CHARACTERS: Record<CodeEntryCharacterSet, RegExp> = {
  numeric: /[^0-9]/g,
  alphanumeric: /[^A-Z0-9]/g,
};

/** Uppercases, strips characters outside the set (spaces, dashes from pasted codes) and truncates. */
export function sanitizeCode(rawValue: string, characterSet: CodeEntryCharacterSet, length: number): string {
  return rawValue.toUpperCase().replace(DISALLOWED_CHARACTERS[characterSet], "").slice(0, length);
}
