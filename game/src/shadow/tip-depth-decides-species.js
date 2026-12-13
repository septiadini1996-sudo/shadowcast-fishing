// The tip lands in one depth band, and the band decides who rises.
// Shallow is safe and small; deep is slow, dark, and worth gold.
export const DEPTH_BANDS = [
  { name: "shallow", min: 0, max: 15, risk: "safe", goldBias: 0.7 },
  { name: "mid", min: 16, max: 24, risk: "contested", goldBias: 1.0 },
  { name: "deep", min: 25, max: 60, risk: "legend water", goldBias: 1.6 },
];
export function bandForTip(tipMetres) {
  return DEPTH_BANDS.find((b) => tipMetres >= b.min && tipMetres <= b.max)
    || DEPTH_BANDS[DEPTH_BANDS.length - 1];
}
export function tipLine(tipMetres) {
  const band = bandForTip(tipMetres);
  return `TIP ${tipMetres}m · ${band.name.toUpperCase()} · ${band.risk}`;
}
export function metresToDeep(tipMetres) {
  return Math.max(0, DEPTH_BANDS[2].min - tipMetres);
}
