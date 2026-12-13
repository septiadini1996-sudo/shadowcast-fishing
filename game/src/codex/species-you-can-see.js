// Species you can see: codex cards are drawn from the same data
// the lake uses, so the catalogue is proof, not a footer claim.
import { SPECIES } from "../data/seventy-two-species-four-forms-each.js";
export const codexPage = (page = 0, per = 18) => SPECIES.slice(page * per, page * per + per);
export const codexPages = () => Math.ceil(SPECIES.length / 18);

export function pageLine(page = 1) {
  const cards = codexPage(page);
  return `CODEX PAGE ${page}/${codexPages()} · ${cards.length} SPECIES SHOWN`;
}
export const codexComplete = () => codexPages() * 18 >= 72;
