// Shop prices printed in gold beside the cast they buy.
export const SHOP = [
  { name: "Sunset Spear Rod", price: 180, bonus: "CAST +6m" },
  { name: "Glass Line", price: 90, bonus: "CAST +2m · SHARP SHADOW" },
];
export function shopLine(item = SHOP[0]) {
  return `${item.name} · ${item.bonus} · ${item.price} GOLD`;
}

export function shelfLine(gold = 228) {
  return SHOP.map((item) =>
    `${item.name} ${item.price} GOLD${gold >= item.price ? " ✓" : ""}`).join(" · ");
}
export const shelfAffordable = (gold = 228) =>
  SHOP.filter((item) => gold >= item.price).length;
