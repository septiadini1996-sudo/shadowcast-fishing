// A catch lands with weight you can see: dock boards dip, the scale
// swings, and the day's worth is counted in gold on the log.
export function landCatch(fish, form = "Adult") {
  const mult = { Fry: 0.4, Adult: 1, "Shadow-fed": 1.8, Legend: 3 }[form] || 1;
  return { fish, form, kg: Math.round(fish.kg * mult * 10) / 10,
    gold: Math.round(fish.gold * mult), dip: Math.min(14, fish.kg * mult) };
}
export const dayWorth = (log) => log.reduce((s, c) => s + c.gold, 0);
