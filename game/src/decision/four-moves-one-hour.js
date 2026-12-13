// Four moves as DAY-TOTAL EV: rivals burn an hour, lure costs gold.
import { planCast } from "../cast/cast-plus-shadow-equals-tip.js";
import { SPOTS } from "../data/twenty-four-spots-cut-the-shadow.js";
import { expectedGold } from "./expected-gold-not-hope.js";
import { spotValue } from "./spot-steals-shadow-price.js";
import { lureKindValues } from "./lure-swap-trades-tip.js";
export function fourMoves(state) {
  const plan = planCast(state.lure, state.hour);
  const nextHour = Math.min(18, state.hour + 1);
  const follow = state.castsLeft > 1 && state.hour < 18
    ? planCast(state.lure, nextHour, { seed: state.seed + 1 + state.spot.id })
    : null;
  const followEv = follow
    ? expectedGold(follow.fish, state.lure, nextHour, follow.tip) : 0;
  const waitPlan = planCast(state.lure, nextHour,
    { seed: state.seed + 1 + state.spot.id });
  const pier = spotValue(SPOTS[23], plan.tip, state.lure, state.hour);
  const swap = lureKindValues(nextHour, state.seed + 1)
    .find((v) => v.kind !== state.lure.kind);
  const swapCost = state.owned.includes(swap.kind) ? 0 : swap.lure.price;
  const moves = [
    { name: "CAST NOW", tip: plan.tip, fish: plan.fish, cost: "keeps next cast",
      ev: expectedGold(plan.fish, state.lure, state.hour, plan.tip) + followEv },
    { name: "WAIT 1H", tip: waitPlan.tip, fish: waitPlan.fish, cost: "-1 cast",
      ev: expectedGold(waitPlan.fish, state.lure, nextHour, waitPlan.tip) },
    { name: "MOVE PIER", tip: pier.tip, fish: pier.fish, cost: "-1h travel",
      ev: pier.ev },
    { name: `SWAP ${swap.kind.toUpperCase()}`, tip: swap.tip, fish: swap.fish,
      cost: swapCost ? `-1h re-rig, -${swapCost}g lure` : "-1h re-rig",
      ev: swap.ev - swapCost },
  ];
  const best = [...moves].sort((a, b) => b.ev - a.ev)[0];
  return { moves, best,
    text: "DAY EV GOLD: " + moves.map((m) => `${m.name} ${m.ev}`).join(" · ")
      + ` → BEST ${best.name} (${best.fish.name} TIP ${best.tip}m)` };
}
export function bestMoveLine(state) {
  const { best } = fourMoves(state);
  return `BEST MOVE ${best.name} · ${best.fish.name} DAY EV ${best.ev} GOLD`;
}
