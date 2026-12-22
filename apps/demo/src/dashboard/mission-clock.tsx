import { useCurrentTime } from "../hooks/use-current-time";

const MILLISECONDS_PER_SECOND = 1000;
const ELAPSED_AT_PAGE_LOAD_SECONDS = ((47 * 24 + 13) * 60 + 22) * 60 + 9;
const MISSION_LAUNCH_TIMESTAMP = Date.now() - ELAPSED_AT_PAGE_LOAD_SECONDS * MILLISECONDS_PER_SECOND;

function padNumber(value: number, length = 2): string {
  return String(value).padStart(length, "0");
}

export function formatMissionElapsedTime(elapsedMilliseconds: number): string {
  const totalSeconds = Math.floor(elapsedMilliseconds / MILLISECONDS_PER_SECOND);
  const days = Math.floor(totalSeconds / 86_400);
  const hours = Math.floor((totalSeconds % 86_400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  return `T+${padNumber(days, 3)}:${padNumber(hours)}:${padNumber(minutes)}:${padNumber(totalSeconds % 60)}`;
}

function formatUniversalTime(date: Date): string {
  return date.toLocaleTimeString("en-GB", { hour12: false, timeZone: "UTC" });
}

export function MissionClock() {
  const currentTime = useCurrentTime();

  return (
    <div className="flex items-center gap-4 text-xs uppercase tracking-widest tabular-nums" aria-live="off">
      <ClockReadout label="UTC" value={formatUniversalTime(currentTime)} />
      <ClockReadout label="MET" value={formatMissionElapsedTime(currentTime.getTime() - MISSION_LAUNCH_TIMESTAMP)} />
    </div>
  );
}

function ClockReadout({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline gap-2">
      <span className="text-[10px] text-crt-primary-muted">{label}</span>
      <time className="font-semibold glow-text">{value}</time>
    </div>
  );
}
