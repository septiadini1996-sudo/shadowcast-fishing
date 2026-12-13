import { silhouetteMatch } from "../shadow/silhouette-matches-hunger.js";
import { strikeWindowMs } from "../bite/strike-window-by-species.js";
import { priceFactor } from "../shop/price-by-hour-demand.js";
import { formFor, formMult } from "../cast/cast-plus-shadow-equals-tip.js";
import { rarityBonusMult } from "../data/rare-fish-harder-bonus.js";
export const hookOdds = (fish, bait = null) =>
  Math.min(.92, Math.max(.45, strikeWindowMs(fish, bait) / 1400));
export function expectedGold(fish, lure, hour, tip = 29, bait = null) {
  const match = silhouetteMatch(fish, lure).score / 100;
  const form = formMult(formFor({ tip }, hour));
  return Math.round(fish.gold * form * rarityBonusMult(fish)
    * priceFactor(hour) * match * hookOdds(fish, bait));
}
export const evLine = (fish, lure, hour, tip = 29) =>
  `${fish.name} EV ${expectedGold(fish, lure, hour, tip)} GOLD`
  + ` · hook ${Math.round(hookOdds(fish) * 100)}% · window ${strikeWindowMs(fish)}ms`;
