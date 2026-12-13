import { SPOTS } from "../data/twenty-four-spots-cut-the-shadow.js";
import { spotAllowance } from "./spot-shadow-allowance.js";
export function branchingSpots(currentId, baseTip) {
  return [1, 5, 23].map((off, i) => {
    const spot = SPOTS[(currentId + off) % SPOTS.length], effect = spotAllowance(spot);
    const tip = Math.max(1, baseTip + effect.delta);
    return { n: i + 1, spot, tip, note: effect.note,
      text: `${i + 1} · ${spot.name} — TIP ${tip}m · ${effect.note}` };
  });
}
export const bestBranch = (currentId, baseTip) =>
  branchingSpots(currentId, baseTip).sort((a, b) => b.tip - a.tip)[0];
export function offeredSpots(state) {
  const off = ((state.hour - 16 + state.seed) * 3) % SPOTS.length;
  return [1, 5, 23, 2, 6, 11, 17]
    .map((i) => SPOTS[(i + off + SPOTS.length) % SPOTS.length])
    .filter((s) => s.id !== state.spot.id).slice(0, 3);
}
