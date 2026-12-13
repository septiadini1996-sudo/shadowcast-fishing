// The decision, printed: cast now for the fish at this tip, or
// wait an hour for the longer shadow and the deeper fish.
import { shadowAt } from "../data/twelve-lake-hours-move-the-sun.js";
import { bandForTip } from "../shadow/tip-depth-decides-species.js";
export function castNowOrWait(lure, hour) {
  const nowTip = lure.cast + shadowAt(hour);
  const nextTip = lure.cast + shadowAt(Math.min(18, hour + 1));
  const nowBand = bandForTip(nowTip).name;
  const nextBand = bandForTip(nextTip).name;
  return { nowTip, nextTip, nowBand, nextBand,
    text: `CAST NOW TIP ${nowTip}m ${nowBand.toUpperCase()} · OR WAIT TIP ${nextTip}m ${nextBand.toUpperCase()}` };
}
export function waitWins(lure, hour) {
  const p = castNowOrWait(lure, hour);
  return p.nextBand !== p.nowBand && p.nextTip > p.nowTip;
}
