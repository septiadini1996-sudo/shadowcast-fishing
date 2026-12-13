// Fish strike the shadow, never the lure: the tip is the target.
import { speciesByDepth, speciesBySilhouette } from "../data/seventy-two-species-four-forms-each.js";
export function depthAtTip(tipMetres) {
  if (tipMetres >= 25) return "deep";
  if (tipMetres >= 16) return "mid";
  return "shallow";
}
// Rotation, not always the richest: seed walks the whole pool, so
// every species in the band can rise across a day of casts.
export function whoRises(tipMetres, silhouette, seed = 0) {
  const depth = depthAtTip(tipMetres);
  const pool = speciesBySilhouette(silhouette).filter((s) => s.depth === depth);
  const list = (pool.length ? pool : speciesByDepth(depth))
    .slice().sort((a, b) => b.gold - a.gold);
  return list[Math.abs(seed) % list.length];
}
export const strikeRule = "The fish reads the shadow tip, not the lure.";
