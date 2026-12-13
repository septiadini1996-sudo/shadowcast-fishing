// A spot steals or lends shadow, and the price is a species.
// Move to the pier and the tip lands deeper; the cliff cuts it short.
import { spotAllowance } from "../map/spot-shadow-allowance.js";
import { whoRises } from "../shadow/fish-strike-the-shadow.js";
import { expectedGold } from "./expected-gold-not-hope.js";

export function spotValue(spot, baseTip, lure, hour) {
  const delta = spotAllowance(spot).delta;
  const tip = Math.max(1, baseTip + delta);
  const fish = whoRises(tip, lure.kind);
  return { spot, delta, tip, fish, ev: expectedGold(fish, lure, hour),
    text: `${spot.name} TIP ${tip}m · ${fish.name} EV ${expectedGold(fish, lure, hour)}` };
}
export function bestSpotValue(spots, baseTip, lure, hour) {
  return spots.map((s) => spotValue(s, baseTip, lure, hour))
    .sort((a, b) => b.ev - a.ev)[0];
}
