import { rarityBonusMult, rarityStars } from "../data/rare-fish-harder-bonus.js";
export function landCatch(fish, form = "Adult") {
  const mult = { Fry: .4, Adult: 1, "Shadow-fed": 1.8, Legend: 3 }[form] || 1;
  return { fish, form, stars: rarityStars(fish),
    kg: Math.round(fish.kg * mult * 10) / 10,
    gold: Math.round(fish.gold * mult * rarityBonusMult(fish)),
    dip: Math.min(14, fish.kg * mult) };
}
export const dayWorth = (log) => log.reduce((s, c) =>
  s + (c.status === "released" ? 0 : c.soldFor ?? c.gold), 0);
export const landingLine = (c) =>
  `${c.fish.name.toUpperCase()} LANDS · ${c.kg}kg · +${c.gold} GOLD`;
export const creelSagCm = (caught = 3) => Math.min(14, caught * 3);
export const heaviestOf = (log = []) =>
  log.reduce((a, c) => (!a || c.kg > a.kg ? c : a), null);
