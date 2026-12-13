// Hook window, not mashing: one press, on the right ring.
// Mash and the shadow breaks; read and the fish is already yours.
import { strikeWindowMs } from "./strike-window-by-species.js";
export function hookWindow(fish) {
  const widthMs = strikeWindowMs(fish);
  return { open: fish.ring, widthMs,
    rule: "One press. The ring tells you when." };
}
export const mashPenalty = "Mashing breaks the shadow — the fish spooks.";

export function pressVerdict(presses = 1, windowMs = 660) {
  const verdict = presses === 1 ? "READ" : presses === 2 ? "RUSHED" : "SPOOKED";
  return { presses, windowMs, verdict,
    text: `${presses} PRESS IN ${windowMs}ms · ${verdict}` };
}
export const mashSpooks = (presses = 3) => presses >= 3;
