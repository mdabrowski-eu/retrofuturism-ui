import { Alert, AlertDescription, AlertTitle } from "@michal.dabrowski/retrofuturism-ui";

export default function AlertExample() {
  return (
    <div className="grid gap-3">
      <Alert tone="info">
        <AlertTitle>Course updated</AlertTitle>
        <AlertDescription>New heading transmitted to the helm.</AlertDescription>
      </Alert>
      <Alert tone="warning" hazard>
        <AlertTitle>Radiation belt ahead</AlertTitle>
        <AlertDescription>Shielding at 80%. Recommend crew shelter.</AlertDescription>
      </Alert>
      <Alert tone="critical">
        <AlertTitle>Hull breach</AlertTitle>
        <AlertDescription>Section D is losing pressure.</AlertDescription>
      </Alert>
    </div>
  );
}
