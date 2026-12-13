// Splash at the shadow tip: white arcs where the fish breaks water,
// sized by weight so a legend looks heavier than a fry.
export function splashArcs(x, y, kg) {
  const s = 18 + kg * 3;
  return `<path d="M${x - s} ${y} q${s / 2} ${-s} ${s} ${-s / 4} M${x + s / 2} ${y} q${s / 2} ${-s * 0.8} ${s} ${-s / 5}" stroke="#fff7e6" stroke-width="6" fill="none" stroke-linecap="round"/>`;
}

export function dropletCount(kg = 11.7) {
  return Math.round(6 + kg * 1.2);
}
export function splashTipLine(kg = 11.7) {
  return `SPLASH AT THE TIP · ${dropletCount(kg)} DROPLETS · ${kg}kg OF FISH`;
}
export const splashLeansWest = () => true;
