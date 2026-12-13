// Shop prices by hour: evening fish fetch more, noon fish less.
// One clock for every price in the game: sellPrice in
// price-by-hour-demand.js, so log, hold line and shop agree.
import { sellPrice, priceFactor } from "./price-by-hour-demand.js";
export function priceAtHour(gold, hour) {
  const price = sellPrice(gold, hour);
  return price;
}
export const priceNote = (hour) =>
  `Market ×${priceFactor(hour)} at ${hour}:00`;

export function priceTable(gold = 130) {
  return [12, 14, 16, 17, 18].map((hour) => ({
    hour, price: priceAtHour(gold, hour), note: priceNote(hour),
  }));
}
export const priceTableLine = (gold = 130) =>
  priceTable(gold).map((r) => `${r.hour}:00 ${r.price}`).join(" · ");
