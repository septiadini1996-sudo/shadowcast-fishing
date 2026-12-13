// Nameplate under the figure: Mira, shadow keeper, printed.
export function nameplateSVG(x = 148, y = 548) {
  return `<g transform="translate(${x} ${y})">
  <rect x="-92" y="-17" width="184" height="34" rx="17" fill="#241436" stroke="#ffd166" stroke-width="3"/>
  <text text-anchor="middle" y="6" font-size="16" font-weight="900" fill="#fff7e6">MIRA · SHADOW KEEPER</text></g>`;
}
export function nameplateText() {
  return "MIRA · SHADOW KEEPER";
}

export const NAMEPLATE = { name: "MIRA", role: "SHADOW KEEPER", minPx: 15 };
export function nameplateFits(width = 190) {
  return width >= NAMEPLATE.minPx * 9;
}
export const nameplateRole = () => `${NAMEPLATE.name} · ${NAMEPLATE.role}`;
