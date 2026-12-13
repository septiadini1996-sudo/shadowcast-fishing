// Retrieving drags the lure home and the shadow sweeps with it,
// crossing depth bands. A slow retrieve hunts; a fast one escapes.
export const RETRIEVES = [
  { name: "dead slow", speed: 0.2, note: "shadow crawls, worm water" },
  { name: "steady", speed: 0.5, note: "shadow swims, moth water" },
  { name: "twitch", speed: 0.8, note: "shadow kicks, frog water" },
  { name: "burn", speed: 1.4, note: "shadow flees, dart water" },
];
export function retrieveForKind(kind) {
  return { worm: RETRIEVES[0], moth: RETRIEVES[1],
    frog: RETRIEVES[2], dart: RETRIEVES[3] }[kind] || RETRIEVES[1];
}
export function sweepSeconds(castMetres, retrieve) {
  return Math.round(castMetres / retrieve.speed);
}
