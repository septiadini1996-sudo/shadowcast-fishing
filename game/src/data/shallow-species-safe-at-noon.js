// Shallow species are the noon game: short shadow, safe water,
// small gold, fast rings. They teach reading before sunset pays.
import { speciesByDepth } from "./seventy-two-species-four-forms-each.js";
export const shallowSpecies = () => speciesByDepth("shallow");
export const shallowCount = () => shallowSpecies().length;

export function shallowMenu() {
  const list = shallowSpecies();
  return { count: list.length,
    text: `SHALLOW MENU ${list.length} SPECIES · SAFE AT NOON` };
}
export const shallowTeachesRings = () =>
  shallowSpecies().every((s) => s.ring <= 2);
