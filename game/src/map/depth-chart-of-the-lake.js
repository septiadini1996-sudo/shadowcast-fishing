// The depth chart prints the lake in bands: where the tip must
// land for shallow safety, mid contest, and deep legend water.
import { DEPTH_BANDS } from "../shadow/tip-depth-decides-species.js";
export function depthChart() {
  return DEPTH_BANDS.map((b) => ({
    band: b.name,
    range: `${b.min}–${b.max}m`,
    text: `${b.name.toUpperCase()} ${b.min}–${b.max}m · ${b.risk}`,
  }));
}
export function chartLine() {
  return depthChart().map((r) => r.text).join(" · ");
}
