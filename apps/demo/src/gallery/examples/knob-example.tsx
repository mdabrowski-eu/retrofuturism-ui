import { Knob } from "@michal.dabrowski/retrofuturism-ui";
import { useState } from "react";

export default function KnobExample() {
  const [gain, setGain] = useState(35);

  return (
    <div className="flex flex-wrap items-start gap-8">
      <Knob label="Gain" value={gain} onValueChange={setGain} formatValue={(value) => `${value} dB`} />
      <Knob label="Trim" defaultValue={0.5} min={0} max={1} step={0.05} formatValue={(value) => value.toFixed(2)} />
      <Knob label="Locked" defaultValue={70} disabled />
    </div>
  );
}
