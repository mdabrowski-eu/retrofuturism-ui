import { Button, TerminalWindow } from "@michal.dabrowski/retrofuturism-ui";
import { useState } from "react";

export default function TerminalWindowExample() {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) {
    return (
      <Button size="sm" variant="outline" onClick={() => setIsOpen(true)}>
        Reopen window
      </Button>
    );
  }

  return (
    <div className="flex flex-wrap items-start gap-10 pt-3">
      <TerminalWindow
        title="Navigation"
        draggable
        onClose={() => setIsOpen(false)}
        footer="F1 Help · F10 Menu"
        className="w-72"
      >
        Drag the title bar, or focus [↕] and use the arrow keys.
      </TerminalWindow>
      <TerminalWindow title="Reactor" border="single" tone="critical" className="w-60">
        Containment field unstable.
      </TerminalWindow>
    </div>
  );
}
