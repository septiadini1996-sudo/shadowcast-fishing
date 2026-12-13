// Bite rings expand from the tip so the eye lands on the strike.
export function ringRadii(step = 2) {
  return [0, 1, 2].map((i) => 16 + (step + i) * 14);
}
export function ringLine(step = 2) {
  return `RINGS ${ringRadii(step).join(" · ")}px FROM TIP`;
}
