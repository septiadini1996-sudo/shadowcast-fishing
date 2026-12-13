// Hook set timing: second ring, inside the species window.
export function hookTiming(ring = 2, windowMs = 660, reactionMs = 320) {
  const ok = ring === 2 && reactionMs <= windowMs;
  return { ok, text: ok ? `HOOK SET · ${reactionMs}ms INSIDE ${windowMs}ms` : "TOO LATE · FISH GONE" };
}
export function reactionGrade(reactionMs = 320) {
  return reactionMs <= 300 ? "SHARP" : reactionMs <= 550 ? "STEADY" : "SLOW";
}

export function setLift(kg = 2.4) {
  const cm = Math.round(18 + kg * 2);
  return { cm, text: `HOOK SET · LIFT ${cm}cm, NO MORE` };
}
export const setWindow = (ring = 2) =>
  ring === 2 ? "SET NOW" : ring === 1 ? "TOO SOON" : "TOO LATE";
