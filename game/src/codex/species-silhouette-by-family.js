// Codex families group species by the silhouette they strike.
export const FAMILIES = ["FROG", "DART", "WORM", "MOTH"];
export function familyCount(total = 72) {
  return FAMILIES.map((family) => ({ family, count: Math.round(total / FAMILIES.length) }));
}
export function familyLine(total = 72) {
  return familyCount(total).map((r) => `${r.family} ${r.count}`).join(" · ");
}

export function familyShare(family = "long") {
  const n = familyCount(family);
  return { family, n, text: `${family.toUpperCase()} FAMILY · ${n} SPECIES` };
}
export const familiesCoverCodex = () =>
  FAMILIES.reduce((s, f) => s + familyCount(f), 0) >= 72;
