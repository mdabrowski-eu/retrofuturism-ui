import { Button, CommandPalette, useTheme, useToast, type CommandPaletteCommand } from "@michal.dabrowski/retrofuturism-ui";
import { useState } from "react";

function useExampleCommands(): CommandPaletteCommand[] {
  const { setTheme } = useTheme();
  const { showToast } = useToast();
  const announce = (title: string) => () => showToast({ title });

  return [
    { id: "abort", label: "Abort launch", group: "Flight", shortcut: "Ctrl+A", onSelect: announce("Launch aborted") },
    { id: "arm", label: "Arm thrusters", group: "Flight", keywords: ["engines", "rcs"], onSelect: announce("Thrusters armed") },
    { id: "phosphor", label: "Phosphor theme", group: "Display", onSelect: () => setTheme("phosphor") },
    { id: "amber", label: "Amber theme", group: "Display", onSelect: () => setTheme("amber") },
    { id: "diagnostics", label: "Run diagnostics", keywords: ["test", "self-check"], onSelect: announce("All systems nominal") },
  ];
}

export default function CommandPaletteExample() {
  const [isOpen, setIsOpen] = useState(false);
  const commands = useExampleCommands();

  return (
    <div className="flex items-center gap-4">
      <Button variant="outline" onClick={() => setIsOpen(true)}>
        Open palette
      </Button>
      <span className="font-crt text-xs uppercase tracking-widest text-crt-primary-muted">or press Ctrl/⌘ + K</span>
      <CommandPalette commands={commands} open={isOpen} onOpenChange={setIsOpen} />
    </div>
  );
}
