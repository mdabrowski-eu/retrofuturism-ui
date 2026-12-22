import { Checkbox, Label } from "@michal.dabrowski/retrofuturism-ui";
import { useState } from "react";

export default function CheckboxExample() {
  const [isArmed, setIsArmed] = useState(true);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <Checkbox id="armed" checked={isArmed} onCheckedChange={(state) => setIsArmed(state === true)} />
        <Label htmlFor="armed">Thrusters armed</Label>
      </div>
      <div className="flex items-center gap-3">
        <Checkbox id="partial" checked="indeterminate" />
        <Label htmlFor="partial">Partial selection</Label>
      </div>
      <div className="flex items-center gap-3">
        <Checkbox id="locked" disabled />
        <Label htmlFor="locked">Locked</Label>
      </div>
    </div>
  );
}
