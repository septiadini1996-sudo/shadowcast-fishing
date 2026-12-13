// Lures you can tie: every lure in the codex can be tied at the dock,
// and its silhouette is printed so the choice is readable.
import { LURES } from "../data/forty-eight-lures-cast-the-silhouette.js";
export const lurePage = (page = 0, per = 18) => LURES.slice(page * per, page * per + per);
export const cheapestLure = () => [...LURES].sort((a, b) => a.price - b.price)[0];

export function lureShelf(kind = "dart") {
  const page = LURES.filter((lure) => lure.kind === kind);
  return { kind, shown: page.length,
    text: `${kind.toUpperCase()} SHELF · ${page.length} LURES TO TIE` };
}
export const cheapestLine = () => {
  const c = cheapestLure();
  return `CHEAPEST LURE ${c.name} · ${c.price} GOLD`;
};
