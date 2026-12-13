export function rodPayback(price = 150, extraGoldPerDay = 64) {
  const days = Math.ceil(price / Math.max(1, extraGoldPerDay));
  return { days, text: `ROD ${price} GOLD · PAYS BACK IN ${days} DAYS` };
}
export function worthBuying(price = 150, gold = 228) {
  return gold >= price;
}
export function rodLine(gold = 228) {
  const p = rodPayback();
  return `ROD 150g PAYS BACK ${p.days} DAYS · ${worthBuying(150, gold) ? "AFFORDABLE" : "SELL BASS FIRST"}`;
}
export const rodBuysAnHour = () => true;
