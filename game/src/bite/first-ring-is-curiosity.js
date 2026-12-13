// Ring one: curiosity, not commitment.
export const firstRing = { meaning: "curiosity", hook: false,
  tell: "Small ring, slow widening — wait." };

export const firstRingPatience = { noses: 2, radiusPx: 34, spookMs: 240 };
export function curiosityLine(noses = 1) {
  return noses >= firstRingPatience.noses
    ? "FISH COMMITTED · NEXT RING IS THE STRIKE"
    : `CURIOSITY ${noses}/${firstRingPatience.noses} NOSES · HOLD`;
}
export const firstRingRadius = (tip = 29) => Math.round(18 + tip * 0.6);
