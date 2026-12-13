// Mid-water owns the golden hour.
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
