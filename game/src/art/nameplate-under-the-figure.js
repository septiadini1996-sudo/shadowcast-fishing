// Nameplate under the figure: the keeper and the fish are named
// in the frame, so the scene reads as characters, not shapes.
export const nameplate = (x, y, text) =>
  `<g><rect x="${x - 92}" y="${y}" width="184" height="30" rx="15" fill="#fff7e6" stroke="#241436" stroke-width="3"/><text x="${x}" y="${y + 21}" text-anchor="middle" font-size="15" font-weight="900" fill="#241436">${text}</text></g>`;

export function plateWidth(label = "MIRA · SHADOW KEEPER") {
  return Math.round(40 + label.length * 8.5);
}
export const plateFitsDock = (label) => plateWidth(label) <= 260;
export const plateLine = (label = "MIRA · SHADOW KEEPER") =>
  `NAMEPLATE ${label} · ${plateWidth(label)}px`;
