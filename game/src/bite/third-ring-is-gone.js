// Third ring is gone: the shadow slipped off the fish's eye and
// the lake closes over it. The next cast starts a new shadow.
export const thirdRing = { meaning: "gone", hook: false,
  tell: "Wide ring, fading edge — cast again." };

export const thirdRingLesson = { marksCodex: true, costsCast: true, costsHour: false };
export function goneLine(fishName = "Sturgeon") {
  return `${fishName.toUpperCase()} REFUSED THE SHADOW · CODEX MARKED · CAST AGAIN`;
}
export const goneRadius = (tip = 29) => Math.round(52 + tip * 1.4);
