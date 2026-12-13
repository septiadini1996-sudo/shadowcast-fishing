// Buy gear or bank gold: the shop decision in one line.
export function buyOrBank(price = 180, gold = 228, paybackDays = 3) {
  const buy = gold >= price && paybackDays <= 4;
  return { buy, text: buy ? `BUY · ${gold - price} GOLD LEFT` : `BANK · ${gold} GOLD HELD` };
}
export function goldAfter(price = 180, gold = 228) {
  return gold - price;
}
