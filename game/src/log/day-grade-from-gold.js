// Day grade comes from gold counted, never from hope.
export function dayGrade(gold = 228, caught = 3) {
  const score = gold + caught * 12;
  return score >= 320 ? "S" : score >= 240 ? "A" : score >= 160 ? "B" : "C";
}
export function gradeLine(gold = 228, caught = 3) {
  return `DAY GRADE ${dayGrade(gold, caught)} · ${gold} GOLD · ${caught} CAUGHT`;
}
