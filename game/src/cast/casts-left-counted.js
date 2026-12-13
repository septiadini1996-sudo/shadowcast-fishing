// Casts left are the day's real currency. Every wait, move and
// hook spends against the same counted pool the log prints.
export function castsLine(castsLeft, hour) {
  const light = Math.max(0, 18 - hour);
  return `${castsLeft} CASTS LEFT · ${light}h OF LIGHT`;
}
export function canAffordWait(castsLeft, hour) {
  return castsLeft > 1 && hour < 18;
}
export function dayPressure(castsLeft, hour) {
  if (hour >= 17) return "last light: every cast is a legend cast";
  if (castsLeft <= 2) return "few casts left: wait for the long shadow";
  return "day is young: learn the spots, spend casts freely";
}
