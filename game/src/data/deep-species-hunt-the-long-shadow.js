// Deep rises at tip 26m+: sunset, dart, pier.
import { speciesByDepth } from "./seventy-two-species-four-forms-each.js";
export const deepSpecies = () => speciesByDepth("deep");
export const deepCount = () => deepSpecies().length;
export const richestDeep = () => deepSpecies().sort((a, b) => b.gold - a.gold)[0];

export function deepMenu() {
  const list = deepSpecies();
  return { count: list.length, richest: richestDeep(),
    text: `DEEP MENU ${list.length} SPECIES · RICHEST ${richestDeep().name} ${richestDeep().gold} GOLD` };
}
export const deepPaysMore = () => richestDeep().gold >= 150;
