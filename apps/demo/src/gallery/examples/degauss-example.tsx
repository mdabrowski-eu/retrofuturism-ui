import { Button, CRTFrame, SegmentedBar, useDegauss } from "@michal.dabrowski/retrofuturism-ui";

export default function DegaussExample() {
  const { targetRef, degauss } = useDegauss();

  return (
    <div className="flex flex-wrap items-end gap-6">
      <CRTFrame className="w-80">
        <div ref={targetRef} className="p-4">
          <SegmentedBar label="Field strength" value={64} />
        </div>
      </CRTFrame>
      <Button variant="outline" onClick={degauss}>
        Degauss
      </Button>
    </div>
  );
}
