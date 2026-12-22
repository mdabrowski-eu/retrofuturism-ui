import { Label, TerminalInput } from "@michal.dabrowski/retrofuturism-ui";
import { useState } from "react";

export default function TerminalInputExample() {
  const [command, setCommand] = useState("");

  return (
    <div className="flex max-w-md flex-col gap-1.5">
      <Label htmlFor="terminal-command">Command (focus to see the block cursor)</Label>
      <TerminalInput
        id="terminal-command"
        prompt="ORACLE>"
        value={command}
        onChange={(event) => setCommand(event.target.value)}
        placeholder="type a command"
      />
    </div>
  );
}
