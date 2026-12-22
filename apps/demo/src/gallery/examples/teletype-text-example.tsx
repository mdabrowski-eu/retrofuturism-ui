import { Button, TeletypeText } from "@michal.dabrowski/retrofuturism-ui";
import { useState } from "react";

const TRANSMISSIONS = [
  "INCOMING TRANSMISSION FROM KESTREL-7 ... ORBIT ESTABLISHED. AWAITING FURTHER INSTRUCTIONS.",
  "SOLAR STORM WARNING. SECURE ALL EXTERNAL ANTENNAS BY 0400 MISSION TIME.",
];

export default function TeletypeTextExample() {
  const [transmissionIndex, setTransmissionIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const receiveNext = () => {
    setIsComplete(false);
    setTransmissionIndex((index) => (index + 1) % TRANSMISSIONS.length);
  };

  return (
    <div className="flex max-w-xl flex-col items-start gap-4 font-crt text-sm text-crt-primary">
      <TeletypeText text={TRANSMISSIONS[transmissionIndex] ?? ""} onTypingComplete={() => setIsComplete(true)} />
      <Button size="sm" variant="outline" disabled={!isComplete} onClick={receiveNext}>
        Next transmission
      </Button>
    </div>
  );
}
