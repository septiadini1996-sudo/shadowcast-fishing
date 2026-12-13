import { shadowLength } from "../shadow/sun-stretches-the-shadow.js";
import { depthAtTip, whoRises } from "../shadow/fish-strike-the-shadow.js";
import { STATE } from "../data/one-run-one-day-counted.js";
import { SPOTS } from "../data/twenty-four-spots-cut-the-shadow.js";
import { spotAllowance } from "../map/spot-shadow-allowance.js";
import { bestPower } from "./cast-power-trades-accuracy.js";
import { lineSlack } from "./line-slack-delays-the-hook.js";
import { silhouetteOf } from "./lure-silhouette-cast-in-light.js";
import { terrainEdit } from "../shadow/cliffs-cut-reeds-bend.js";
import { shadowSharpness } from "../shadow/shadow-edge-stays-sharp.js";
import { sunAngle } from "../shadow/sun-height-sets-shadow-angle.js";
import { tipRing } from "../shadow/tip-ring-marks-the-strike.js";
import { waterColour } from "../shadow/water-colour-by-depth.js";
export function planCast(lure, hour, opts = {}) {
  const cast = lure.cast + (opts.gear ?? STATE.gearCast);
  const weather = opts.weather ?? STATE.weather;
  const spot = opts.spot ?? STATE.spot;
  const rel = spotAllowance(spot).delta - spotAllowance(SPOTS[0]).delta;
  const glassHold = STATE.line && weather.shadowMod < 0 ? 1 : 0;
  const shadow = shadowLength(hour, weather.shadowMod) + rel + glassHold
    + (opts.bonus ?? STATE.tomorrowBonus);
  const tip = Math.max(1, cast + shadow);
  const depth = depthAtTip(tip);
  const fish = whoRises(tip, lure.kind, opts.seed ?? STATE.seed + spot.id);
  return { cast, shadow, tip, depth, fish, lure, hour, weather, spot,
    power: bestPower(cast), slack: lineSlack(cast),
    silhouette: silhouetteOf(lure.kind), terrain: terrainEdit(spot, shadow),
    edge: shadowSharpness(hour), sun: sunAngle(hour),
    ring: tipRing(tip), colour: waterColour(tip) };
}
export const planLine = (p) =>
  `CAST ${p.cast}m + SHADOW ${p.shadow}m = TIP ${p.tip}m ${p.depth.toUpperCase()} → ${p.fish.name.toUpperCase()} RISES`;
export function formFor(plan, hour) {
  if (plan.tip >= 38 && hour >= 17) return "Legend";
  if (plan.tip >= 25 && hour >= 17) return "Shadow-fed";
  if (plan.tip < 16) return "Fry";
  return "Adult";
}
export const formMult = (form) =>
  ({ Fry: 0.4, Adult: 1, "Shadow-fed": 1.8, Legend: 3 })[form] || 1;
