// Codex families group species by the silhouette they strike.
export const FAMILIES = ["FROG", "DART", "WORM", "MOTH"];
export function familyCount(total = 72) {
  return FAMILIES.map((family) => ({ family, count: Math.round(total / FAMILIES.length) }));
}
export function familyLine(total = 72) {
  return familyCount(total).map((r) => `${r.family} ${r.count}`).join(" · ");
}
