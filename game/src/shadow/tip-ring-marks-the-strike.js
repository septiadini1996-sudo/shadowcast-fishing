// The strike ring is centred on the shadow tip, never the lure.
export function tipRing(tip = 29) {
  const radius = 18 + Math.max(0, tip - 20);
  return { radius, text: `TIP RING ${radius}px AT ${tip}m` };
}
export function ringContains(tip = 29, distance = 2) {
  return distance <= tipRing(tip).radius / 10;
}

export const RING_STAGES = [
  { stage: 1, scale: 0.55, call: "CURIOSITY" },
  { stage: 2, scale: 1, call: "STRIKE" },
  { stage: 3, scale: 1.6, call: "GONE" },
];
export function stageRing(tip = 29, stage = 2) {
  const s = RING_STAGES.find((r) => r.stage === stage) || RING_STAGES[1];
  return { ...s, radius: Math.round(tipRing(tip).radius * s.scale) };
}
