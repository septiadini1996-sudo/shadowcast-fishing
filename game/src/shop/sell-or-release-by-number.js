// Sell or release, by number: gold now, or a longer shadow tomorrow.
// Released fish remember the shadow and return bigger at sunset.
export function releaseValue(catch_) {
  return { shadowBonus: 3, text: `RELEASE → tomorrow shadow +3m, ${catch_.fish.name} returns bigger` };
}
export const sellValue = (catch_) => ({ gold: catch_.gold, text: `SELL +${catch_.gold} GOLD` });
