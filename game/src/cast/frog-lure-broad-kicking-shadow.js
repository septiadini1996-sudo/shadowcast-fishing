// Frog shadow kicks broad; ambush fish cannot leave it.
import { lureByKind } from "../data/forty-eight-lures-cast-the-silhouette.js";
export const frogLures = () => lureByKind("frog");
export const frogNote = "Broad kicking shadow for ambush species.";

export function frogKick(hour = 16) {
  const kicks = hour >= 17 ? 3 : 2;
  return { kicks, text: `FROG SHADOW KICKS ${kicks}× · SURFACE FISH RISE` };
}
export const frogCount = () => frogLures().length;
export const frogBestHour = () => 17;
