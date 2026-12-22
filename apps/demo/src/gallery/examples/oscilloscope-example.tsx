import { Button, Oscilloscope, OSCILLOSCOPE_WAVEFORMS, type OscilloscopeWaveformName } from "@michal.dabrowski/retrofuturism-ui";
import { useState } from "react";

const WAVEFORM_NAMES = Object.keys(OSCILLOSCOPE_WAVEFORMS) as OscilloscopeWaveformName[];

export default function OscilloscopeExample() {
  const [waveform, setWaveform] = useState<OscilloscopeWaveformName>("heartbeat");

  return (
    <div className="flex max-w-xl flex-col gap-3">
      <Oscilloscope label={`Channel A, ${waveform} wave`} waveform={waveform} className="h-48" />
      <div className="flex flex-wrap gap-2">
        {WAVEFORM_NAMES.map((name) => (
          <Button key={name} size="sm" variant={name === waveform ? "default" : "outline"} onClick={() => setWaveform(name)}>
            {name}
          </Button>
        ))}
      </div>
    </div>
  );
}
