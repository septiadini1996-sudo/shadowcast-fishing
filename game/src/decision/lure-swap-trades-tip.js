// Swapping the lure trades tip for silhouette: a dart casts far
// with a thin shadow, a worm casts short but deep fish hunt it.
// Every kind is priced at this hour so the swap is arithmetic.
import { LURES } from "../data/forty-eight-lures-cast-the-silhouette.js";
import { planCast } from "../cast/cast-plus-shadow-equals-tip.js";
import { expectedGold } from "./expected-gold-not-hope.js";

export function lureKindValues(hour) {
  return ["dart", "moth", "frog", "worm"].map((kind) => {
    const lure = LURES.filter((l) => l.kind === kind)
      .sort((a, b) => b.cast - a.cast)[0];
    const plan = planCast(lure, hour);
    return { kind, lure, tip: plan.tip, fish: plan.fish,
      ev: expectedGold(plan.fish, lure, hour) };
  }).sort((a, b) => b.ev - a.ev);
}
export function lureSwapLine(hour) {
  const v = lureKindValues(hour);
  return `LURE SWAP: ${v.map((x) => `${x.kind.toUpperCase()} ${x.fish.name} EV ${x.ev}`).join(" · ")}`;
}
