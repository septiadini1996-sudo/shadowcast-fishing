// Four forms per species, grown by shadow: fry in the shallows,
// adult at mid, shadow-fed at golden hour, legend at sunset spear.
export const FORM_RULES = [
  { form: "Fry", where: "shallow tip, any hour", gold: 0.4 },
  { form: "Adult", where: "mid tip, afternoon", gold: 1.0 },
  { form: "Shadow-fed", where: "deep tip, golden hour", gold: 1.8 },
  { form: "Legend", where: "deep tip, sunset spear", gold: 3.2 },
];
export function formForTip(tipMetres, hour) {
  if (tipMetres >= 25 && hour >= 18) return FORM_RULES[3];
  if (tipMetres >= 25 && hour >= 16) return FORM_RULES[2];
  if (tipMetres >= 16) return FORM_RULES[1];
  return FORM_RULES[0];
}
export function formLine(tipMetres, hour) {
  const f = formForTip(tipMetres, hour);
  return `${f.form.toUpperCase()} FORM · ${f.where} · GOLD ×${f.gold}`;
}
