// Four forms per species, grown by how long the shadow fed them.
export function formCounts(species = 72) {
  return { species, forms: species * 4, text: `${species} SPECIES · ${species * 4} FORMS` };
}
export function formForTip(tip = 29) {
  return tip >= 32 ? "SHADOW-FED" : tip >= 25 ? "ADULT" : tip >= 16 ? "GROWING" : "YOUNG";
}

export const FORM_BY_TIP = [
  { form: "Juvenile", max: 15 }, { form: "Adult", max: 24 },
  { form: "Shadow-fed", max: 34 }, { form: "Legend", max: 60 },
];
export function formAtTip(tip = 29) {
  return (FORM_BY_TIP.find((f) => tip <= f.max) || FORM_BY_TIP[3]).form;
}
export const formsLine = () => FORM_BY_TIP.map((f) => f.form.toUpperCase()).join(" · ");
