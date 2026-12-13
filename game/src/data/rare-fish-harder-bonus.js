// Rarity stars: common fish sip, rare fish snatch and pay.
// One star is a minnow anyone can hook; five stars is a legend
// that gives you a blink to react and a bonus when it lands.
export function rarityStars(fish) {
  if (fish.gold >= 170) return 5;
  if (fish.gold >= 120) return 4;
  if (fish.gold >= 70) return 3;
  if (fish.gold >= 35) return 2;
  return 1;
}
export const starLabel = (fish) => "★".repeat(rarityStars(fish));
export const rarityName = (fish) =>
  ["", "COMMON", "UNCOMMON", "PRIZED", "RARE", "LEGENDARY"][rarityStars(fish)];
// Harder: every star above two shaves the hook window.
export const rarityWindowCutMs = (fish) =>
  Math.max(0, rarityStars(fish) - 2) * 80;
// Bonus: rare landings pay extra on top of form and market.
export const rarityBonusMult = (fish) =>
  1 + Math.max(0, rarityStars(fish) - 3) * 0.25;
export function rarityLine(fish) {
  const s = rarityStars(fish);
  return `${starLabel(fish)} ${rarityName(fish)} · window -${rarityWindowCutMs(fish)}ms`
    + (s >= 4 ? ` · rare bonus x${rarityBonusMult(fish)}` : " · steady bite");
}
export const rarityCounts = (species) => [1, 2, 3, 4, 5]
  .map((s) => species.filter((f) => rarityStars(f) === s).length);
