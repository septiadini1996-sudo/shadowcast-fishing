import { LURES } from "../data/forty-eight-lures-cast-the-silhouette.js";
import { planCast } from "../cast/cast-plus-shadow-equals-tip.js";
import { expectedGold } from "./expected-gold-not-hope.js";
import { STATE, weatherAfter } from "../data/one-run-one-day-counted.js";
export function lureKindValues(hour, seed = STATE.seed + 1) {
  return ["dart", "moth", "frog", "worm"].map((kind) => {
    const lure = LURES.filter((l) => l.kind === kind)
      .sort((a, b) => b.cast - a.cast)[0];
    const plan = planCast(lure, hour,
      { seed: seed + STATE.spot.id, weather: weatherAfter(1) });
    return { kind, lure, tip: plan.tip, fish: plan.fish,
      ev: expectedGold(plan.fish, lure, hour, plan.tip) };
  }).sort((a, b) => b.ev - a.ev);
}
export function bestSwap(state, hour) {
  const swap = lureKindValues(Math.min(18, hour + 1), state.seed + 1)
    .find((v) => v.kind !== state.lure.kind);
  const cost = state.owned.includes(swap.kind) ? 0 : swap.lure.price;
  return { ...swap, cost, ev: swap.ev - cost };
}
export function lureSwapLine(hour) {
  const v = lureKindValues(Math.min(18, hour + 1));
  return `SWAP NEXT HOUR: ${v.map((x) => `${x.kind.toUpperCase()} ${x.fish.name} EV ${x.ev}`).join(" · ")}`;
}
