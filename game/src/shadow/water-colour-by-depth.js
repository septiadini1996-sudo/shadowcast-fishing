// Water colour deepens with the band the tip has reached.
export function waterColour(tip = 29) {
  return tip >= 25 ? "#0f3a5e" : tip >= 16 ? "#1d6f7a" : "#2e9e8a";
}
export function depthColourLine(tip = 29) {
  return `TIP ${tip}m · WATER ${waterColour(tip)}`;
}

export const WATER_BANDS = [
  { name: "SAFE", max: 15, colour: "#2e9e8a" },
  { name: "CONTESTED", max: 24, colour: "#1d6f7a" },
  { name: "LEGEND", max: 60, colour: "#0f3a5e" },
];
export function bandColour(tip = 29) {
  return WATER_BANDS.find((b) => tip <= b.max) || WATER_BANDS[2];
}
export const waterLine = (tip = 29) =>
  `${bandColour(tip).name} WATER ${bandColour(tip).colour} AT TIP ${tip}m`;
