// Shop prices move with the same clock as the sun: morning buyers
// pay for freshness, evening buyers pay for legend stories.
export function priceFactor(hour) {
  if (hour <= 9) return 1.1;
  if (hour <= 13) return 0.9;
  if (hour <= 16) return 1.0;
  return 1.25;
}
export function sellPrice(gold, hour) {
  return Math.round(gold * priceFactor(hour));
}
export function priceLine(gold, hour) {
  return `SELL NOW ${sellPrice(gold, hour)} GOLD · ${hour}:00 MARKET ×${priceFactor(hour)}`;
}
