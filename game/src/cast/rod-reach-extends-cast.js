// Rods are reach: every metre of cast is a metre the shadow does
// not have to travel, so deep water opens earlier in the day.
export const RODS = [
  { name: "Willow Rod", reach: 0, price: 0, note: "the keeper's first rod" },
  { name: "Glass Line", reach: 2, price: 90, note: "shadow stays sharp in wind" },
  { name: "Sunset Spear Rod", reach: 6, price: 180, note: "tip reaches deep earlier" },
  { name: "Last Light Rod", reach: 10, price: 340, note: "cast past the pier shadow" },
];
export function rodByName(name) {
  return RODS.find((r) => r.name === name) || RODS[0];
}
export function castWithRod(lure, rod) {
  return lure.cast + rod.reach;
}
export function rodLine(rod) {
  return `${rod.name.toUpperCase()} · CAST +${rod.reach}m · ${rod.price} GOLD`;
}
