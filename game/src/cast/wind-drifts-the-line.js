// Wind drifts the tip; glass line holds the aim.
export function windDrift(hour, glassLine = false) {
  const base = [0, 1, 2, 1, 3, 2, 1][Math.abs(hour) % 7];
  const drift = glassLine ? Math.floor(base / 2) : base;
  return { drift,
    text: drift === 0 ? "NO WIND · TIP HOLDS"
      : `WIND DRIFT ${drift}m SIDEWAYS${glassLine ? " · GLASS LINE HOLDS" : ""}` };
}
export function aimedTip(tipMetres, hour, glassLine) {
  return Math.max(1, tipMetres - windDrift(hour, glassLine).drift);
}
