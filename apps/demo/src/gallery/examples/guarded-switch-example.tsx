import { GuardedSwitch } from "@michal.dabrowski/retrofuturism-ui";
import { useState } from "react";

export default function GuardedSwitchExample() {
  const [isIgnitionArmed, setIsIgnitionArmed] = useState(false);

  return (
    <div className="flex flex-col gap-3">
      <GuardedSwitch label="Main engine ignition" checked={isIgnitionArmed} onCheckedChange={setIsIgnitionArmed} />
      <p className="font-crt text-xs uppercase tracking-widest text-crt-primary-muted">
        Ignition: {isIgnitionArmed ? "armed" : "safe"}
      </p>
    </div>
  );
}
