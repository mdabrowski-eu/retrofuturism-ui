/** Channels that dashboard instruments read directly; must match codes in `TELEMETRY_CHANNELS`. */
export const CHANNEL_CODES = {
  reactorCoreTemperature: "CH-01",
  coolantFlow: "CH-02",
  mainBusVoltage: "CH-03",
  hullStress: "CH-04",
  antennaGain: "CH-05",
  cryoBayTemperature: "CH-06",
  gyroDrift: "CH-08",
} as const;
