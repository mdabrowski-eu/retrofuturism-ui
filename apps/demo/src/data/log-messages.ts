import type { LogLevel } from "@michal.dabrowski/retrofuturism-ui";

export const BOOT_LINES = [
  "HELIOS-KANE INDUSTRIAL // ORACLE/9 MAINFRAME",
  "BIOS REV 2.11 ................ OK",
  "CORE MEMORY 65536K ........... OK",
  "MOUNTING TELEMETRY BUS ....... OK",
  "LINKING LIFE SUPPORT ......... OK",
  "NAV ARRAY CALIBRATION ........ OK",
  "MSV KESTREL-7 READY. STAND BY.",
] as const;

export const INITIAL_LOG_MESSAGES: ReadonlyArray<readonly [LogLevel, string]> = [
  ["info", "ORACLE/9 session opened on console 04"],
  ["success", "Life support loop A synchronised"],
  ["info", "Telemetry bus polling at 1200ms"],
  ["warning", "Comms array: antenna 2 gain below nominal"],
  ["error", "Cryo bay 3: thermal regulator not responding"],
  ["info", "Awaiting operator input"],
];

export const AMBIENT_LOG_MESSAGES: ReadonlyArray<readonly [LogLevel, string]> = [
  ["info", "Heartbeat received from navigation computer"],
  ["info", "Star tracker fix acquired: 14 references"],
  ["success", "Scrubber cycle complete, CO2 nominal"],
  ["info", "Long-range sensor sweep: no contacts"],
  ["warning", "Micrometeoroid impact detected on hull section D"],
  ["success", "Reactor coolant pressure stable"],
  ["info", "Data burst queued for relay station"],
  ["warning", "Gyro drift approaching tolerance"],
];
