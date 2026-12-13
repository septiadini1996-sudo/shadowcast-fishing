// Boots planted wide: the keeper never slides on the wet dock.
export function keeperBootsSVG() {
  return `<path class="ink" fill="#3a2a1e" d="M-42 164 L-7 164 L-4 184 L-48 184 Z"/>
  <path class="ink" fill="#2b1d3a" d="M11 164 L47 164 L54 184 L9 184 Z"/>
  <path d="M-38 171 h28 M16 171 h28" stroke="#ffd166" stroke-width="4" stroke-linecap="round"/>
  <ellipse cx="-30" cy="188" rx="34" ry="5" fill="rgba(255,247,230,.28)"/>
  <ellipse cx="34" cy="188" rx="34" ry="5" fill="rgba(255,247,230,.2)"/>`;
}
export function stanceWidth(kg = 2.4) {
  const cm = Math.round(54 + kg * 3);
  return { cm, text: `STANCE ${cm}cm · NO SLIDE` };
}
