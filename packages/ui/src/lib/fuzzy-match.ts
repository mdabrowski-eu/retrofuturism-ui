const WORD_SEPARATOR = /[\s\-_/.:]/;
const CONSECUTIVE_MATCH_BONUS = 3;
const WORD_START_BONUS = 2;
const LENGTH_PENALTY_PER_CHARACTER = 0.01;

function scoreCharacterMatch(text: string, matchIndex: number, previousMatchIndex: number): number {
  let score = 1;
  if (matchIndex === previousMatchIndex + 1) score += CONSECUTIVE_MATCH_BONUS;
  if (matchIndex === 0 || WORD_SEPARATOR.test(text.charAt(matchIndex - 1))) score += WORD_START_BONUS;
  return score;
}

/**
 * Scores `candidate` against `query` as an in-order subsequence match, rewarding consecutive
 * characters and word starts. Returns `null` when the query does not match at all.
 */
export function scoreFuzzyMatch(query: string, candidate: string): number | null {
  const queryCharacters = Array.from(query.toLowerCase()).filter((character) => character.trim() !== "");
  const text = candidate.toLowerCase();
  let score = 0;
  let searchFromIndex = 0;
  let previousMatchIndex = -2;
  for (const character of queryCharacters) {
    const matchIndex = text.indexOf(character, searchFromIndex);
    if (matchIndex === -1) return null;
    score += scoreCharacterMatch(text, matchIndex, previousMatchIndex);
    previousMatchIndex = matchIndex;
    searchFromIndex = matchIndex + 1;
  }
  return score - text.length * LENGTH_PENALTY_PER_CHARACTER;
}

/** Keeps matching items, best first; ties keep their original order. */
export function rankByFuzzyMatch<Item>(items: readonly Item[], query: string, getSearchTexts: (item: Item) => readonly string[]): Item[] {
  return items
    .map((item, originalIndex) => {
      const scores = getSearchTexts(item).map((text) => scoreFuzzyMatch(query, text)).filter((score) => score !== null);
      return { item, originalIndex, bestScore: scores.length > 0 ? Math.max(...scores) : null };
    })
    .filter((entry) => entry.bestScore !== null)
    .sort((first, second) => (second.bestScore ?? 0) - (first.bestScore ?? 0) || first.originalIndex - second.originalIndex)
    .map(({ item }) => item);
}
