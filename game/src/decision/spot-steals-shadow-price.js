// A spot steals or lends shadow; moving there costs the hour, so
// the value printed is the cast you make on arrival, next hour.
import { spotAllowance } from "../map/spot-shadow-allowance.js";
import { planCast } from "../cast/cast-plus-shadow-equals-tip.js";
import { expectedGold } from "./expected-gold-not-hope.js";
import { STATE } from "../data/one-run-one-day-counted.js";
export function spotValue(spot, baseTip, lure, hour) {
  const arrival = Math.min(18, hour + 1);
  const plan = planCast(lure, arrival, { spot, seed: STATE.seed + 1 + spot.id });
  const ev = expectedGold(plan.fish, lure, arrival, plan.tip);
  return { spot, delta: spotAllowance(spot).delta, tip: plan.tip,
    fish: plan.fish, ev, text: `${spot.name} TIP ${plan.tip}m · ${plan.fish.name} EV ${ev}` };
}
export function bestSpotValue(spots, baseTip, lure, hour) {
  return spots.map((s) => spotValue(s, baseTip, lure, hour))
    .sort((a, b) => b.ev - a.ev)[0];
}
