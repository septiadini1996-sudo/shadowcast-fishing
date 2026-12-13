// Dart lures fly far and throw a long thin shadow: deep hunters
// read it as a fleeing fish and strike the tip hard.
import { lureByKind } from "../data/forty-eight-lures-cast-the-silhouette.js";
export const dartLures = () => lureByKind("dart");
export const dartNote = "Longest cast, thinnest shadow, deepest tip.";

export function dartWindow(tip = 29) {
  const ms = tip >= 25 ? 660 : tip >= 16 ? 820 : 980;
  return { tip, ms, text: `DART TIP ${tip}m · STRIKE WINDOW ${ms}ms` };
}
export const dartCount = () => dartLures().length;
export const dartCastRange = () => {
  const casts = dartLures().map((l) => l.cast);
  return { min: Math.min(...casts), max: Math.max(...casts) };
};
