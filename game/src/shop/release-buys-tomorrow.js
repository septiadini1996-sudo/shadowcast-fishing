// Releasing buys tomorrow: the fish returns bigger, its species
// trusts the shadow sooner, and tomorrow's tip reaches further.
export function releaseGift(catch_) {
  const shadowBonus = catch_.fish.depth === "deep" ? 3 : 2;
  return { shadowBonus,
    returnForm: catch_.form === "Adult" ? "Shadow-fed" : "Legend",
    text: `RELEASE → TOMORROW SHADOW +${shadowBonus}m · RETURNS ${catch_.form === "Adult" ? "SHADOW-FED" : "LEGEND"}` };
}
export function releaseBeatsSell(catch_, hour) {
  return hour >= 17 && catch_.fish.depth === "deep";
}
