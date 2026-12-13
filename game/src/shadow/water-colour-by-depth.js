// Water colour deepens with the band the tip has reached.
export function waterColour(tip = 29) {
  return tip >= 25 ? "#0f3a5e" : tip >= 16 ? "#1d6f7a" : "#2e9e8a";
}
export function depthColourLine(tip = 29) {
  return `TIP ${tip}m · WATER ${waterColour(tip)}`;
}
