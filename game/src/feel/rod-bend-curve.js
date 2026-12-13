// Feel: the rod bend is a curve the eye can read — tip down,
// belly loaded, butt steady. Bend depth prints the fish's weight.
export function rodBend(kg) {
  const bend = Math.min(64, Math.round(14 + kg * 9));
  return { bend,
    path: `M0 0 Q ${bend} ${-bend / 2} ${bend * 2} ${bend / 3}`,
    text: kg >= 4 ? "ROD DOUBLED — LEGEND WEIGHT"
      : kg >= 2 ? "ROD LOADED — REAL FISH" : "ROD TIPS — SMALL AND QUICK" };
}
export function bendForGold(gold) {
  return rodBend(gold / 45);
}

export function bendPath(kg = 11.7, x = 212, y = 346) {
  const drop = Math.round(Math.min(46, 10 + kg * 2.2) * 1.4);
  return `M${x} ${y} Q${x + 136} ${y - 54} ${x + 280} ${y - 108 + drop / 3}`;
}
export const bendReadsAtGlance = (kg = 11.7) => kg >= 5;
