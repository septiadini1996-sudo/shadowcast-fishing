// Expected gold, not hope: every move is priced before you commit.
// Value = species gold x market hour x silhouette match x hook odds.
// Hook odds come from the strike window: wider window, surer hook.
import { silhouetteMatch } from "../shadow/silhouette-matches-hunger.js";
import { strikeWindowMs } from "../bite/strike-window-by-species.js";
import { priceFactor } from "../shop/price-by-hour-demand.js";

export function hookOdds(fish) {
  const ms = strikeWindowMs(fish);
  return Math.min(0.92, Math.max(0.45, ms / 1400));
}
export function expectedGold(fish, lure, hour) {
  const match = silhouetteMatch(fish, lure).score / 100;
  const raw = fish.gold * priceFactor(hour) * match * hookOdds(fish);
  return Math.round(raw);
}
export function evLine(fish, lure, hour) {
  return `${fish.name} EV ${expectedGold(fish, lure, hour)} GOLD`
    + ` · hook ${Math.round(hookOdds(fish) * 100)}%`
    + ` · window ${strikeWindowMs(fish)}ms`;
}
