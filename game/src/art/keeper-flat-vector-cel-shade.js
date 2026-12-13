// The keeper: flat vector cartoon, light cel shading, big silhouette.
// Recipe: silhouette first, saturated flat colour, firm dark contour,
// two-level cel shade, selective theme detail, simple readable face.
export function keeperSVG(x = 120, y = 300, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="10" cy="176" rx="72" ry="14" fill="rgba(20,10,40,.35)"/>
  <path class="ink" fill="#2e7d6b" d="M-34 172 L-26 84 L30 84 L40 172 L14 172 L4 116 L-8 172 Z"/>
  <path fill="#256857" d="M4 84 L30 84 L40 172 L14 172 L4 116 Z"/>
  <path class="ink" fill="#f7a54b" d="M-40 88 Q-44 18 2 10 Q48 18 42 88 L26 96 L-24 96 Z"/>
  <path fill="#e08a3a" d="M2 10 Q48 18 42 88 L26 96 L2 96 Z"/>
  <circle class="ink" cx="2" cy="-26" r="34" fill="#ffd9b3"/>
  <path fill="#f0bd8f" d="M2 -60 a34 34 0 0 1 0 68 Z"/>
  <path class="ink" fill="#c0392b" d="M-44 -38 Q2 -78 48 -38 L38 -26 Q2 -48 -34 -26 Z"/>
  <circle cx="14" cy="-28" r="5" fill="#241436"/>
  <path d="M8 -8 Q20 -2 28 -10" fill="none" stroke="#241436" stroke-width="4" stroke-linecap="round"/>
  <circle cx="26" cy="-16" r="7" fill="#f2a0a0" opacity=".8"/>
  <path class="ink" fill="#f7a54b" d="M34 34 Q78 22 96 -6 L110 4 Q88 44 44 58 Z"/>
  <path class="ink" fill="#8a5a2b" d="M-44 40 L-70 92 L-48 104 L-26 58 Z"/>
  <rect class="thin" x="-76" y="88" width="42" height="34" rx="6" fill="#7a4a21"/>
  <path d="M-76 100 h42" stroke="#ffd166" stroke-width="4"/>
  </g>`;
}
export const keeperName = "MIRA, SHADOW KEEPER";
