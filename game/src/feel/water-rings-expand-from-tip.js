// Bite rings expand from the tip so the eye lands on the strike.
export function ringRadii(step = 2) {
  return [0, 1, 2].map((i) => 16 + (step + i) * 14);
}
export function ringLine(step = 2) {
  return `RINGS ${ringRadii(step).join(" · ")}px FROM TIP`;
}

export const RING_HOLD_MS = [520, 660, 840];
export function ringHold(stage = 2) {
  return { stage, ms: RING_HOLD_MS[stage - 1] || 660,
    text: `RING ${stage} HOLDS ${RING_HOLD_MS[stage - 1] || 660}ms` };
}
export const ringsCountable = () => RING_HOLD_MS.every((ms) => ms >= 500);
