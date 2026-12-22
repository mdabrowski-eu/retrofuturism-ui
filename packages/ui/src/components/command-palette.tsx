import { useId, useState, type KeyboardEvent } from "react";
import { useControllableState } from "../hooks/use-controllable-state";
import { useGlobalHotkey } from "../hooks/use-global-hotkey";
import { buildCommandSections, rememberRecentCommand } from "../lib/command-sections";
import { CommandPaletteResults, commandOptionId, type CommandPaletteCommand } from "./command-palette-results";
import { Dialog, DialogContent, DialogTitle } from "./dialog";
import { TerminalInput } from "./terminal-input";

export type { CommandPaletteCommand };

export interface CommandPaletteProps {
  commands: readonly CommandPaletteCommand[];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  /** Letter that toggles the palette together with Cmd/Ctrl. `null` disables the shortcut. */
  hotkey?: string | null;
  placeholder?: string;
  emptyMessage?: string;
  maximumRecentCommands?: number;
  /** Accessible dialog title. */
  title?: string;
}

interface PaletteKeyContext {
  flatCommands: CommandPaletteCommand[];
  activeIndex: number;
  setActiveIndex: (index: number) => void;
  setQuery: (query: string) => void;
  onRun: (command: CommandPaletteCommand) => void;
}

function wrapIndex(index: number, length: number): number {
  return length === 0 ? 0 : (index + length) % length;
}

function handlePaletteKeyDown(event: KeyboardEvent<HTMLInputElement>, context: PaletteKeyContext) {
  const { flatCommands, activeIndex, setActiveIndex, setQuery, onRun } = context;
  const activeCommand = flatCommands[activeIndex];
  switch (event.key) {
    case "ArrowDown":
    case "ArrowUp":
      event.preventDefault();
      setActiveIndex(wrapIndex(activeIndex + (event.key === "ArrowDown" ? 1 : -1), flatCommands.length));
      return;
    case "Tab":
      if (!activeCommand) return;
      event.preventDefault();
      setQuery(activeCommand.label);
      return;
    case "Enter":
      if (!activeCommand) return;
      event.preventDefault();
      onRun(activeCommand);
      return;
    default:
      return;
  }
}

interface PaletteBodyProps {
  commands: readonly CommandPaletteCommand[];
  recentIds: readonly string[];
  placeholder: string;
  emptyMessage: string;
  onRun: (command: CommandPaletteCommand) => void;
}

function PaletteBody({ commands, recentIds, placeholder, emptyMessage, onRun }: PaletteBodyProps) {
  const listId = useId();
  const [query, setQueryState] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const sections = buildCommandSections(commands, query, recentIds);
  const flatCommands = sections.flatMap((section) => section.commands);
  const activeCommand = flatCommands[activeIndex];
  const setQuery = (nextQuery: string) => {
    setQueryState(nextQuery);
    setActiveIndex(0);
  };

  return (
    <>
      <div className="border-b border-crt-dim p-3">
        <TerminalInput
          role="combobox"
          aria-label="Command"
          aria-expanded="true"
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={activeCommand ? commandOptionId(listId, activeCommand.id) : undefined}
          value={query}
          placeholder={placeholder}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => handlePaletteKeyDown(event, { flatCommands, activeIndex, setActiveIndex, setQuery, onRun })}
        />
      </div>
      <CommandPaletteResults
        listId={listId}
        sections={sections}
        flatCommands={flatCommands}
        activeIndex={activeIndex}
        emptyMessage={emptyMessage}
        onActiveIndexChange={setActiveIndex}
        onRun={onRun}
      />
      <p aria-hidden="true" className="border-t border-crt-dim px-3 py-1.5 text-[10px] uppercase tracking-widest text-crt-primary-muted">
        ↑↓ select · Tab complete · ↵ run · Esc close
      </p>
    </>
  );
}

/** A searchable command launcher (Cmd/Ctrl+K) with fuzzy matching, recent commands and Tab completion. */
export function CommandPalette({
  commands,
  open,
  defaultOpen = false,
  onOpenChange,
  hotkey = "k",
  placeholder = "Type a command",
  emptyMessage = "No matching command",
  maximumRecentCommands = 5,
  title = "Command palette",
}: CommandPaletteProps) {
  const [isOpen, setIsOpen] = useControllableState({ value: open, defaultValue: defaultOpen, onChange: onOpenChange });
  const [recentIds, setRecentIds] = useState<string[]>([]);
  useGlobalHotkey(hotkey, () => setIsOpen(!isOpen));

  const runCommand = (command: CommandPaletteCommand) => {
    setRecentIds((currentIds) => rememberRecentCommand(currentIds, command.id, maximumRecentCommands));
    setIsOpen(false);
    command.onSelect();
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent hideCloseButton aria-describedby={undefined} className="top-[15%] max-w-xl translate-y-0 gap-0 p-0">
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <PaletteBody commands={commands} recentIds={recentIds} placeholder={placeholder} emptyMessage={emptyMessage} onRun={runCommand} />
      </DialogContent>
    </Dialog>
  );
}
