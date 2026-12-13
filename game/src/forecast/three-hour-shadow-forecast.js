// NOW, NEXT, THEN: waiting priced in metres.
import { planCast } from "../cast/cast-plus-shadow-equals-tip.js";
export function forecast(lure, hour) {
  return [0, 1, 2].map((d) => {
    const h = Math.min(18, hour + d);
    const p = planCast(lure, h);
    return { label: d === 0 ? "NOW" : d === 1 ? "NEXT" : "THEN", hour: h, ...p };
  });
}
export const forecastLine = (f) =>
  f.map((x) => `${x.label} ${x.hour}:00 SHADOW ${x.shadow}m`).join(" · ");
