// Lures you can tie: every lure in the codex can be tied at the dock,
// and its silhouette is printed so the choice is readable.
import { LURES } from "../data/forty-eight-lures-cast-the-silhouette.js";
export const lurePage = (page = 0, per = 18) => LURES.slice(page * per, page * per + per);
export const cheapestLure = () => [...LURES].sort((a, b) => a.price - b.price)[0];
