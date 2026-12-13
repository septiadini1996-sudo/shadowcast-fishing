// Hook window, not mashing: one press, on the right ring.
// Mash and the shadow breaks; read and the fish is already yours.
export function hookWindow(fish) {
  return { open: fish.ring, widthMs: fish.depth === "deep" ? 420 : 620,
    rule: "One press. The ring tells you when." };
}
export const mashPenalty = "Mashing breaks the shadow — the fish spooks.";
