// Depth legend: three bands, readable at jury size.
export const DEPTH_BANDS = [
  { name: "SAFE", range: "0–15m", colour: "#7fd1c0" },
  { name: "CONTESTED", range: "16–24m", colour: "#ffd166" },
  { name: "LEGEND", range: "25m+", colour: "#ff8c69" },
];
export function depthLegendLine() {
  return DEPTH_BANDS.map((b) => `${b.name} ${b.range}`).join(" · ");
}

export function legendChip(band = "LEGEND") {
  const b = DEPTH_BANDS.find((x) => x.name === band) || DEPTH_BANDS[2];
  return { ...b, text: `${b.name} ${b.range}` };
}
export const legendFitsDock = () => depthLegendLine().length <= 44;
