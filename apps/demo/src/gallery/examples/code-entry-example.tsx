import { CodeEntry, Label } from "@michal.dabrowski/retrofuturism-ui";
import { useState } from "react";

const LAUNCH_CODE = "424242";

export default function CodeEntryExample() {
  const [code, setCode] = useState("");
  const [verdict, setVerdict] = useState<"pending" | "accepted" | "rejected">("pending");

  const changeCode = (nextCode: string) => {
    setCode(nextCode);
    setVerdict("pending");
  };

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor="launch-code">Launch code (try {LAUNCH_CODE})</Label>
      <CodeEntry
        id="launch-code"
        value={code}
        onValueChange={changeCode}
        onComplete={(completedCode) => setVerdict(completedCode === LAUNCH_CODE ? "accepted" : "rejected")}
        invalid={verdict === "rejected"}
        masked
      />
      <p role="status" className="font-crt text-xs uppercase tracking-widest text-crt-primary-muted">
        {verdict === "pending" ? "Awaiting code" : `Code ${verdict}`}
      </p>
    </div>
  );
}
