import type { LogLevel, NoticeTone } from "@michal.dabrowski/retrofuturism-ui";
import type { LaunchPhase } from "../hooks/use-launch-sequence";

export interface LaunchPhaseAnnouncement {
  logLevel: LogLevel;
  message: string;
  toastTone: NoticeTone;
}

export function announceLaunchPhase(phase: LaunchPhase): LaunchPhaseAnnouncement {
  switch (phase) {
    case "safed":
      return { logLevel: "info", message: "Launch sequence safed, fuel lines vented", toastTone: "info" };
    case "armed":
      return { logLevel: "warning", message: "Launch sequence armed, pressurising fuel", toastTone: "warning" };
    case "authorized":
      return { logLevel: "success", message: "Authorization code accepted", toastTone: "info" };
    case "countdown":
      return { logLevel: "warning", message: "Ignition confirmed, terminal countdown started", toastTone: "warning" };
    case "liftoff":
      return { logLevel: "success", message: "Liftoff! Prospector shuttle has cleared the tower", toastTone: "info" };
    default: {
      const unhandledPhase: never = phase;
      throw new Error(`Unhandled launch phase: ${String(unhandledPhase)}`);
    }
  }
}
