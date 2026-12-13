// Forty-eight lures, twelve per silhouette family.
export function lureCounts(total = 48) {
  return ["FROG", "DART", "WORM", "MOTH"].map((family) => ({ family, count: total / 4 }));
}
export function lureCountLine(total = 48) {
  return lureCounts(total).map((r) => `${r.family} ${r.count}`).join(" · ") + ` · ${total} LURES`;
}

export function silhouetteShare(kind = "dart") {
  const counts = lureCounts();
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  return { kind, count: counts[kind] || 0, total,
    text: `${kind.toUpperCase()} ${counts[kind] || 0} OF ${total} LURES` };
}
export const everySilhouetteStocked = () =>
  Object.values(lureCounts()).every((n) => n > 0);
