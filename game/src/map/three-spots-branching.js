// The map shows three branching spots ahead, each with the tip it
// allows this hour, so moving is a decision printed in metres.
import { SPOTS } from "../data/twenty-four-spots-cut-the-shadow.js";
import { spotLightEffect } from "../shadow/spot-cuts-or-bends-light.js";
export function branchingSpots(currentId, baseTip) {
  const picks = [1, 5, 23].map((off) => SPOTS[(currentId + off) % SPOTS.length]);
  return picks.map((spot, i) => {
    const effect = spotLightEffect(spot);
    return { n: i + 1, spot, tip: Math.max(1, baseTip + effect.delta),
      note: effect.note,
      text: `${i + 1} · ${spot.name} — TIP ${Math.max(1, baseTip + effect.delta)}m · ${effect.note}` };
  });
}
export function bestBranch(currentId, baseTip) {
  return branchingSpots(currentId, baseTip)
    .sort((a, b) => b.tip - a.tip)[0];
}
