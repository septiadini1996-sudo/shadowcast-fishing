// A species hunts one silhouette. Match the lure kind to its hunger
// and it rises fast; mismatch and it circles the tip, unconvinced.
export const SILHOUETTES = {
  dart: "long thin shadow, a fleeing fry",
  moth: "wide fluttering shadow, a drowning moth",
  frog: "broad kicking shadow, a swimming frog",
  worm: "slow curling shadow, a sinking worm",
};
export function silhouetteMatch(species, lure) {
  if (!species || !lure) return { matched: false, score: 0 };
  const matched = species.silhouette === lure.kind;
  return { matched, score: matched ? 100 : 35,
    text: matched ? `${species.name} hunts the ${lure.kind} shadow`
      : `${species.name} ignores the ${lure.kind} shadow` };
}
export function bestLureKindFor(species) {
  return species ? species.silhouette : "dart";
}
