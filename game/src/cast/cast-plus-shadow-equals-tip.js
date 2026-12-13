// Cast + shadow = tip: arm, sun, weather, spot and gear decide it.
import { shadowLength } from "../shadow/sun-stretches-the-shadow.js";
import { depthAtTip, whoRises } from "../shadow/fish-strike-the-shadow.js";
import { STATE } from "../data/one-run-one-day-counted.js";
import { SPOTS } from "../data/twenty-four-spots-cut-the-shadow.js";
import { spotAllowance } from "../map/spot-shadow-allowance.js";
export function planCast(lure, hour, opts = {}) {
  const cast = lure.cast + (opts.gear ?? STATE.gearCast);
  const weather = opts.weather ?? STATE.weather;
  const spot = opts.spot ?? STATE.spot;
  // Spot delta is relative to Reed Fen, where the 11m shadow is read.
  const rel = spotAllowance(spot).delta - spotAllowance(SPOTS[0]).delta;
  const shadow = shadowLength(hour, weather.shadowMod) + rel
    + (opts.bonus ?? STATE.tomorrowBonus);
  const tip = Math.max(1, cast + shadow);
  const depth = depthAtTip(tip);
  const fish = whoRises(tip, lure.kind, opts.seed ?? STATE.seed + spot.id);
  return { cast, shadow, tip, depth, fish, lure, hour, weather, spot };
}
export const planLine = (p) =>
  `CAST ${p.cast}m + SHADOW ${p.shadow}m = TIP ${p.tip}m ${p.depth.toUpperCase()} → ${p.fish.name.toUpperCase()} RISES`;
// Form grows with the shadow: fry shallows, legend at sunset deep.
export function formFor(plan, hour) {
  if (plan.tip >= 38 && hour >= 18) return "Legend";
  if (plan.tip >= 25 && hour >= 17) return "Shadow-fed";
  if (plan.tip < 16) return "Fry";
  return "Adult";
}
export const formMult = (form) =>
  ({ Fry: 0.4, Adult: 1, "Shadow-fed": 1.8, Legend: 3 })[form] || 1;
