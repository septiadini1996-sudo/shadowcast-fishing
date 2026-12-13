// Fish strike the shadow, never the lure: the tip is the target.
// The lure can sit in safe shallows while its shadow tip hunts deep.
import { speciesByDepth, speciesBySilhouette } from "../data/seventy-two-species-four-forms-each.js";
export function depthAtTip(tipMetres) {
  if (tipMetres >= 26) return "deep";
  if (tipMetres >= 17) return "mid";
  return "shallow";
}
export function whoRises(tipMetres, silhouette) {
  const depth = depthAtTip(tipMetres);
  const pool = speciesBySilhouette(silhouette).filter((s) => s.depth === depth);
  const fallback = speciesByDepth(depth);
  const list = pool.length ? pool : fallback;
  return list.sort((a, b) => b.gold - a.gold)[0];
}
export const strikeRule = "The fish reads the shadow tip, not the lure.";
