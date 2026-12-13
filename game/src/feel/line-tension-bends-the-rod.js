// Line tension bends the rod: the fight is visible in the frame.
// Heavier fish, deeper bend, tighter line, bigger splash at the tip.
export function rodBend(fish) {
  const kg = fish.kg;
  return { bend: Math.min(46, 10 + kg * 2.2), tension: Math.min(100, 30 + kg * 4),
    label: kg >= 10 ? "ROD DOUBLE" : kg >= 5 ? "ROD BENT" : "ROD TIGHT" };
}
export const splashSize = (fish) => 26 + fish.kg * 4;

export function tipDropPx(fish) {
  return Math.round(rodBend(fish).bend * 1.6);
}
export function tensionLine(fish) {
  const r = rodBend(fish);
  return `${r.label} · TENSION ${Math.round(r.tension)} · TIP DROPS ${tipDropPx(fish)}px`;
}
export const rodSurvives = (fish) => rodBend(fish).tension < 100;
