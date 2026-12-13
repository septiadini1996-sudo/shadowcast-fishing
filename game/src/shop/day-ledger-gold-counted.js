import { dayWorth } from "../feel/catch-lands-with-weight.js";
export const ledger = (log) => ({
  caught: log.length, gold: dayWorth(log),
  heaviest: log.length ? [...log].sort((a, b) => b.kg - a.kg)[0] : null,
});
export function ledgerLine(log = []) {
  const book = ledger(log);
  return `LEDGER ${book.caught} CATCHES · ${book.gold} GOLD COUNTED`;
}
export const ledgerBalances = (log = [], gold = 228) =>
  dayWorth(log) === gold;
