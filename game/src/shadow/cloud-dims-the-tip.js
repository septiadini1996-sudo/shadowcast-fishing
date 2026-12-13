// Weather bends light: cloud dims the tip, wind roughens it, clear
// sky sharpens it. The forecast prices weather in metres of shadow.
export const SKIES = [
  { name: "clear", tipFactor: 1.0, note: "tip sharp as a knife" },
  { name: "thin cloud", tipFactor: 0.85, note: "tip soft at the edges" },
  { name: "thick cloud", tipFactor: 0.55, note: "tip barely a smudge" },
  { name: "wind ripple", tipFactor: 0.9, note: "tip dances, rings lie" },
  { name: "golden calm", tipFactor: 1.15, note: "tip longer than the lure" },
];
export function skyForHour(hour) {
  return SKIES[Math.abs(hour * 7) % SKIES.length];
}
export function weatherTip(tipMetres, hour) {
  const sky = skyForHour(hour);
  return { metres: Math.round(tipMetres * sky.tipFactor), sky };
}
