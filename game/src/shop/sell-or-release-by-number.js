// Gold now, or longer shadow tomorrow; one source.
import { releaseGift } from "./release-buys-tomorrow.js";

export function releaseValue(catch_) {
  const gift = releaseGift(catch_);
  return { shadowBonus: gift.shadowBonus,
    text: `RELEASE → tomorrow shadow +${gift.shadowBonus}m, ${catch_.fish.name} returns bigger` };
}
export const sellValue = (catch_) => ({ gold: catch_.gold, text: `SELL +${catch_.gold} GOLD` });
export function sellOrRelease(catch_, hour = 16) {
  const sell = sellValue(catch_);
  const release = releaseValue(catch_);
  const pick = hour >= 17 ? "release" : "sell";
  return { sell, release, pick };
}
