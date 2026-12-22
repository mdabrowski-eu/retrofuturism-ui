import { Button, SplitFlapDisplay } from "@michal.dabrowski/retrofuturism-ui";
import { useState } from "react";

const DEPARTURES = ["LUNA 09:45", "MARS 11:20", "TITAN DELAYED", "EUROPA 14:05"];

export default function SplitFlapDisplayExample() {
  const [departureIndex, setDepartureIndex] = useState(0);
  const showNextDeparture = () => setDepartureIndex((index) => (index + 1) % DEPARTURES.length);

  return (
    <div className="flex flex-col items-start gap-4">
      <SplitFlapDisplay text={DEPARTURES[departureIndex] ?? ""} length={13} className="text-2xl" />
      <Button size="sm" variant="outline" onClick={showNextDeparture}>
        Next departure
      </Button>
    </div>
  );
}
