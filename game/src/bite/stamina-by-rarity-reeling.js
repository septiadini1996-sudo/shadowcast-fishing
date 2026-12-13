import { rarityStars } from "../data/rare-fish-harder-bonus.js";
export const staminaOf = (fish) => 15 + rarityStars(fish) * 16;
export const reelDrain = (fish) => 20 + rarityStars(fish) * 2;
export const tensionGain = (fish) => 8 + rarityStars(fish) * 4;
export function newFight(fish) {
  return { stamina: staminaOf(fish), max: staminaOf(fish), tension: 30 };
}
export function reelOnce(fight, fish) {
  fight.stamina = Math.max(0, fight.stamina - reelDrain(fish));
  fight.tension = Math.min(100, fight.tension + tensionGain(fish));
  return fight.stamina <= 0 ? "landed" : fight.tension >= 100 ? "snapped" : "fighting";
}
export function easeLine(fight, fish) {
  fight.tension = Math.max(0, fight.tension - 34);
  fight.stamina = Math.min(fight.max, fight.stamina + 4 + rarityStars(fish));
  return fight;
}
const bar = (v, max) => "▓".repeat(Math.round(10 * v / max))
  + "░".repeat(10 - Math.round(10 * v / max));
export const fightLine = (fight, fish) =>
  `REELING ${bar(fight.max - fight.stamina, fight.max)} · STAMINA ${fight.stamina}/${fight.max}`
  + ` · TENSION ${bar(fight.tension, 100)} ${fight.tension}%`;
export const junkCatch = (seed) => seed % 2
  ? { name: "OLD SANDAL", line: "Hooked an OLD SANDAL — the lake laughs. +0 GOLD" }
  : { name: "LAKE WEED", line: "Hooked a clump of LAKE WEED — no fish, just salad. +0 GOLD" };
