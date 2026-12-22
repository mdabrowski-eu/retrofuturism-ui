import { AnalogGauge, Knob, Panel, PanelContent, PanelHeader, PanelTitle, SevenSegmentDisplay } from "@michal.dabrowski/retrofuturism-ui";
import { useState, type HTMLAttributes } from "react";
import type { TelemetryReading } from "../hooks/use-telemetry-feed";

const KILONEWTONS_PER_THROTTLE_PERCENT = 4.2;

interface ReactorPanelProps extends HTMLAttributes<HTMLElement> {
  coreTemperature: TelemetryReading | undefined;
}

export function ReactorPanel({ coreTemperature, ...props }: ReactorPanelProps) {
  const [throttlePercent, setThrottlePercent] = useState(35);
  const thrustKilonewtons = throttlePercent * KILONEWTONS_PER_THROTTLE_PERCENT;

  return (
    <Panel {...props}>
      <PanelHeader tag="PWR-06">
        <PanelTitle>Reactor &amp; drive</PanelTitle>
      </PanelHeader>
      <PanelContent className="flex flex-wrap items-end justify-around gap-6">
        {coreTemperature && (
          <AnalogGauge
            label="Core temp"
            value={coreTemperature.value}
            min={coreTemperature.channel.profile.min}
            max={coreTemperature.channel.profile.max}
            {...coreTemperature.channel.thresholds}
            formatValue={(kelvin) => `${Math.round(kelvin)} K`}
          />
        )}
        <div className="flex flex-col items-center gap-3">
          <SevenSegmentDisplay value={thrustKilonewtons.toFixed(1)} minimumDigits={4} className="text-3xl" aria-label={`Thrust ${thrustKilonewtons.toFixed(1)} kilonewtons`} />
          <Knob label="Throttle" value={throttlePercent} onValueChange={setThrottlePercent} step={5} formatValue={(percent) => `${percent}%`} />
        </div>
      </PanelContent>
    </Panel>
  );
}
