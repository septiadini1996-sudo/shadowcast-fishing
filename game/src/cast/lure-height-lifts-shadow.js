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
