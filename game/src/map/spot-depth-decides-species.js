// Spot depth decides species: move to deep water or stretch the
// shadow until the tip arrives there without you.
import { SPOTS } from "../data/twenty-four-spots-cut-the-shadow.js";
export const spotsByDepth = (d) => SPOTS.filter((s) => s.depth === d);
export const spotAdvice = (d) => `For ${d} species: ${spotsByDepth(d)[0].name} or a longer shadow.`;
