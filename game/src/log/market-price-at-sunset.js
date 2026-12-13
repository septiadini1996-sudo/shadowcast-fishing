// Sunset pays more; one clock for every price.
import { sellPrice } from "../shop/price-by-hour-demand.js";

export function sunsetPrice(gold = 130, hour = 16) {
  const price = sellPrice(gold, 18);
  const now = sellPrice(gold, hour);
  return { price, now, text: `SUNSET PRICE ${price} GOLD` };
}
export function holdGain(gold = 130, hour = 16) {
  return sellPrice(gold, 18) - sellPrice(gold, hour);
}
export function sunsetLine(gold = 130, hour = 16) {
  const s = sunsetPrice(gold, hour);
  return `NOW ${s.now} \u2192 SUNSET ${s.price} GOLD (+${s.price - s.now})`;
}
