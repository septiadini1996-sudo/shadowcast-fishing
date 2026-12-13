// A rod upgrade pays back when its extra tip reaches deep fish.
export function rodPayback(price = 180, extraGoldPerDay = 64) {
  const days = Math.ceil(price / Math.max(1, extraGoldPerDay));
  return { days, text: `ROD ${price} GOLD · PAYS BACK IN ${days} DAYS` };
}
export function worthBuying(price = 180, gold = 228) {
  return gold >= price;
}
