import {
  AsciiProgress,
  CodeEntry,
  GuardedSwitch,
  HoldToConfirmButton,
  Label,
  SevenSegmentDisplay,
  useToast,
  type LogLevel,
} from "@michal.dabrowski/retrofuturism-ui";
import { useId, useState, type ReactNode } from "react";
import { LAUNCH_AUTHORIZATION_CODE, useLaunchSequence, type LaunchSequence } from "../hooks/use-launch-sequence";
import { announceLaunchPhase } from "./launch-phase-announcements";

interface LaunchSequenceViewProps {
  appendLogEntry: (level: LogLevel, message: ReactNode) => void;
}

export function LaunchSequenceView({ appendLogEntry }: LaunchSequenceViewProps) {
  const { showToast } = useToast();
  const launchSequence = useLaunchSequence((phase) => {
    const announcement = announceLaunchPhase(phase);
    appendLogEntry(announcement.logLevel, announcement.message);
    showToast({ title: `Launch // ${phase}`, description: announcement.message, tone: announcement.toastTone });
  });

  return (
    <div className="grid gap-6 md:grid-cols-[1fr_auto]">
      <LaunchControls launchSequence={launchSequence} />
      <LaunchReadouts launchSequence={launchSequence} />
    </div>
  );
}

function LaunchControls({ launchSequence }: { launchSequence: LaunchSequence }) {
  const { phase, setArmed, ignite } = launchSequence;
  return (
    <ol className="flex flex-col gap-5">
      <LaunchStep number={1} title="Arm the sequence">
        <GuardedSwitch label="Master arm" checked={phase !== "safed"} onCheckedChange={setArmed} />
      </LaunchStep>
      <LaunchStep number={2} title={`Enter authorization code (${LAUNCH_AUTHORIZATION_CODE})`}>
        <AuthorizationCodeField key={phase === "safed" ? "safed" : "live"} launchSequence={launchSequence} />
      </LaunchStep>
      <LaunchStep number={3} title="Hold to ignite">
        <HoldToConfirmButton tone="critical" disabled={phase !== "authorized"} onConfirm={ignite}>
          Ignition
        </HoldToConfirmButton>
      </LaunchStep>
    </ol>
  );
}

function LaunchStep({ number, title, children }: { number: number; title: string; children: ReactNode }) {
  return (
    <li className="flex flex-col gap-2">
      <span className="text-xs uppercase tracking-[0.25em] text-crt-primary-muted">
        Step {number} // {title}
      </span>
      {children}
    </li>
  );
}

function AuthorizationCodeField({ launchSequence }: { launchSequence: LaunchSequence }) {
  const [code, setCode] = useState("");
  const [isRejected, setIsRejected] = useState(false);
  const codeFieldId = useId();
  const isLocked = launchSequence.phase !== "armed";
  const updateCode = (nextCode: string) => {
    setCode(nextCode);
    setIsRejected(false);
  };

  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={codeFieldId} className="sr-only">Authorization code</Label>
      <CodeEntry
        id={codeFieldId}
        length={LAUNCH_AUTHORIZATION_CODE.length}
        value={code}
        onValueChange={updateCode}
        onComplete={(completedCode) => setIsRejected(!launchSequence.submitAuthorizationCode(completedCode))}
        characterSet="numeric"
        masked
        invalid={isRejected}
        disabled={isLocked}
      />
      {isRejected && <span role="alert" className="text-xs uppercase text-crt-critical">Code rejected</span>}
    </div>
  );
}

function LaunchReadouts({ launchSequence }: { launchSequence: LaunchSequence }) {
  const { phase, secondsToLiftoff, fuelPressurePercent } = launchSequence;
  const countdownTone = phase === "countdown" ? "warning" : "nominal";
  return (
    <div className="flex flex-col items-start gap-4">
      <span className="text-xs uppercase tracking-[0.25em] text-crt-primary-muted">T-minus</span>
      <SevenSegmentDisplay
        value={phase === "liftoff" ? "0" : secondsToLiftoff}
        minimumDigits={2}
        tone={countdownTone}
        className="text-5xl"
        aria-label={`T minus ${secondsToLiftoff} seconds`}
      />
      <AsciiProgress label="Fuel pressure" value={fuelPressurePercent} width={20} showPercentage />
    </div>
  );
}
