// An hour buys a species: waiting stretches the shadow. Priced.
import { planCast } from "../cast/cast-plus-shadow-equals-tip.js";
import { expectedGold } from "./expected-gold-not-hope.js";
import { STATE } from "../data/one-run-one-day-counted.js";
export function hourTrade(lure, hour) {
  const now = planCast(lure, hour);
  const next = planCast(lure, Math.min(18, hour + 1),
    { seed: STATE.seed + 1 + STATE.spot.id });
  const evNow = expectedGold(now.fish, lure, hour, now.tip);
  const evNext = expectedGold(next.fish, lure, Math.min(18, hour + 1), next.tip);
  return { now, next, evNow, evNext, delta: evNext - evNow,
    text: `WAIT 1H: ${now.fish.name} EV ${evNow} → ${next.fish.name} EV ${evNext}`
      + ` (${evNext - evNow >= 0 ? "+" : ""}${evNext - evNow} GOLD, -1h light)` };
}
export function waitingPays(lure, hour) {
  return hourTrade(lure, hour).delta > 0;
}
