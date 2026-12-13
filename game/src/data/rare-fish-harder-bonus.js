export const rarityStars = (fish) => fish.gold >= 200 ? 6
  : fish.gold >= 170 ? 5 : fish.gold >= 120 ? 4
  : fish.gold >= 70 ? 3 : fish.gold >= 35 ? 2 : 1;
export const starLabel = (fish) => {
  const s = rarityStars(fish);
  return "★".repeat(s) + (s < 6 ? "☆".repeat(5 - s) : "");
};
export const rarityName = (fish) => ["", "COMMON", "UNCOMMON",
  "PRIZED", "RARE", "LEGENDARY", "MYTHIC"][rarityStars(fish)];
export const rarityWindowCutMs = (fish) => Math.max(0, rarityStars(fish) - 2) * 80;
export const rarityBonusMult = (fish) => 1 + Math.max(0, rarityStars(fish) - 3) * .25;
export function rarityLine(fish) {
  const s = rarityStars(fish);
  return `${starLabel(fish)} ${rarityName(fish)} · window -${rarityWindowCutMs(fish)}ms`
    + (s >= 4 ? ` · rare bonus x${rarityBonusMult(fish)}` : " · steady bite")
    + (s === 6 ? " · reeling + tension fight" : "");
}
export const rarityCounts = (species) => [1, 2, 3, 4, 5, 6]
  .map((s) => species.filter((f) => rarityStars(f) === s).length);
