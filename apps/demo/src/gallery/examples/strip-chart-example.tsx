import { Sparkline, StripChart } from "@michal.dabrowski/retrofuturism-ui";
import { useEffect, useState } from "react";

function nextReading(previous: number): number {
  return Math.min(100, Math.max(0, previous + (Math.random() - 0.48) * 12));
}

function useLiveReadings(initialReading: number, maximumCount: number) {
  const [readings, setReadings] = useState([initialReading]);
  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setReadings((current) => [...current, nextReading(current.at(-1) ?? initialReading)].slice(-maximumCount));
    }, 400);
    return () => window.clearInterval(intervalId);
  }, [initialReading, maximumCount]);
  return readings;
}

export default function StripChartExample() {
  const coreTemperatures = useLiveReadings(55, 60);

  return (
    <div className="flex max-w-xl flex-col gap-4">
      <StripChart
        label="Core temp"
        values={coreTemperatures}
        min={0}
        max={100}
        warningThreshold={70}
        criticalThreshold={85}
        formatValue={(value) => `${value.toFixed(1)}°C`}
      />
      <p className="flex items-center gap-3 font-crt text-xs uppercase tracking-widest text-crt-primary-muted">
        Inline trend
        <Sparkline values={coreTemperatures.slice(-20)} label="Core temperature, last 20 readings" />
      </p>
    </div>
  );
}
