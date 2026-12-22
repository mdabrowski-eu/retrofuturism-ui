import { useState } from "react";
import { useInterval } from "./use-interval";

export type LaunchPhase = "safed" | "armed" | "authorized" | "countdown" | "liftoff";

export const LAUNCH_AUTHORIZATION_CODE = "7319";
const COUNTDOWN_START_SECONDS = 10;
const PRESSURISATION_STEP_PERCENT = 4;
const PRESSURISATION_INTERVAL_MS = 250;

export interface LaunchSequence {
  phase: LaunchPhase;
  secondsToLiftoff: number;
  fuelPressurePercent: number;
  setArmed: (isArmed: boolean) => void;
  /** Returns whether the code was accepted. */
  submitAuthorizationCode: (code: string) => boolean;
  ignite: () => void;
}

function usePressurisation(phase: LaunchPhase): number {
  const [fuelPressurePercent, setFuelPressurePercent] = useState(0);
  const isPressurising = phase !== "safed" && fuelPressurePercent < 100;
  useInterval(
    () => setFuelPressurePercent((percent) => Math.min(100, percent + PRESSURISATION_STEP_PERCENT)),
    isPressurising ? PRESSURISATION_INTERVAL_MS : null,
  );
  if (phase === "safed" && fuelPressurePercent !== 0) setFuelPressurePercent(0);
  return fuelPressurePercent;
}

function useCountdown(phase: LaunchPhase, onLiftoff: () => void): [number, (seconds: number) => void] {
  const [secondsToLiftoff, setSecondsToLiftoff] = useState(COUNTDOWN_START_SECONDS);
  useInterval(
    () => {
      if (secondsToLiftoff <= 1) onLiftoff();
      setSecondsToLiftoff((seconds) => Math.max(0, seconds - 1));
    },
    phase === "countdown" ? 1000 : null,
  );
  return [secondsToLiftoff, setSecondsToLiftoff];
}

function useAnnouncedPhase(onPhaseChange: (phase: LaunchPhase) => void): [LaunchPhase, (phase: LaunchPhase) => void] {
  const [phase, setPhase] = useState<LaunchPhase>("safed");
  const changePhase = (nextPhase: LaunchPhase) => {
    setPhase(nextPhase);
    onPhaseChange(nextPhase);
  };
  return [phase, changePhase];
}

export function useLaunchSequence(onPhaseChange: (phase: LaunchPhase) => void): LaunchSequence {
  const [phase, changePhase] = useAnnouncedPhase(onPhaseChange);
  const fuelPressurePercent = usePressurisation(phase);
  const [secondsToLiftoff, setSecondsToLiftoff] = useCountdown(phase, () => changePhase("liftoff"));

  const setArmed = (isArmed: boolean) => {
    setSecondsToLiftoff(COUNTDOWN_START_SECONDS);
    changePhase(isArmed ? "armed" : "safed");
  };
  const submitAuthorizationCode = (code: string) => {
    const isAccepted = code === LAUNCH_AUTHORIZATION_CODE;
    if (isAccepted && phase === "armed") changePhase("authorized");
    return isAccepted;
  };
  const ignite = () => changePhase("countdown");

  return { phase, secondsToLiftoff, fuelPressurePercent, setArmed, submitAuthorizationCode, ignite };
}
