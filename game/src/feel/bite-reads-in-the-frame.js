// A bite reads in the frame: rings grow, the tip flashes gold,
// and the fish breaks the surface exactly where the shadow ends.
export function biteFrame(fish) {
  return { rings: [58, 92, 128], flash: "#ffd166",
    splash: 30 + fish.kg * 3, label: `${fish.name.toUpperCase()} ON THE SHADOW` };
}
export const ringAt = (t) => (t < 0.4 ? 1 : t < 0.9 ? 2 : 3);

export function ringPixels(tip = 29, stage = 2) {
  const px = Math.round((stage === 2 ? 112 : stage === 1 ? 64 : 168) + tip);
  return { px, readable: px >= 90, text: `BITE RING ${px}px WIDE IN FRAME` };
}
export const biteSurvivesThumbnail = (tip = 29) => ringPixels(tip).readable;
