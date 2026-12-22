import { Button, SegmentedBar } from "@michal.dabrowski/retrofuturism-ui";
import { useState } from "react";

export default function SegmentedBarExample() {
  const [oxygenPercent, setOxygenPercent] = useState(72);
  const changeOxygen = (delta: number) => setOxygenPercent((value) => Math.min(100, Math.max(0, value + delta)));

  return (
    <div className="flex flex-wrap items-end gap-8">
      <div className="flex w-72 flex-col gap-3">
        <SegmentedBar
          label="O2 reserve"
          value={oxygenPercent}
          warningThreshold={40}
          criticalThreshold={20}
          alertWhen="below"
        />
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => changeOxygen(-10)}>
            −10
          </Button>
          <Button size="sm" variant="outline" onClick={() => changeOxygen(10)}>
            +10
          </Button>
        </div>
      </div>
      <SegmentedBar label="Core" value={88} segments={10} orientation="vertical" warningThreshold={85} />
    </div>
  );
}
