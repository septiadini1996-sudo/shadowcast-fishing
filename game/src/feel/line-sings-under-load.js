// Feel: a loaded line sings. Pitch rises with tension, and the
// keeper's hands answer before the player's eyes do.
export function linePitch(tension) {
  const hz = Math.round(180 + tension * 6);
  return { hz,
    text: tension > 75 ? "LINE SCREAMING — EASE OFF"
      : tension > 45 ? "LINE SINGING — FISH ON" : "LINE QUIET — NO WEIGHT" };
}
export function pluckNote(hour) {
  const scale = ["C4", "D4", "E4", "G4", "A4", "C5"];
  return scale[Math.abs(hour) % scale.length];
}
