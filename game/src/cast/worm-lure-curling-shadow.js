// Worm lures sink slow and throw a curling shadow: bottom fish
// follow the curl down and strike where it ends.
import { lureByKind } from "../data/forty-eight-lures-cast-the-silhouette.js";
export const wormLures = () => lureByKind("worm");
export const wormNote = "Slow curling shadow for bottom species.";

export function wormCurl(depthM = 6) {
  const turns = Math.max(1, Math.round(depthM / 2));
  return { turns, text: `WORM SHADOW CURLS ${turns} TURNS TO THE BOTTOM` };
}
export const wormCount = () => wormLures().length;
export const wormSinkSeconds = (depthM = 6) => depthM * 2;
