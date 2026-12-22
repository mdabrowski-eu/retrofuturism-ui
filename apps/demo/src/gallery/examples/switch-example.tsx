import { Label, Switch } from "@michal.dabrowski/retrofuturism-ui";
import { useState } from "react";

export default function SwitchExample() {
  const [isAutopilotEngaged, setIsAutopilotEngaged] = useState(true);

  return (
    <div className="flex items-center gap-3">
      <Switch id="autopilot" checked={isAutopilotEngaged} onCheckedChange={setIsAutopilotEngaged} />
      <Label htmlFor="autopilot">Autopilot {isAutopilotEngaged ? "engaged" : "disengaged"}</Label>
    </div>
  );
}
