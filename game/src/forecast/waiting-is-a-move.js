// Waiting is a move: pass an hour, gain shadow metres, lose daylight.
// The forecast prices it before you choose, every single cast.
import { waitingPays } from "../shadow/sun-stretches-the-shadow.js";
export const waitDecision = (hour) => {
  const w = waitingPays(hour);
  return { ...w, text: w.worthIt ? `WAIT: +${w.gain}m shadow` : "CAST: waiting gains little" };
};

export function waitPrice(hour = 16) {
  const metres = hour >= 17 ? 7 : hour >= 15 ? 6 : 2;
  return { hour, metres, text: `WAIT 1H AT ${hour}:00 BUYS +${metres}m OF SHADOW` };
}
export const waitBuysShadow = (hour = 16) => waitPrice(hour).metres >= 6;
