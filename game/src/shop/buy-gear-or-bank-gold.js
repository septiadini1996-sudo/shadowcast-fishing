// Buy gear or bank gold: the shop decision in one line.
export function buyOrBank(price = 180, gold = 228, paybackDays = 3) {
  const buy = gold >= price && paybackDays <= 4;
  return { buy, text: buy ? `BUY · ${gold - price} GOLD LEFT` : `BANK · ${gold} GOLD HELD` };
}
export function goldAfter(price = 180, gold = 228) {
  return gold - price;
}

export function gearVerdict(price = 180, gold = 228, paybackDays = 3) {
  const v = buyOrBank(price, gold, paybackDays);
  return { ...v, left: goldAfter(price, gold),
    text: `${v.text} · PAYS BACK IN ${paybackDays} DAYS` };
}
export const canAffordRod = (gold = 228) => gold >= 180;
