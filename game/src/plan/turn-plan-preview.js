// Turn plan preview: the whole cast printed before you commit.
// Cast, shadow, tip, fish, ring, and what waiting would change.
import { planCast, planLine } from "../cast/cast-plus-shadow-equals-tip.js";
import { bitePattern } from "../bite/read-the-second-ring.js";
export function preview(lure, hour) {
  const now = planCast(lure, hour);
  const later = planCast(lure, Math.min(18, hour + 1));
  return { now, later, line: planLine(now), bite: bitePattern(now.fish),
    waitGain: later.tip - now.tip, waitFish: later.fish.name };
}
export const previewText = (p) =>
  `${p.line} · ${p.bite.tell} · WAIT +${p.waitGain}m → ${p.waitFish.toUpperCase()}`;
