// Water and sky carry the mood: low sun, reed shore, calm wide water.
// The middle of the frame stays empty so the shadow can be read.
export function lakeSVG() {
  return `<g>
  <circle cx="852" cy="300" r="64" fill="#ffd166"/>
  <circle cx="852" cy="300" r="88" fill="rgba(255,209,102,.28)"/>
  <path fill="#3a2a5e" d="M0 372 Q180 330 360 362 Q560 330 760 360 Q920 338 1024 364 L1024 392 L0 392 Z"/>
  <path fill="#2b1d4e" d="M0 392 L1024 392 L1024 410 Q700 398 420 406 Q180 398 0 408 Z"/>
  ${[60, 110, 940, 985].map((x) => `<path d="M${x} 640 Q${x - 8} 520 ${x + 4} 452" stroke="#1d6f5a" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M${x + 26} 640 Q${x + 34} 540 ${x + 20} 478" stroke="#2e9e7a" stroke-width="7" fill="none" stroke-linecap="round"/>`).join("")}
  ${[240, 520, 760].map((y, i) => `<path d="M${120 + i * 260} ${y + 220} q60 -8 120 0" stroke="rgba(255,247,230,.35)" stroke-width="4" fill="none" stroke-linecap="round"/>`).join("")}
  <path d="M700 150 q14 -12 28 0 q14 -12 28 0" stroke="#241436" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M760 116 q11 -9 22 0 q11 -9 22 0" stroke="#241436" stroke-width="3" fill="none" stroke-linecap="round"/>
  </g>`;
}
export const dockSVG = () => `<g>
  <path class="ink" fill="#8a5a2b" d="M0 512 L300 512 L330 576 L0 576 Z"/>
  <path d="M20 512 L44 576 M110 512 L128 576 M200 512 L212 576" stroke="#6b421c" stroke-width="6"/>
  <rect class="thin" x="36" y="560" width="22" height="52" fill="#6b421c"/>
  <rect class="thin" x="252" y="560" width="22" height="52" fill="#6b421c"/>
  </g>`;
