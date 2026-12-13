// After the hook, tension is a window: too slack and the fish
// shakes the shadow loose, too tight and the line sings then snaps.
export function tensionWindow(species, form = "Adult") {
  const weight = species.gold / 40;
  const low = Math.round(30 + weight * 4);
  const high = Math.round(78 - (form === "Legend" ? 12 : 0));
  return { low, high, text: `TENSION ${low}–${high} · HOLD THE WINDOW` };
}
export function tensionState(value, species, form) {
  const w = tensionWindow(species, form);
  if (value < w.low) return "slack — it is shaking free";
  if (value > w.high) return "singing — the line will snap";
  return "in the window — rod bent, fish coming";
}
