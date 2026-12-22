import { useEffect } from "react";
import { cn } from "../lib/class-names";
import type { CommandSection, SearchableCommand } from "../lib/command-sections";

export interface CommandPaletteCommand extends SearchableCommand {
  /** Hint shown on the right, e.g. "⌘S". Display only; bind the key yourself. */
  shortcut?: string;
  onSelect: () => void;
}

export function commandOptionId(listId: string, commandId: string): string {
  return `${listId}-option-${commandId}`;
}

interface CommandOptionProps {
  command: CommandPaletteCommand;
  optionId: string;
  isActive: boolean;
  onActivate: () => void;
  onRun: () => void;
}

function CommandOption({ command, optionId, isActive, onActivate, onRun }: CommandOptionProps) {
  return (
    <li
      id={optionId}
      role="option"
      aria-selected={isActive}
      onMouseMove={onActivate}
      onClick={onRun}
      className={cn(
        "flex cursor-pointer items-center justify-between gap-3 px-3 py-1.5 text-xs uppercase tracking-wider",
        isActive ? "bg-crt-primary text-crt-background" : "text-crt-primary",
      )}
    >
      <span className="truncate">{command.label}</span>
      {command.shortcut && <kbd className="shrink-0 text-[10px] tracking-widest opacity-70">{command.shortcut}</kbd>}
    </li>
  );
}

interface CommandPaletteResultsProps {
  listId: string;
  sections: CommandSection<CommandPaletteCommand>[];
  flatCommands: CommandPaletteCommand[];
  activeIndex: number;
  emptyMessage: string;
  onActiveIndexChange: (index: number) => void;
  onRun: (command: CommandPaletteCommand) => void;
}

export function CommandPaletteResults({
  listId,
  sections,
  flatCommands,
  activeIndex,
  emptyMessage,
  onActiveIndexChange,
  onRun,
}: CommandPaletteResultsProps) {
  const activeCommand = flatCommands[activeIndex];
  useEffect(() => {
    if (activeCommand) document.getElementById(commandOptionId(listId, activeCommand.id))?.scrollIntoView({ block: "nearest" });
  }, [activeCommand, listId]);

  if (flatCommands.length === 0) {
    return <p role="status" className="px-3 py-6 text-center text-xs uppercase tracking-widest text-crt-primary-muted">{emptyMessage}</p>;
  }
  return (
    <ul id={listId} role="listbox" aria-label="Commands" className="scrollbar-crt max-h-80 overflow-y-auto p-1">
      {sections.map((section) => (
        <li key={section.heading} role="presentation">
          <div aria-hidden="true" className="px-3 pb-1 pt-2 text-[10px] uppercase tracking-[0.3em] text-crt-primary-muted">
            {section.heading}
          </div>
          <ul role="group" aria-label={section.heading}>
            {section.commands.map((command) => {
              const index = flatCommands.indexOf(command);
              return (
                <CommandOption
                  key={command.id}
                  command={command}
                  optionId={commandOptionId(listId, command.id)}
                  isActive={index === activeIndex}
                  onActivate={() => onActiveIndexChange(index)}
                  onRun={() => onRun(command)}
                />
              );
            })}
          </ul>
        </li>
      ))}
    </ul>
  );
}
