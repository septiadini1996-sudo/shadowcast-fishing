// Spot depth decides species: move to deep water or stretch the
// shadow until the tip arrives there without you.
import { SPOTS } from "../data/twenty-four-spots-cut-the-shadow.js";
export const spotsByDepth = (d) => SPOTS.filter((s) => s.depth === d);
export const spotAdvice = (d) => `For ${d} species: ${spotsByDepth(d)[0].name} or a longer shadow.`;

export function depthPromise(depth = "deep") {
  const spots = spotsByDepth(depth);
  return { depth, count: spots.length,
    text: `${depth.toUpperCase()} SPOTS ${spots.length} · ${spotAdvice(depth)}` };
}
export const everyDepthHasSpots = () =>
  ["shallow", "mid", "deep"].every((d) => spotsByDepth(d).length > 0);
