import { Button, CRTFrame, CRTPowerScreen, TeletypeText } from "@michal.dabrowski/retrofuturism-ui";
import { useState } from "react";

export default function CRTPowerScreenExample() {
  const [isPowered, setIsPowered] = useState(true);

  return (
    <div className="flex flex-wrap items-end gap-6">
      <CRTFrame label="Model 7 monitor" className="w-80">
        <CRTPowerScreen powered={isPowered} className="h-40">
          <div className="p-4 font-crt text-sm">
            <TeletypeText text="READY." />
          </div>
        </CRTPowerScreen>
      </CRTFrame>
      <Button variant="outline" aria-pressed={isPowered} onClick={() => setIsPowered((powered) => !powered)}>
        Power {isPowered ? "off" : "on"}
      </Button>
    </div>
  );
}
