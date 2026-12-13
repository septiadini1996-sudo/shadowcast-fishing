// Dock planks answer Mira's stance shift on the hook set.
export function plankCreak(kg = 2.4) {
  const planks = Math.min(6, 2 + Math.round(kg / 2));
  return { planks, text: `${planks} PLANKS CREAK · KEEPER HOLDS` };
}
export function dockSafe(kg = 2.4) {
  return plankCreak(kg).planks <= 6;
}
