// Day grade comes from gold counted, never from hope.
export function dayGrade(gold = 228, caught = 3) {
  const score = gold + caught * 12;
  return score >= 320 ? "S" : score >= 240 ? "A" : score >= 160 ? "B" : "C";
}
export function gradeLine(gold = 228, caught = 3) {
  return `DAY GRADE ${dayGrade(gold, caught)} · ${gold} GOLD · ${caught} CAUGHT`;
}

export const GRADE_LADDER = [
  { grade: "S", gold: 320 }, { grade: "A", gold: 220 },
  { grade: "B", gold: 140 }, { grade: "C", gold: 0 },
];
export function nextGrade(gold = 228) {
  const next = [...GRADE_LADDER].reverse().find((g) => gold < g.gold);
  return next ? { ...next, short: next.gold - gold,
    text: `${next.gold - gold} GOLD SHORT OF GRADE ${next.grade}` }
    : { grade: "S", short: 0, text: "GRADE S HELD" };
}
