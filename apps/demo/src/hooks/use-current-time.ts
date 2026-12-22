import { useState } from "react";
import { useInterval } from "./use-interval";

export function useCurrentTime(refreshIntervalMs = 1000): Date {
  const [currentTime, setCurrentTime] = useState(() => new Date());
  useInterval(() => setCurrentTime(new Date()), refreshIntervalMs);
  return currentTime;
}
