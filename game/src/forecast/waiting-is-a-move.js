// Waiting is a move: pass an hour, gain shadow metres, lose daylight.
// The forecast prices it before you choose, every single cast.
import { waitingPays } from "../shadow/sun-stretches-the-shadow.js";
export const waitDecision = (hour) => {
  const w = waitingPays(hour);
  return { ...w, text: w.worthIt ? `WAIT: +${w.gain}m shadow` : "CAST: waiting gains little" };
};
