import { AsciiSpinner, Button, SignalLoss, TeletypeText, TerminalWindow, type LogLevel } from "@michal.dabrowski/retrofuturism-ui";
import type { ReactNode } from "react";
import { useCommsLink, useRelayTranscript, type CommsLinkState } from "../hooks/use-comms-link";

const RELAY_MESSAGES = [
  "EREBUS> Kestrel-7, you are clear for orbital insertion burn.",
  "KESTREL> Copy Erebus. Burn window opens at 04:12 MET.",
  "EREBUS> Prospector reports cargo secure, ETA bay 2 in 40 minutes.",
  "KESTREL> Hull stress trending up on frame 12. Monitoring.",
  "EREBUS> Solar weather nominal. Next relay handover in 18 minutes.",
  "KESTREL> Cryo bay 3 holding. Crew status green across the board.",
];

function relayMessage(messageNumber: number): string {
  return RELAY_MESSAGES[messageNumber % RELAY_MESSAGES.length] ?? "";
}

interface CommsChannelProps {
  appendLogEntry: (level: LogLevel, message: ReactNode) => void;
}

export function CommsChannel({ appendLogEntry }: CommsChannelProps) {
  const [linkState, setLinkState] = useCommsLink();
  const transcript = useRelayTranscript(linkState === "linked");
  const latestMessageNumber = transcript.visibleMessageNumbers.at(-1);
  const changeLink = (nextState: CommsLinkState, logLevel: LogLevel, message: string) => {
    setLinkState(nextState);
    appendLogEntry(logLevel, message);
  };

  return (
    <TerminalWindow
      title="Relay Erebus // Channel 3"
      tone={linkState === "linked" ? "info" : "critical"}
      actions={<LinkActions linkState={linkState} onChangeLink={changeLink} />}
      footer={<LinkStatus linkState={linkState} />}
    >
      <SignalLoss active={linkState !== "linked"} message="No carrier" detail="Relay Erebus unreachable">
        <ul className="flex h-44 flex-col justify-end gap-1 text-sm" aria-live="polite">
          {transcript.visibleMessageNumbers.map((messageNumber) => (
            <li key={messageNumber}>
              {messageNumber === latestMessageNumber ? (
                <TeletypeText text={relayMessage(messageNumber)} charactersPerSecond={38} onTypingComplete={transcript.markLatestTyped} />
              ) : (
                <span className="text-crt-primary-muted">{relayMessage(messageNumber)}</span>
              )}
            </li>
          ))}
        </ul>
      </SignalLoss>
    </TerminalWindow>
  );
}

interface LinkActionsProps {
  linkState: CommsLinkState;
  onChangeLink: (nextState: CommsLinkState, logLevel: LogLevel, message: string) => void;
}

function LinkActions({ linkState, onChangeLink }: LinkActionsProps) {
  if (linkState === "linked") {
    return (
      <Button size="sm" variant="ghost" onClick={() => onChangeLink("lost", "error", "Relay Erebus carrier dropped")}>
        Drop link
      </Button>
    );
  }
  return (
    <Button size="sm" variant="ghost" disabled={linkState === "reacquiring"} onClick={() => onChangeLink("reacquiring", "info", "Reacquiring relay Erebus")}>
      Reacquire
    </Button>
  );
}

function LinkStatus({ linkState }: { linkState: CommsLinkState }) {
  switch (linkState) {
    case "linked":
      return <span>Carrier locked // 2.4 GHz // 9600 baud</span>;
    case "lost":
      return <span className="text-crt-critical">Carrier lost</span>;
    case "reacquiring":
      return <AsciiSpinner variant="dots" label="Reacquiring carrier" showLabel />;
    default: {
      const unhandledLinkState: never = linkState;
      throw new Error(`Unhandled link state: ${String(unhandledLinkState)}`);
    }
  }
}
