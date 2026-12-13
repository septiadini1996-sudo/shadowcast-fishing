// Cliffs cut, reeds bend: terrain edits the shadow before fish see it.
// A cut shadow can save a noon cast; a bent one reaches round corners.
export function terrainEdit(spot, shadow) {
  if (spot.name.includes("Cliff")) return { shadow: Math.max(2, shadow - 6), note: "cliff cuts it" };
  if (spot.name.includes("Reed")) return { shadow: shadow + 2, note: "reeds bend it long" };
  if (spot.name.includes("Pier")) return { shadow: shadow + 5, note: "sunset spear" };
  return { shadow, note: "open water" };
}
