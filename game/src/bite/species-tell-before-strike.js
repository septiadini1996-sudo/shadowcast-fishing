// Every species tells before it strikes the shadow: a tail flash,
// a reed bend, a boil under the tip. Reading the tell is the game.
const TELLS = {
  dart: "a silver flash under the tip",
  moth: "the surface dimples, mouthing the shadow",
  frog: "reeds bend toward the tip, then still",
  worm: "mud blooms slow beneath the tip",
};
export function tellFor(species) {
  return TELLS[species.silhouette] || TELLS.dart;
}
export function tellLine(species) {
  return `${species.name.toUpperCase()} TELL · ${tellFor(species)}`;
}
export function tellSeconds(species) {
  return species.depth === "deep" ? 2 : species.depth === "mid" ? 3 : 4;
}
