// The strike window is read, not mashed: deep species commit fast,
// shallow species sip and give you time. Silhouette sets the tempo.
import { rarityWindowCutMs } from "../data/rare-fish-harder-bonus.js";
const DEPTH_MS = { shallow: 1250, mid: 1000, deep: 780 };
const KIND_MS = { dart: -120, moth: 140, frog: 60, worm: 220 };
export function strikeWindowMs(fish) {
  const base = DEPTH_MS[fish.depth] || 1000;
  return Math.max(380, base + (KIND_MS[fish.silhouette] || 0)
    - rarityWindowCutMs(fish));
}
export function strikeWindowLine(fish) {
  return `${fish.name} window ${strikeWindowMs(fish)}ms on the 2nd ring`;
}
export const fastestWindow = () => strikeWindowMs({ depth: "deep", silhouette: "dart" });
