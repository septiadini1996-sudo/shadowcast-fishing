// Shop prices by hour: evening fish fetch more, noon fish less.
// Waiting for sunset pays twice — bigger fish, better price.
export function priceAtHour(gold, hour) {
  const mult = hour >= 17 ? 1.4 : hour >= 15 ? 1.2 : hour <= 11 ? 0.8 : 1;
  return Math.round(gold * mult);
}
export const priceNote = (hour) =>
  hour >= 17 ? "Sunset prices: +40%" : hour >= 15 ? "Golden prices: +20%" : "Day prices";
