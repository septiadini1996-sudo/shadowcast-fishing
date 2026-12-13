export function splashCrownSVG(x = 812, y = 520, kg = 2.4) {
  const h = crownHeight(kg);
  const drops = [[-86, -14, 6], [-64, -h, 7], [-34, -h - 16, 6], [0, -h - 24, 8],
    [36, -h - 14, 6], [66, -h, 7], [90, -12, 6], [-50, -26, 5], [52, -28, 5]];
  const arcs = [[-92, -30], [-58, -h - 8], [-18, -h - 22], [24, -h - 20], [62, -h - 6], [94, -28]]
    .map(([dx, dy]) => `M${x + dx} ${y} q${dx < 0 ? -14 : 14} ${dy} ${dx < 0 ? -26 : 26} ${dy + 18}`).join(" ");
  return `<g class="splash-live"><ellipse cx="${x}" cy="${y + 6}" rx="${86 + kg * 5}" ry="17" fill="none"
      stroke="rgba(223,246,255,.85)" stroke-width="6"/>
    <ellipse cx="${x}" cy="${y + 8}" rx="${118 + kg * 5}" ry="23" fill="none"
      stroke="rgba(223,246,255,.4)" stroke-width="4"/>
    <ellipse cx="${x}" cy="${y + 4}" rx="${62 + kg * 4}" ry="13" fill="rgba(223,246,255,.55)"/>
    <path d="${arcs}" stroke="#241436" stroke-width="11" fill="none" stroke-linecap="round" opacity=".35"/>
    <path d="${arcs}" stroke="#fff7e6" stroke-width="7" fill="none" stroke-linecap="round"/>
    ${drops.map(([dx, dy, r]) =>
      `<circle cx="${x + dx}" cy="${y + dy}" r="${r}" fill="#dff6ff" stroke="#241436" stroke-width="2.5"/>`).join("")}</g>`;
}
export function crownHeight(kg = 2.4) {
  const height = Math.round(22 + kg * 4.5);
  return height;
}
export function foamWidth(kg = 2.4) {
  return Math.round(172 + kg * 10);
}
export const splashLine = (kg = 2.4) =>
  `SPLASH CROWN ${crownHeight(kg)}px TALL · FOAM ${foamWidth(kg)}px WIDE`;
