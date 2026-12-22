import { BootSequence, Button, StatusList, StatusRow } from "@michal.dabrowski/retrofuturism-ui";
import { useState } from "react";

const BOOT_LINES = ["POWER-ON SELF TEST ...... OK", "LOADING CREW MANIFEST ... OK"];

export default function BootSequenceExample() {
  const [bootCount, setBootCount] = useState(0);

  return (
    <div className="flex flex-col items-start gap-3">
      <BootSequence key={bootCount} bootLines={BOOT_LINES} className="w-full max-w-md border border-crt-dim p-4">
        <StatusList>
          <StatusRow data-boot-item="" label="Reactor" value="Online" />
          <StatusRow data-boot-item="" label="Navigation" value="Online" />
          <StatusRow data-boot-item="" label="Comms" value="Online" />
        </StatusList>
      </BootSequence>
      <Button size="sm" variant="outline" onClick={() => setBootCount((count) => count + 1)}>
        Reboot
      </Button>
    </div>
  );
}
