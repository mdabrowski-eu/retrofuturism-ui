import { describe, expect, it } from "vitest";
import { sanitizeCode } from "./code-sanitizer";
import {
  buildCommandSections,
  DEFAULT_COMMAND_GROUP,
  RECENT_COMMANDS_HEADING,
  rememberRecentCommand,
  SEARCH_RESULTS_HEADING,
} from "./command-sections";
import { rankByFuzzyMatch, scoreFuzzyMatch } from "./fuzzy-match";
import { parseRgbColor } from "./static-noise";

describe("fuzzy matching", () => {
  it("matches in-order subsequences only", () => {
    expect(scoreFuzzyMatch("abt", "Abort launch")).not.toBeNull();
    expect(scoreFuzzyMatch("tba", "Abort launch")).toBeNull();
  });

  it("prefers consecutive and word-start matches", () => {
    const wordStartScore = scoreFuzzyMatch("al", "Abort launch") ?? 0;
    const scatteredScore = scoreFuzzyMatch("al", "Radar calibration") ?? 0;
    expect(wordStartScore).toBeGreaterThan(scatteredScore);
  });

  it("ranks best first, matches keywords, and keeps ties stable", () => {
    const commands = [
      { label: "Theme: amber", keywords: [] },
      { label: "Reboot", keywords: ["restart"] },
      { label: "Theme: phosphor", keywords: [] },
    ];
    const getTexts = (command: (typeof commands)[number]) => [command.label, ...command.keywords];
    expect(rankByFuzzyMatch(commands, "theme", getTexts).map(({ label }) => label)).toEqual(["Theme: amber", "Theme: phosphor"]);
    expect(rankByFuzzyMatch(commands, "restart", getTexts).map(({ label }) => label)).toEqual(["Reboot"]);
  });
});

describe("command sections", () => {
  const commands = [
    { id: "abort", label: "Abort launch", group: "Flight" },
    { id: "arm", label: "Arm engines", group: "Flight" },
    { id: "amber", label: "Amber theme", group: "Display" },
    { id: "help", label: "Help" },
  ];

  it("moves recent commands out of their groups into a leading section", () => {
    const sections = buildCommandSections(commands, "", ["help", "arm"]);
    expect(sections.map(({ heading }) => heading)).toEqual([RECENT_COMMANDS_HEADING, "Flight", "Display"]);
    expect(sections[0]?.commands.map(({ id }) => id)).toEqual(["help", "arm"]);
    expect(sections[1]?.commands.map(({ id }) => id)).toEqual(["abort"]);
  });

  it("puts ungrouped commands under the default heading", () => {
    expect(buildCommandSections(commands, "", []).at(-1)?.heading).toBe(DEFAULT_COMMAND_GROUP);
  });

  it("returns one ranked results section while searching, or none", () => {
    expect(buildCommandSections(commands, "arm", [])[0]?.heading).toBe(SEARCH_RESULTS_HEADING);
    expect(buildCommandSections(commands, "zzz", [])).toEqual([]);
  });

  it("remembers recent commands most-recent-first without duplicates", () => {
    expect(rememberRecentCommand(["a", "b", "c"], "c", 3)).toEqual(["c", "a", "b"]);
    expect(rememberRecentCommand(["a", "b", "c"], "d", 3)).toEqual(["d", "a", "b"]);
  });
});

describe("sanitizeCode", () => {
  it("strips separators from pasted codes, uppercases and truncates", () => {
    expect(sanitizeCode("12-34 56 78", "numeric", 6)).toBe("123456");
    expect(sanitizeCode("ab-9z", "alphanumeric", 6)).toBe("AB9Z");
    expect(sanitizeCode("ab12", "numeric", 6)).toBe("12");
  });
});

describe("parseRgbColor", () => {
  it("reads comma and space separated computed colours, with a white fallback", () => {
    expect(parseRgbColor("rgb(51, 255, 102)")).toEqual([51, 255, 102]);
    expect(parseRgbColor("rgba(255 176 0 / 0.5)")).toEqual([255, 176, 0]);
    expect(parseRgbColor("oklch(0.8 0.1 120)")).toEqual([255, 255, 255]);
  });
});
