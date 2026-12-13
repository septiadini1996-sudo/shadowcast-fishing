// A lure held high throws a longer shadow than one sunk low:
// rod height is a second, smaller sun you control with your wrist.
export function liftedShadow(shadow, rodHeightM = 1.6) {
  return Math.round((shadow + rodHeightM * 1.25) * 10) / 10;
}
export function liftLine(shadow, rodHeightM = 1.6) {
  const lifted = liftedShadow(shadow, rodHeightM);
  return `rod held ${rodHeightM}m lifts shadow ${shadow}m → ${lifted}m`;
}
export const maxLift = () => liftedShadow(24, 2.4) - 24;

export const LIFT_TABLE = [0, 1, 2, 3].map((rodM) => ({
  rodM, bonus: Math.round(rodM * 1.5),
}));
export function liftForRod(rodM = 2) {
  const row = LIFT_TABLE[Math.min(3, Math.max(0, rodM))];
  return { ...row, text: `ROD +${rodM}m HIGH · SHADOW +${row.bonus}m` };
}
