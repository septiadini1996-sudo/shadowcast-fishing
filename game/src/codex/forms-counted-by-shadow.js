// Four forms per species, grown by how long the shadow fed them.
export function formCounts(species = 72) {
  return { species, forms: species * 4, text: `${species} SPECIES · ${species * 4} FORMS` };
}
export function formForTip(tip = 29) {
  return tip >= 32 ? "SHADOW-FED" : tip >= 25 ? "ADULT" : tip >= 16 ? "GROWING" : "YOUNG";
}
