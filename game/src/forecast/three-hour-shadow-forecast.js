import { planCast } from "../cast/cast-plus-shadow-equals-tip.js";
import { weatherAfter } from "../data/one-run-one-day-counted.js";
import { cloudCover } from "./cloud-cover-by-hour.js";
import { sunsetTip } from "./sunset-tip-forecast.js";
import { threeTips } from "./three-hours-three-tips.js";
import { waitPrice } from "./waiting-is-a-move.js";
export function forecast(lure, hour) {
  return [0, 1, 2].filter((d) => hour + d <= 18).map((d) => {
    const weather = weatherAfter(d);
    const p = planCast(lure, hour + d, { weather });
    return { label: d === 0 ? "NOW" : d === 1 ? "NEXT" : "THEN",
      hour: hour + d, cloud: cloudCover(hour + d), ...p };
  });
}
export const forecastLine = (f) =>
  f.map((x) => `${x.label} ${x.hour}:00 SHADOW ${x.shadow}m`).join(" · ");
export function sunsetForecastLine(lure, hour) {
  const now = forecast(lure, hour)[0];
  return `SUNSET TIP ${sunsetTip(lure.cast, now.shadow, hour).tip}m`
    + ` · ${threeTips(lure.cast, now.shadow).length} TIPS AHEAD`
    + ` · WAIT BUYS ${waitPrice(hour).metres}m`;
}
