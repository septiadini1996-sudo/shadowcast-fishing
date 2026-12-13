// The bite is read in rings: first curiosity, second strike,
// third gone. The window shrinks for deep fish and legend forms.
export function ringWindow(species, form = "Adult") {
  const base = species.depth === "deep" ? 900
    : species.depth === "mid" ? 1200 : 1500;
  const formCut = form === "Legend" ? 350 : form === "Shadow-fed" ? 200 : 0;
  return Math.max(400, base - formCut);
}
export function ringAt(elapsedMs, species, form) {
  const w = ringWindow(species, form);
  if (elapsedMs < w) return { ring: 1, call: "CURIOSITY — HOLD" };
  if (elapsedMs < w * 2) return { ring: 2, call: "STRIKE — HOOK NOW" };
  return { ring: 3, call: "GONE — THE TIP IS EMPTY" };
}
export function hookGrade(elapsedMs, species, form) {
  const r = ringAt(elapsedMs, species, form).ring;
  return r === 2 ? "perfect read" : r === 1 ? "early, spooked it" : "late, it left";
}
