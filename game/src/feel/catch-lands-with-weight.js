// A catch lands with weight; released fish leave the day's worth.
export function landCatch(fish, form = "Adult") {
  const mult = { Fry: 0.4, Adult: 1, "Shadow-fed": 1.8, Legend: 3 }[form] || 1;
  return { fish, form, kg: Math.round(fish.kg * mult * 10) / 10,
    gold: Math.round(fish.gold * mult), dip: Math.min(14, fish.kg * mult) };
}
export const dayWorth = (log) =>
  log.reduce((s, c) => s + (c.status === "released" ? 0 : c.gold), 0);

export function landingLine(catch_) {
  return `${catch_.fish.name.toUpperCase()} LANDS · ${catch_.kg}kg · +${catch_.gold} GOLD`;
}
export const creelSagCm = (caught = 3) => Math.min(14, caught * 3);
export const heaviestOf = (log = []) =>
  log.reduce((a, c) => (!a || c.kg > a.kg ? c : a), null);
