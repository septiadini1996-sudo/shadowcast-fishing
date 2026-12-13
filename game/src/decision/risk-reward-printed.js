// Risk and reward, printed: legend water pays the most gold and
// gives the fastest strike window. Safe water pays little, surely.
import { strikeWindowMs } from "../bite/strike-window-by-species.js";
import { hookOdds } from "./expected-gold-not-hope.js";

export function riskLine(fish) {
  const odds = Math.round(hookOdds(fish) * 100);
  const band = fish.depth === "deep" ? "LEGEND RISK"
    : fish.depth === "mid" ? "CONTESTED" : "SAFE WATER";
  return `${band}: ${fish.name} ${fish.gold} GOLD AT ${odds}%`
    + ` · ${strikeWindowMs(fish)}ms TO READ THE RING`;
}
export function riskTier(fish) {
  return fish.depth === "deep" ? 3 : fish.depth === "mid" ? 2 : 1;
}
