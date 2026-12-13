export const rarityStars = (fish) =>
  fish.gold >= 170 ? 5 : fish.gold >= 120 ? 4 : fish.gold >= 70 ? 3 : fish.gold >= 35 ? 2 : 1;
export const starLabel = (fish) => "★".repeat(rarityStars(fish));
export const rarityName = (fish) =>
  ["", "COMMON", "UNCOMMON", "PRIZED", "RARE", "LEGENDARY"][rarityStars(fish)];
export const rarityWindowCutMs = (fish) => Math.max(0, rarityStars(fish) - 2) * 80;
export const rarityBonusMult = (fish) => 1 + Math.max(0, rarityStars(fish) - 3) * .25;
export function rarityLine(fish) {
  const s = rarityStars(fish);
  return `${starLabel(fish)} ${rarityName(fish)} · window -${rarityWindowCutMs(fish)}ms`
    + (s >= 4 ? ` · rare bonus x${rarityBonusMult(fish)}` : " · steady bite");
}
export const rarityCounts = (species) => [1, 2, 3, 4, 5]
  .map((s) => species.filter((f) => rarityStars(f) === s).length);
