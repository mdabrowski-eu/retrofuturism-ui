import { SevenSegmentDisplay } from "@michal.dabrowski/retrofuturism-ui";
import { useEffect, useState } from "react";

function formatCountdown(totalSeconds: number): string {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

export default function SevenSegmentDisplayExample() {
  const [secondsToLaunch, setSecondsToLaunch] = useState(600);

  useEffect(() => {
    const intervalId = window.setInterval(() => setSecondsToLaunch((seconds) => (seconds > 0 ? seconds - 1 : 600)), 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div className="flex flex-wrap items-center gap-8 text-5xl">
      <SevenSegmentDisplay value={formatCountdown(secondsToLaunch)} aria-label="Time to launch" />
      <SevenSegmentDisplay value="-12.5" minimumDigits={5} tone="warning" className="text-3xl" />
      <SevenSegmentDisplay value="Err" tone="critical" className="text-3xl" />
    </div>
  );
}
