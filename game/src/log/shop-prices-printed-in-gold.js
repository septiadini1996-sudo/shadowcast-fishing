// Shop prices printed in gold beside the cast they buy.
export const SHOP = [
  { name: "Sunset Spear Rod", price: 180, bonus: "CAST +6m" },
  { name: "Glass Line", price: 90, bonus: "CAST +2m · SHARP SHADOW" },
];
export function shopLine(item = SHOP[0]) {
  return `${item.name} · ${item.bonus} · ${item.price} GOLD`;
}
