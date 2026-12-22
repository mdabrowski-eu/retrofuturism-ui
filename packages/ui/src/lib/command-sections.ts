import { rankByFuzzyMatch } from "./fuzzy-match";

export interface SearchableCommand {
  id: string;
  label: string;
  group?: string;
  keywords?: readonly string[];
}

export interface CommandSection<Command extends SearchableCommand> {
  heading: string;
  commands: Command[];
}

export const DEFAULT_COMMAND_GROUP = "Commands";
export const RECENT_COMMANDS_HEADING = "Recent";
export const SEARCH_RESULTS_HEADING = "Results";

export function rememberRecentCommand(recentIds: readonly string[], commandId: string, maximumCount: number): string[] {
  return [commandId, ...recentIds.filter((id) => id !== commandId)].slice(0, maximumCount);
}

function groupCommands<Command extends SearchableCommand>(commands: readonly Command[]): CommandSection<Command>[] {
  const sectionsByHeading = new Map<string, Command[]>();
  for (const command of commands) {
    const heading = command.group ?? DEFAULT_COMMAND_GROUP;
    sectionsByHeading.set(heading, [...(sectionsByHeading.get(heading) ?? []), command]);
  }
  return [...sectionsByHeading].map(([heading, groupedCommands]) => ({ heading, commands: groupedCommands }));
}

function browseSections<Command extends SearchableCommand>(commands: readonly Command[], recentIds: readonly string[]) {
  const recentCommands = recentIds
    .map((id) => commands.find((command) => command.id === id))
    .filter((command): command is Command => command !== undefined);
  const recentIdSet = new Set(recentCommands.map(({ id }) => id));
  const groupedSections = groupCommands(commands.filter(({ id }) => !recentIdSet.has(id)));
  return recentCommands.length > 0 ? [{ heading: RECENT_COMMANDS_HEADING, commands: recentCommands }, ...groupedSections] : groupedSections;
}

/** With an empty query: recent commands first, then every group. Otherwise one ranked result list. */
export function buildCommandSections<Command extends SearchableCommand>(
  commands: readonly Command[],
  query: string,
  recentIds: readonly string[],
): CommandSection<Command>[] {
  if (query.trim() === "") return browseSections(commands, recentIds);
  const rankedCommands = rankByFuzzyMatch(commands, query, (command) => [command.label, ...(command.keywords ?? [])]);
  return rankedCommands.length > 0 ? [{ heading: SEARCH_RESULTS_HEADING, commands: rankedCommands }] : [];
}
