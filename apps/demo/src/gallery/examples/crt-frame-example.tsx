import { BlinkingCursor, CRTFrame } from "@michal.dabrowski/retrofuturism-ui";

export default function CRTFrameExample() {
  return (
    <CRTFrame label="Helios-Kane // Model 9" scanlines vignette className="max-w-md">
      <div className="flex flex-col gap-1 p-4 text-xs uppercase tracking-wider glow-text">
        <p>Auxiliary display online</p>
        <p>
          Awaiting input <BlinkingCursor />
        </p>
      </div>
    </CRTFrame>
  );
}
