// Four moves, one hour: cast now, wait for the shadow, move to
// the pier, or swap the lure silhouette. Each is priced in
// expected gold before you commit, and the best move is named.
// This is the decision the whole game asks, printed in numbers.
import { planCast } from "../cast/cast-plus-shadow-equals-tip.js";
import { SPOTS } from "../data/twenty-four-spots-cut-the-shadow.js";
import { expectedGold } from "./expected-gold-not-hope.js";
import { hourTrade } from "./hour-buys-a-species.js";
import { spotValue } from "./spot-steals-shadow-price.js";
import { lureKindValues } from "./lure-swap-trades-tip.js";
import { canAffordToWait } from "./sunset-deadline-counted.js";

export function fourMoves(state) {
  const plan = planCast(state.lure, state.hour);
  const wait = hourTrade(state.lure, state.hour);
  const pier = spotValue(SPOTS[23], plan.tip, state.lure, state.hour);
  const swap = lureKindValues(state.hour)
    .find((v) => v.kind !== state.lure.kind);
  const moves = [
    { name: "CAST NOW", tip: plan.tip, fish: plan.fish,
      ev: expectedGold(plan.fish, state.lure, state.hour), cost: "0h" },
    { name: "WAIT 1H", tip: wait.next.tip, fish: wait.next.fish,
      ev: wait.evNext, cost: canAffordToWait(state.hour, state.castsLeft)
        ? "-1h light" : "-1h, last light" },
    { name: "MOVE PIER", tip: pier.tip, fish: pier.fish,
      ev: pier.ev, cost: "-1h travel" },
    { name: `SWAP ${swap.kind.toUpperCase()}`, tip: swap.tip,
      fish: swap.fish, ev: swap.ev, cost: "new silhouette" },
  ];
  const best = [...moves].sort((a, b) => b.ev - a.ev)[0];
  return { moves, best,
    text: "EV GOLD: " + moves.map((m) => `${m.name} ${m.ev}`).join(" · ")
      + ` → BEST ${best.name} (${best.fish.name} TIP ${best.tip}m)` };
}
export function bestMoveLine(state) {
  const { best } = fourMoves(state);
  return `BEST MOVE ${best.name} · ${best.fish.name} EV ${best.ev} GOLD`;
}
