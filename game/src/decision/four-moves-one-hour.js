import { planCast } from "../cast/cast-plus-shadow-equals-tip.js";
import { weatherAfter } from "../data/one-run-one-day-counted.js";
import { expectedGold } from "./expected-gold-not-hope.js";
import { spotValue } from "./spot-steals-shadow-price.js";
import { bestSwap } from "./lure-swap-trades-tip.js";
import { offeredSpots } from "../map/three-spots-branching.js";
import { rankMoves, marginLine } from "./best-move-printed-first.js";
import { hourTrade } from "./hour-buys-a-species.js";
import { moveTrade } from "./move-spot-or-stay.js";
import { waitCost } from "./waiting-costs-a-cast.js";
export function fourMoves(state) {
  const plan = planCast(state.lure, state.hour);
  const nextHour = Math.min(18, state.hour + 1);
  const later = { seed: state.seed + 1 + state.spot.id, weather: weatherAfter(1) };
  const follow = state.castsLeft > 1 && state.hour < 18
    ? planCast(state.lure, nextHour, later) : null;
  const followEv = follow
    ? expectedGold(follow.fish, state.lure, nextHour, follow.tip) : 0;
  const waitPlan = planCast(state.lure, nextHour, later);
  const move = offeredSpots(state)
    .map((s) => spotValue(s, plan.tip, state.lure, state.hour))
    .sort((a, b) => b.ev - a.ev)[0];
  const swap = bestSwap(state, state.hour);
  const castEv = expectedGold(plan.fish, state.lure, state.hour, plan.tip, state.bait)
    + followEv;
  const moves = [
    { name: "CAST NOW", tip: plan.tip, fish: plan.fish,
      cost: "keeps next cast", ev: castEv },
    { name: "WAIT 1H", tip: waitPlan.tip, fish: waitPlan.fish,
      cost: waitCost(state.castsLeft, waitPlan.shadow - plan.shadow).text,
      ev: expectedGold(waitPlan.fish, state.lure, nextHour, waitPlan.tip),
      trade: hourTrade(state.lure, state.hour).text },
    { name: `MOVE ${move.spot.name.split(" ")[0].toUpperCase()}`,
      tip: move.tip, fish: move.fish, spot: move.spot, cost: "-1h travel",
      ev: move.ev, trade: moveTrade(castEv, move.ev).text },
    { name: `SWAP ${swap.kind.toUpperCase()}`, tip: swap.tip, fish: swap.fish,
      lure: swap.lure, cost: swap.cost ? `-1h re-rig, -${swap.cost}g` : "-1h re-rig",
      ev: swap.ev },
  ];
  const best = rankMoves(moves)[0];
  return { moves, best, margin: marginLine(moves),
    text: "EV TO SUNSET, CAST KEEPS NEXT: "
      + moves.map((m) => `${m.name.replace(" NOW", "")} ${m.ev}`).join(" · ")
      + ` → BEST ${best.name}` };
}
