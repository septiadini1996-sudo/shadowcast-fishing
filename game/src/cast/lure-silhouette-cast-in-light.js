// Each lure casts a silhouette family the fish recognise.
export const SILHOUETTES = { frog: "BROAD KICK", dart: "LONG THIN", worm: "CURLING", moth: "FLUTTER" };
export function silhouetteOf(kind = "dart") {
  return SILHOUETTES[kind] || SILHOUETTES.dart;
}
export function silhouetteLine(kind = "dart") {
  return `${kind.toUpperCase()} · ${silhouetteOf(kind)} SHADOW`;
}

export const SILHOUETTE_HOME = { dart: "deep", frog: "mid", worm: "deep", moth: "shallow" };
export function silhouetteHome(kind = "dart") {
  return { kind, depth: SILHOUETTE_HOME[kind] || "mid",
    text: `${kind.toUpperCase()} SHADOW READS TRUEST IN ${SILHOUETTE_HOME[kind] || "mid"} WATER` };
}
export const silhouetteMatches = (kind, depth) => SILHOUETTE_HOME[kind] === depth;
