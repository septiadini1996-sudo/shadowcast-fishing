// Landing splash crown scales with the fish that made it.
export function splashCrownSVG(x = 812, y = 520, kg = 2.4) {
  const h = Math.round(18 + kg * 4);
  return `<path d="M${x - 58} ${y} q18 ${-h} 36 -8 M${x + 22} ${y} q18 ${-h} 38 -6" stroke="#fff7e6" stroke-width="6" fill="none" stroke-linecap="round"/>
  <circle cx="${x - 30}" cy="${y - h}" r="5" fill="#dff6ff"/><circle cx="${x + 44}" cy="${y - h + 6}" r="5" fill="#dff6ff"/>`;
}
export function crownHeight(kg = 2.4) {
  return Math.round(18 + kg * 4);
}
