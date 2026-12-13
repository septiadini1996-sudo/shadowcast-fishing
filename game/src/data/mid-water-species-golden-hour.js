// Mid-water species own the golden hour: tip between 17m and 25m,
// the widest choice of silhouettes, the heart of the day.
import { speciesByDepth } from "./seventy-two-species-four-forms-each.js";
export const midSpecies = () => speciesByDepth("mid");
export const midCount = () => midSpecies().length;

export function midMenu() {
  const list = midSpecies();
  const kinds = [...new Set(list.map((s) => s.silhouette))];
  return { count: list.length, kinds,
    text: `MID MENU ${list.length} SPECIES · ${kinds.length} SILHOUETTES HUNT` };
}
export const midIsWidest = () => midCount() >= 20;
