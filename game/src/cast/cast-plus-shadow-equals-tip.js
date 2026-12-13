// Cast + shadow = tip. The printed arithmetic of every throw:
// your arm sets the lure, the sun sets where the fish actually bites.
import { shadowLength } from "../shadow/sun-stretches-the-shadow.js";
import { depthAtTip, whoRises } from "../shadow/fish-strike-the-shadow.js";
export function planCast(lure, hour, weatherMod = 0) {
  const cast = lure.cast;
  const shadow = shadowLength(hour, weatherMod);
  const tip = cast + shadow;
  const depth = depthAtTip(tip);
  const fish = whoRises(tip, lure.kind);
  return { cast, shadow, tip, depth, fish, lure, hour };
}
export const planLine = (p) =>
  `CAST ${p.cast}m + SHADOW ${p.shadow}m = TIP ${p.tip}m ${p.depth.toUpperCase()} → ${p.fish.name.toUpperCase()} RISES`;
