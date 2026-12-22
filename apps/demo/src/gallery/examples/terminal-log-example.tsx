import { Button, TerminalLog, type TerminalLogEntry } from "@michal.dabrowski/retrofuturism-ui";
import { useState } from "react";

const INITIAL_ENTRIES: TerminalLogEntry[] = [
  { id: 1, timestamp: Date.now() - 6000, level: "info", message: "Session opened" },
  { id: 2, timestamp: Date.now() - 3000, level: "success", message: "Life support synchronised" },
  { id: 3, timestamp: Date.now(), level: "warning", message: "Antenna 2 gain low" },
];

export default function TerminalLogExample() {
  const [entries, setEntries] = useState(INITIAL_ENTRIES);
  const appendEntry = () =>
    setEntries((current) => [
      ...current,
      { id: current.length + 1, timestamp: Date.now(), level: "error", message: "Regulator not responding" },
    ]);

  return (
    <div className="flex flex-col gap-3">
      <TerminalLog entries={entries} className="h-40" aria-label="Example log" />
      <Button size="sm" variant="outline" className="self-start" onClick={appendEntry}>
        Append entry
      </Button>
    </div>
  );
}
