// The market crowd moves with the sun: noon buyers pay for lunch
// fish, the sunset crowd pays for a story. Selling is a timing move.
const CROWD = { 6: 0.9, 7: 1.0, 8: 1.05, 9: 1.1, 10: 1.15, 11: 1.25,
  12: 1.3, 13: 1.2, 14: 1.1, 15: 1.05, 16: 1.0, 17: 1.15, 18: 1.35 };
export const crowdAt = (hour) => CROWD[hour] || 1;
export function crowdPrice(gold, hour) {
  return Math.round(gold * crowdAt(hour));
}
export function crowdLine(gold, hour) {
  return `market ×${crowdAt(hour).toFixed(2)} · sell ${crowdPrice(gold, hour)} gold`;
}
export const bestSellHour = () =>
  Object.entries(CROWD).sort((a, b) => b[1] - a[1])[0][0];
