// Waiting is a move with a price: one hour buys metres of shadow
// and sells daylight, casts left, and shop prices at the same time.
import { shadowAt } from "../data/twelve-lake-hours-move-the-sun.js";
export function waitTrade(hour, castsLeft) {
  const now = shadowAt(hour);
  const next = shadowAt(Math.min(18, hour + 1));
  return {
    gainMetres: next - now,
    daylightLeft: Math.max(0, 18 - hour),
    castsLeft,
    text: next > now
      ? `WAIT 1h → SHADOW +${next - now}m · ${Math.max(0, 18 - hour - 1)}h of light left`
      : `WAIT 1h → SHADOW ${next - now}m · noon eats the tip`,
  };
}
export function bestHourAhead(hour) {
  let best = hour, bestShadow = shadowAt(hour);
  for (let h = hour; h <= 18; h += 1) {
    if (shadowAt(h) > bestShadow) { best = h; bestShadow = shadowAt(h); }
  }
  return { hour: best, shadow: bestShadow };
}
