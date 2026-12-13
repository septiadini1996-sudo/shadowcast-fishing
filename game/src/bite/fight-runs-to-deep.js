// A hooked deep fish runs for deep water, dragging line and tip
// with it. Each run is printed so the fight reads in the frame.
export function fightRuns(species, form = "Adult") {
  const runs = species.depth === "deep" ? 3 : species.depth === "mid" ? 2 : 1;
  const extra = form === "Legend" ? 1 : 0;
  return Array.from({ length: runs + extra }, (_, i) => ({
    run: i + 1,
    metres: 6 + i * 4 + (species.depth === "deep" ? 4 : 0),
    call: i === 0 ? "RUNS DEEP" : i === 1 ? "TURNS AT THE REEDS" : "LAST SURGE",
  }));
}
export function fightLine(species, form) {
  const runs = fightRuns(species, form);
  return `${runs.length} RUNS · LONGEST ${Math.max(...runs.map((r) => r.metres))}m`;
}
