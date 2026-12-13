// The sun angle is the first system: a low sun throws a long shadow.
// Every lake hour maps to an angle, and the angle stretches the tip.
const ANGLES = { 6: 12, 7: 20, 8: 28, 9: 38, 10: 48, 11: 58, 12: 62,
  13: 52, 14: 42, 15: 32, 16: 24, 17: 15, 18: 7 };
export function sunAngle(hour) {
  return ANGLES[hour] ?? 24;
}
export function shadowStretch(hour, lureHeight = 1) {
  const radians = (sunAngle(hour) * Math.PI) / 180;
  const stretch = lureHeight / Math.tan(radians);
  return Math.round(stretch * 10) / 10;
}
export function sunLabel(hour) {
  if (hour <= 7) return "low east, long pale shadow";
  if (hour <= 10) return "climbing, shadow shrinking";
  if (hour <= 12) return "noon glare, shadow under the lure";
  if (hour <= 15) return "leaning west, shadow growing";
  if (hour <= 17) return "golden hour, shadow reaching deep";
  return "sunset spear, longest shadow of the day";
}
