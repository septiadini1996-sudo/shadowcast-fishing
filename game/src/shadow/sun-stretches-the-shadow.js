// The sun stretches the shadow: one hour of waiting is a longer cast
// that no arm can throw. Sunset is the longest rod on the lake.
import { shadowAt, nextHours } from "../data/twelve-lake-hours-move-the-sun.js";
export function shadowLength(hour, weatherMod = 0) {
  return Math.max(1, shadowAt(hour) + weatherMod);
}
export function waitingPays(hour) {
  const now = shadowLength(hour);
  const later = shadowLength(Math.min(18, hour + 1));
  return { now, later, gain: later - now, worthIt: later - now >= 4 };
}
export const sunPath = (hour) => nextHours(hour, 3);
