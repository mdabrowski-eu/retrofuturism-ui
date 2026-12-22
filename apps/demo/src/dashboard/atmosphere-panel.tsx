import { Panel, PanelContent, PanelHeader, PanelTitle, SegmentedBar } from "@michal.dabrowski/retrofuturism-ui";
import type { HTMLAttributes } from "react";
import { useFluctuatingReading } from "../hooks/use-fluctuating-reading";

const FUEL_CELL_CHARGES: ReadonlyArray<{ cell: string; chargePercent: number }> = [
  { cell: "A", chargePercent: 92 },
  { cell: "B", chargePercent: 78 },
  { cell: "C", chargePercent: 61 },
  { cell: "D", chargePercent: 18 },
];

export function AtmospherePanel(props: HTMLAttributes<HTMLElement>) {
  return (
    <Panel {...props}>
      <PanelHeader tag="ENV-02">
        <PanelTitle>Atmospheric processor</PanelTitle>
      </PanelHeader>
      <PanelContent className="flex flex-col gap-4">
        <AtmosphericGauges />
        <FuelCellGauges />
      </PanelContent>
    </Panel>
  );
}

function AtmosphericGauges() {
  const oxygenPercent = useFluctuatingReading({ baseline: 20.4, variance: 1.1, min: 15, max: 23 });
  const carbonDioxidePpm = useFluctuatingReading({ baseline: 1600, variance: 700, min: 400, max: 5000 });
  const pressureKilopascal = useFluctuatingReading({ baseline: 101.3, variance: 1.5, min: 80, max: 120 });

  return (
    <div className="flex flex-col gap-3">
      <SegmentedBar
        label="O2 partial"
        value={oxygenPercent}
        max={25}
        warningThreshold={19.5}
        criticalThreshold={18}
        alertWhen="below"
        formatValue={(reading) => `${reading.toFixed(1)}%`}
      />
      <SegmentedBar
        label="CO2"
        value={carbonDioxidePpm}
        max={5000}
        warningThreshold={2000}
        criticalThreshold={4000}
        formatValue={(reading) => `${Math.round(reading)} ppm`}
      />
      <SegmentedBar
        label="Cabin pressure"
        value={pressureKilopascal}
        max={120}
        formatValue={(reading) => `${reading.toFixed(1)} kPa`}
      />
    </div>
  );
}

function FuelCellGauges() {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[11px] uppercase tracking-widest text-crt-primary-muted">Fuel cells</span>
      <div className="flex justify-between gap-3 px-2">
        {FUEL_CELL_CHARGES.map(({ cell, chargePercent }) => (
          <SegmentedBar
            key={cell}
            label={cell}
            aria-label={`Fuel cell ${cell}`}
            value={chargePercent}
            segments={12}
            orientation="vertical"
            warningThreshold={40}
            criticalThreshold={20}
            alertWhen="below"
          />
        ))}
      </div>
    </div>
  );
}
