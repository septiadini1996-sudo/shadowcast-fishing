// Species indexed by tip depth band.
import { SPECIES } from "../data/seventy-two-species-four-forms-each.js";
export function speciesByDepth(depth) {
  return SPECIES.filter((s) => s.depth === depth);
}
export function depthCounts() {
  return ["shallow", "mid", "deep"].map((depth) => ({
    depth, count: speciesByDepth(depth).length,
    text: `${depth.toUpperCase()} ${speciesByDepth(depth).length}`,
  }));
}
export function richestSpecies(depth) {
  return speciesByDepth(depth).sort((a, b) => b.gold - a.gold)[0];
}
