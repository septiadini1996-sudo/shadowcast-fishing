// Each lure casts a silhouette family the fish recognise.
export const SILHOUETTES = { frog: "BROAD KICK", dart: "LONG THIN", worm: "CURLING", moth: "FLUTTER" };
export function silhouetteOf(kind = "dart") {
  return SILHOUETTES[kind] || SILHOUETTES.dart;
}
export function silhouetteLine(kind = "dart") {
  return `${kind.toUpperCase()} · ${silhouetteOf(kind)} SHADOW`;
}
