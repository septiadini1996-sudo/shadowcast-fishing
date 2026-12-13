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

export const DEMAND_CURVE = [7, 9, 11, 13, 15, 16, 17, 18]
  .map((hour) => ({ hour, factor: priceFactor(hour) }));
export const demandLine = () =>
  DEMAND_CURVE.map((d) => `${d.hour}:00 ×${d.factor}`).join(" · ");
export const sunsetIsPeak = () => priceFactor(18) >= priceFactor(16);
