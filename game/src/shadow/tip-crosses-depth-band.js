// The tip crosses a depth band at a knowable hour: cast plus the
// stretching shadow reaches deep water, then legend water, on time.
import { HOURS } from "../data/twelve-lake-hours-move-the-sun.js";
export const BANDS = [
  { name: "SAFE", min: 0, max: 15 },
  { name: "CONTESTED", min: 16, max: 24 },
  { name: "LEGEND DEEP", min: 25, max: 60 },
];
export function bandAt(tip) {
  return BANDS.find((b) => tip >= b.min && tip <= b.max) || BANDS[2];
}
export function crossingHour(cast, bandMin) {
  const hit = HOURS.find((h) => cast + h.shadow >= bandMin);
  return hit ? hit.h : null;
}
export function crossingLine(lure, hour) {
  const deepAt = crossingHour(lure.cast, 25);
  const legendTip = lure.cast + 24;
  const deep = deepAt === null ? "DEEP never today"
    : hour >= deepAt ? `DEEP since ${deepAt}:00` : `DEEP at ${deepAt}:00`;
  return `${deep} · sunset tip ${legendTip}m`;
}
