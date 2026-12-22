import { Button, SignalLoss, StatusList, StatusRow } from "@michal.dabrowski/retrofuturism-ui";
import { useState } from "react";

export default function SignalLossExample() {
  const [isFeedLost, setIsFeedLost] = useState(true);

  return (
    <div className="flex max-w-md flex-col gap-3">
      <SignalLoss active={isFeedLost} detail="Rerouting via relay 2" className="border border-crt-dim">
        <StatusList className="p-4">
          <StatusRow label="Camera" value="Hull port" />
          <StatusRow label="Bitrate" value="2.4 Mb/s" />
          <StatusRow label="Latency" value="1.28 s" />
        </StatusList>
      </SignalLoss>
      <Button size="sm" variant="outline" className="self-start" onClick={() => setIsFeedLost((isLost) => !isLost)}>
        {isFeedLost ? "Restore feed" : "Drop feed"}
      </Button>
    </div>
  );
}
