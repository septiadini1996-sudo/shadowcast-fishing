// Forecast chips: NOW, NEXT, THEN — shadow metres and the band
// each hour opens, counted from the same sun the cover prints.
import { nextHours } from "../data/twelve-lake-hours-move-the-sun.js";
import { bandForTip } from "../shadow/tip-depth-decides-species.js";
export function forecastChips(lure, hour) {
  const labels = ["NOW", "NEXT", "THEN"];
  return nextHours(hour, 3).map((h, i) => {
    const tip = lure.cast + h.shadow;
    return { label: labels[i], hour: h.h, shadow: h.shadow, tip,
      band: bandForTip(tip).name,
      text: `${labels[i]} ${h.label} SHADOW ${h.shadow}m TIP ${tip}m ${bandForTip(tip).name.toUpperCase()}` };
  });
}
export function forecastLine(lure, hour) {
  return forecastChips(lure, hour).map((c) => c.text).join(" · ");
}
