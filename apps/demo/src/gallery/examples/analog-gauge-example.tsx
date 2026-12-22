import { AnalogGauge, Button } from "@michal.dabrowski/retrofuturism-ui";
import { useState } from "react";

export default function AnalogGaugeExample() {
  const [pressure, setPressure] = useState(42);
  const randomizePressure = () => setPressure(Math.round(Math.random() * 100));

  return (
    <div className="flex flex-wrap items-end gap-8">
      <AnalogGauge
        label="Cabin pressure"
        value={pressure}
        warningThreshold={70}
        criticalThreshold={90}
        formatValue={(value) => `${value} kPa`}
      />
      <AnalogGauge label="Fuel" value={18} warningThreshold={30} criticalThreshold={15} alertWhen="below" className="w-36" />
      <Button size="sm" variant="outline" onClick={randomizePressure}>
        Kick needle
      </Button>
    </div>
  );
}
