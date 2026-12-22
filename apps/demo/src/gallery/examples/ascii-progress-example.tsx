import { AsciiProgress } from "@michal.dabrowski/retrofuturism-ui";
import { useEffect, useState } from "react";

export default function AsciiProgressExample() {
  const [uploadedPercent, setUploadedPercent] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => setUploadedPercent((percent) => (percent >= 100 ? 0 : percent + 4)), 300);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div className="flex flex-col gap-3">
      <AsciiProgress label="Uplink" value={uploadedPercent} />
      <AsciiProgress label="Seeking" />
      <AsciiProgress label="Shields" value={35} width={16} glyphs={{ filled: "█", empty: "░" }} />
    </div>
  );
}
