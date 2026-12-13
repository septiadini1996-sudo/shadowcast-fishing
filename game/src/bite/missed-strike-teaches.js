// A missed strike is information, not punishment: the fish stays
// near the tip, warier, and the next ring comes one beat later.
export function afterMiss(species, misses = 1) {
  return {
    wariness: Math.min(3, misses),
    nextRingDelayMs: 300 * misses,
    text: misses >= 3
      ? `${species.name} has learned your shadow — move spot`
      : `${species.name} circles back, warier by ${misses}`,
  };
}
export function missLesson(grade) {
  return grade.startsWith("early")
    ? "lesson: first ring is curiosity, never hook it"
    : "lesson: third ring is gone, hook the second";
}
