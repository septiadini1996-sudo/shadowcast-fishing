// Dock planks answer Mira's stance shift on the hook set.
export function plankCreak(kg = 2.4) {
  const planks = Math.min(6, 2 + Math.round(kg / 2));
  return { planks, text: `${planks} PLANKS CREAK · KEEPER HOLDS` };
}
export function dockSafe(kg = 2.4) {
  return plankCreak(kg).planks <= 6;
}

export function plankBend(kg = 11.7) {
  const mm = Math.round(2 + kg * 0.7);
  return { mm, text: `DOCK PLANKS BEND ${mm}mm UNDER THE FIGHT` };
}
export const dockHolds = (kg = 11.7) => plankBend(kg).mm <= 14;
