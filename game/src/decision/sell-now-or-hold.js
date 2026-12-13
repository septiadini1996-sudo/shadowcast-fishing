// Sell now or hold for sunset: the market pays legend prices at
// 17:00, so a fish in the creel is a timed asset, not dead weight.
import { sellPrice } from "../shop/price-by-hour-demand.js";

export function holdTrade(catch_, hour) {
  const now = sellPrice(catch_.gold, hour);
  const sunset = sellPrice(catch_.gold, 18);
  return { now, sunset, delta: sunset - now,
    text: sunset > now
      ? `HOLD ${catch_.fish.name} TO SUNSET: ${now} → ${sunset} GOLD (+${sunset - now})`
      : `SELL ${catch_.fish.name} NOW: ${now} GOLD, sunset pays no more` };
}
export function creelHoldValue(log, hour) {
  return log.reduce((sum, c) => sum + holdTrade(c, hour).delta, 0);
}
