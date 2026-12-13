// Bait for this fish: matched bait holds the strike longer.
export const BAITS = [
  { kind: "dart", name: "Silver Shad", price: 15, bonusMs: 120 },
  { kind: "moth", name: "Moon Midge", price: 10, bonusMs: 120 },
  { kind: "frog", name: "Marsh Cricket", price: 12, bonusMs: 120 },
  { kind: "worm", name: "Bloodworm", price: 8, bonusMs: 120 },
];
export const baitForFish = (f) => BAITS.find((b) => b.kind === f.silhouette);
export const baitMatches = (b, f) => Boolean(b && f && b.kind === f.silhouette);
export const baitBonusMs = (b, f) => baitMatches(b, f) ? b.bonusMs : 0;
export const baitLine = (b, f) => baitMatches(b, f)
  ? `${b.name} bait for ${f.name} · window +${b.bonusMs}ms`
  : `${f.name} wants ${baitForFish(f).name} bait`;
