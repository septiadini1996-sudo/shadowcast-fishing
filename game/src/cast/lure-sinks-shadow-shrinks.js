// A sinking lure shrinks its own shadow as it drops: the tip walks
// back toward you. Floating lures hold the tip; weighted ones hunt
// the bottom band where worm shadows curl.
export const BUOYANCY = {
  dart: { sink: 0.6, note: "sinks fast, tip walks back" },
  moth: { sink: 0.05, note: "floats, tip holds all hour" },
  frog: { sink: 0.2, note: "sits in the film, tip pulses" },
  worm: { sink: 0.9, note: "dives to the bottom band" },
};
export function tipAfterSink(tipMetres, lure, seconds = 10) {
  const b = BUOYANCY[lure.kind] || BUOYANCY.dart;
  return Math.max(1, Math.round(tipMetres - b.sink * seconds));
}
export function buoyancyLine(lure) {
  const b = BUOYANCY[lure.kind] || BUOYANCY.dart;
  return `${lure.kind.toUpperCase()} LURE · ${b.note}`;
}
