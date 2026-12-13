import { SPOTS } from "../data/twenty-four-spots-cut-the-shadow.js";
import { spotAllowance } from "./spot-shadow-allowance.js";
export function branchingSpots(currentId, baseTip) {
  const picks = [1, 5, 23].map((off) => SPOTS[(currentId + off) % SPOTS.length]);
  return picks.map((spot, i) => {
    const effect = spotAllowance(spot);
    return { n: i + 1, spot, tip: Math.max(1, baseTip + effect.delta),
      note: effect.note,
      text: `${i + 1} · ${spot.name} — TIP ${Math.max(1, baseTip + effect.delta)}m · ${effect.note}` };
  });
}
export function bestBranch(currentId, baseTip) {
  return branchingSpots(currentId, baseTip)
    .sort((a, b) => b.tip - a.tip)[0];
}
export function offeredSpots(state) {
  const off = ((state.hour - 16 + state.seed) * 3) % SPOTS.length;
  return [1, 5, 23, 2, 6, 11, 17]
    .map((i) => SPOTS[(i + off + SPOTS.length) % SPOTS.length])
    .filter((s) => s.id !== state.spot.id).slice(0, 3);
}
