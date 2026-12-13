export function splashCrownSVG(x = 812, y = 520, kg = 2.4) {
  const h = crownHeight(kg);
  const drops = [[-86, -14, 6], [-64, -h, 7], [-34, -h - 16, 6], [0, -h - 24, 8],
    [36, -h - 14, 6], [66, -h, 7], [90, -12, 6], [-50, -26, 5], [52, -28, 5]];
  const sheet = "M" + [-108, -72, -36, 0, 36, 72].map((dx, i) =>
    `${x + dx} ${y + 4} Q${x + dx + 18} ${y - h * 1.6 - i % 3 * 16} ${x + dx + 36} ${y - 9}`).join(" ")
    + ` Q${x} ${y + 20} ${x - 108} ${y + 4}Z`;
  return `<g class="splash-live">
    <ellipse cx="${x}" cy="${y + 6}" rx="${86 + kg * 5}" ry="17" fill="none" stroke="rgba(223,246,255,.85)" stroke-width="6"/>
    <ellipse cx="${x}" cy="${y + 8}" rx="${118 + kg * 5}" ry="23" fill="none" stroke="rgba(223,246,255,.4)" stroke-width="4"/>
    <path d="${sheet}" fill="rgba(174,226,240,.72)" stroke="#241436" stroke-width="3.5" stroke-linejoin="round"/>
    ${[-84, -46, -8, 32, 70].map((dx) =>
      `<ellipse cx="${x + dx}" cy="${y + 2}" rx="24" ry="10" fill="#fff7e6" opacity=".92"/>`).join("")}
    <ellipse cx="${x}" cy="${y + 6}" rx="${62 + kg * 4}" ry="12" fill="rgba(223,246,255,.6)"/>
    ${drops.map(([dx, dy, r]) =>
      `<circle cx="${x + dx}" cy="${y + dy - 14}" r="${r}" fill="#dff6ff" stroke="#241436" stroke-width="2.5"/>`).join("")}</g>`;
}
export const crownHeight = (kg = 2.4) => Math.round(22 + kg * 4.5);
export const foamWidth = (kg = 2.4) => Math.round(172 + kg * 10);
export const splashLine = (kg = 2.4) =>
  `SPLASH CROWN ${crownHeight(kg)}px TALL · FOAM ${foamWidth(kg)}px WIDE`;
