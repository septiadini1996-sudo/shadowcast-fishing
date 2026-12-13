// Hook set timing: second ring, inside the species window.
export function hookTiming(ring = 2, windowMs = 660, reactionMs = 320) {
  const ok = ring === 2 && reactionMs <= windowMs;
  return { ok, text: ok ? `HOOK SET · ${reactionMs}ms INSIDE ${windowMs}ms` : "TOO LATE · FISH GONE" };
}
export function reactionGrade(reactionMs = 320) {
  return reactionMs <= 300 ? "SHARP" : reactionMs <= 550 ? "STEADY" : "SLOW";
}
