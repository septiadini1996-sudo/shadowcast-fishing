// A bite reads in the frame: rings grow, the tip flashes gold,
// and the fish breaks the surface exactly where the shadow ends.
export function biteFrame(fish) {
  return { rings: [58, 92, 128], flash: "#ffd166",
    splash: 30 + fish.kg * 3, label: `${fish.name.toUpperCase()} ON THE SHADOW` };
}
export const ringAt = (t) => (t < 0.4 ? 1 : t < 0.9 ? 2 : 3);
