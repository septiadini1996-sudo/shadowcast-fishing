export function buyOrBank(price = 150, gold = 228, paybackDays = 3) {
  const buy = gold >= price && paybackDays <= 4;
  return { buy, text: buy ? `BUY · ${gold - price} GOLD LEFT` : `BANK · ${gold} GOLD HELD` };
}
export function goldAfter(price = 150, gold = 228) {
  return gold - price;
}
export function gearVerdict(price = 150, gold = 228, paybackDays = 3) {
  const v = buyOrBank(price, gold, paybackDays);
  return { ...v, left: goldAfter(price, gold),
    text: `${v.buy ? "BUY" : "BANK"} · ${paybackDays} DAY PAYBACK` };
}
export const canAffordRod = (gold = 228) => gold >= 150;
