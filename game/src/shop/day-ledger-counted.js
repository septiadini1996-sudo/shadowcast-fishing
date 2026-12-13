// The day ledger counts everything once: fish, gold, best catch,
// deepest tip. The log screen prints it; nothing is double-counted.
export function dayLedger(log) {
  const gold = log.reduce((sum, c) => sum + c.gold, 0);
  const best = log.slice().sort((a, b) => b.gold - a.gold)[0];
  const deep = log.filter((c) => c.fish.depth === "deep").length;
  return { caught: log.length, gold, best, deep,
    text: `${log.length} CAUGHT · ${gold} GOLD · BEST ${best ? best.fish.name : "—"} · ${deep} FROM DEEP` };
}
export function ledgerGrade(log) {
  const { gold } = dayLedger(log);
  return gold >= 400 ? "S" : gold >= 250 ? "A" : gold >= 150 ? "B" : "C";
}
