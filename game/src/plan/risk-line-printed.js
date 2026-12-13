// The risk line prints what can go wrong before you commit:
// wind drift, cloud dimming, and the metres still short of deep.
import { windDrift } from "../cast/wind-drifts-the-line.js";
import { weatherTip } from "../shadow/cloud-dims-the-tip.js";
import { metresToDeep } from "../shadow/tip-depth-decides-species.js";
export function riskLine(tipMetres, hour) {
  const wind = windDrift(hour);
  const sky = weatherTip(tipMetres, hour);
  const short = metresToDeep(sky.metres);
  return {
    wind, sky, short,
    text: short > 0
      ? `RISK · ${wind.text} · ${sky.sky.name.toUpperCase()} TIP ${sky.metres}m · ${short}m SHORT OF DEEP`
      : `RISK · ${wind.text} · TIP ${sky.metres}m IN DEEP WATER`,
  };
}
