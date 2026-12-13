// Forty-eight lures, twelve per silhouette family.
export function lureCounts(total = 48) {
  return ["FROG", "DART", "WORM", "MOTH"].map((family) => ({ family, count: total / 4 }));
}
export function lureCountLine(total = 48) {
  return lureCounts(total).map((r) => `${r.family} ${r.count}`).join(" · ") + ` · ${total} LURES`;
}
