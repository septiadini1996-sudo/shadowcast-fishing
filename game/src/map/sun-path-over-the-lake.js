// Sun path over the lake: where the light will stand each hour,
// and which spots gain a long shadow as the day leans west.
import { HOURS } from "../data/twelve-lake-hours-move-the-sun.js";
export const sunPathPoints = () => HOURS.map((h, i) => ({
  hour: h.h, x: 80 + i * 72, y: 300 - Math.sin((i / 12) * Math.PI) * 190, shadow: h.shadow,
}));
export const bestHourFor = (depth) =>
  depth === "deep" ? 18 : depth === "mid" ? 16 : 9;

export function shadowBudget(cast = 18) {
  const points = sunPathPoints();
  return { hours: points.length, longest: cast + Math.max(...points.map((pt) => pt.shadow)),
    text: `SHADOW BUDGET · ${points.length} HOURS OF LIGHT` };
}
export const bestHourLine = (depth = "deep") =>
  `BEST HOUR ${bestHourFor(depth)}:00 FOR ${depth.toUpperCase()} WATER`;
