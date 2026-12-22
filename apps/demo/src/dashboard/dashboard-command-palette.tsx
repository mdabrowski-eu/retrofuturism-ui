import {
  CommandPalette,
  RETRO_THEMES,
  useCRT,
  useTheme,
  type CommandPaletteCommand,
  type LogLevel,
} from "@michal.dabrowski/retrofuturism-ui";
import type { ReactNode } from "react";
import { PAGE_HREFS } from "../routing/use-hash-route";
import type { DashboardActions } from "./dashboard-menubar";

interface DashboardCommandPaletteProps {
  open: boolean;
  onOpenChange: (isOpen: boolean) => void;
  actions: DashboardActions;
  appendLogEntry: (level: LogLevel, message: ReactNode) => void;
}

function useDisplayCommands(): CommandPaletteCommand[] {
  const { setTheme } = useTheme();
  const { toggleEffect } = useCRT();
  const themeCommands = RETRO_THEMES.map((theme) => ({
    id: `theme-${theme}`,
    label: `Switch to ${theme} theme`,
    group: "Display",
    keywords: ["theme", "colour"],
    onSelect: () => setTheme(theme),
  }));
  return [
    ...themeCommands,
    { id: "toggle-scanlines", label: "Toggle scanlines", group: "Display", onSelect: () => toggleEffect("scanlines") },
    { id: "toggle-flicker", label: "Toggle flicker", group: "Display", onSelect: () => toggleEffect("flicker") },
  ];
}

function useConsoleCommands(actions: DashboardActions, appendLogEntry: DashboardCommandPaletteProps["appendLogEntry"]): CommandPaletteCommand[] {
  return [
    { id: "degauss", label: "Degauss monitor", group: "Console", keywords: ["wobble", "colour"], onSelect: actions.degauss },
    { id: "clear-log", label: "Wipe log buffer", group: "Console", keywords: ["clear"], onSelect: actions.clearLog },
    {
      id: "diagnostics",
      label: "Run self-diagnostics",
      group: "Console",
      keywords: ["test", "check"],
      onSelect: () => appendLogEntry("success", "Self-diagnostics passed: 214/214 checks"),
    },
    { id: "reference", label: "Open component reference", group: "Navigate", onSelect: () => void (window.location.hash = PAGE_HREFS.components) },
  ];
}

export function DashboardCommandPalette({ open, onOpenChange, actions, appendLogEntry }: DashboardCommandPaletteProps) {
  const commands = [...useConsoleCommands(actions, appendLogEntry), ...useDisplayCommands()];
  return <CommandPalette commands={commands} open={open} onOpenChange={onOpenChange} placeholder="Type a console command" />;
}
