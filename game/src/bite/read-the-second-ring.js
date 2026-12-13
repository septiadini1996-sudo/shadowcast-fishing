// Read the second ring: a bite is a pattern, not a mash.
// First ring is curiosity, second ring is the strike, third is gone.
export function bitePattern(fish) {
  const rings = fish.depth === "deep" ? [0.4, 0.9, 1.5] : [0.3, 0.7, 1.1];
  return { rings, hookOn: fish.ring, tell: `HOOK ON ${fish.ring === 2 ? "2ND" : "1ST"} RING` };
}
export function judgeHook(pattern, ringPressed) {
  if (ringPressed === pattern.hookOn) return { ok: true, text: "Clean hook — the shadow fooled it." };
  if (ringPressed < pattern.hookOn) return { ok: false, text: "Too early — that ring was only curiosity." };
  return { ok: false, text: "Too late — the shadow slipped away." };
}
