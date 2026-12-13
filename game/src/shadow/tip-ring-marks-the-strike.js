// The strike ring is centred on the shadow tip, never the lure.
export function tipRing(tip = 29) {
  const radius = 18 + Math.max(0, tip - 20);
  return { radius, text: `TIP RING ${radius}px AT ${tip}m` };
}
export function ringContains(tip = 29, distance = 2) {
  return distance <= tipRing(tip).radius / 10;
}
