import { Button, CipherText } from "@michal.dabrowski/retrofuturism-ui";
import { useState } from "react";

export default function CipherTextExample() {
  const [replayCount, setReplayCount] = useState(0);

  return (
    <div className="flex flex-col items-start gap-3 text-sm uppercase tracking-widest">
      <CipherText key={replayCount} text="DECRYPTING TRANSMISSION" durationSeconds={1.5} />
      <CipherText text="HOVER TO SCRAMBLE" scrambleOn="hover" className="text-crt-warning" />
      <Button size="sm" variant="outline" onClick={() => setReplayCount((count) => count + 1)}>
        Replay
      </Button>
    </div>
  );
}
