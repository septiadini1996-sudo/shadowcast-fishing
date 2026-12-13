// Mira the shadow keeper, drawn to Cio's recipe: one big iconic
// silhouette, saturated flat colour, firm dark contour, two-level
// cel shade, theme detail only where it tells the story — scarf,
// creel with a fish tail, hand on the rod, boots on the dock.
import { keeperBraidSVG } from "./keeper-braid-and-hat-band.js";
import { keeperCreelSVG } from "./keeper-creel-weave-and-catch.js";
import { keeperScarfSVG } from "./keeper-scarf-fringe-in-wind.js";
import { keeperBootsSVG } from "./keeper-boots-on-wet-dock.js";
export function keeperSVG(x = 120, y = 300, s = 1, caught = 3) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="6" cy="186" rx="88" ry="13" fill="rgba(20,10,40,.38)"/>
  ${keeperBraidSVG()}
  <path class="ink" fill="#2e7d6b" d="M-36 168 L-30 82 L34 82 L44 168 L16 168 L5 112 L-9 168 Z"/>
  <path fill="#226354" d="M5 82 L34 82 L44 168 L16 168 L5 112 Z"/>
  <path class="ink" fill="#3a2a1e" d="M-40 168 L-8 168 L-6 182 L-44 182 Z"/>
  <path class="ink" fill="#3a2a1e" d="M12 168 L46 168 L52 182 L10 182 Z"/>
  <path class="ink" fill="#f7a54b" d="M-46 90 Q-52 14 0 4 Q52 14 46 90 L30 100 L-30 100 Z"/>
  <path fill="#e08a3a" d="M0 4 Q52 14 46 90 L30 100 L0 100 Z"/>
  <path d="M0 22 L0 96" stroke="#241436" stroke-width="4"/>
  <rect class="thin" x="-38" y="62" width="24" height="20" rx="4" fill="#e08a3a"/>
  <rect x="-34" y="86" width="68" height="10" fill="#7a4a21"/>
  <rect class="thin" x="-7" y="85" width="16" height="12" fill="#ffd166"/>
  <path class="ink" fill="#7fd1c0" d="M-26 8 Q0 26 28 6 L34 24 Q2 44 -32 26 Z"/>
  ${keeperScarfSVG(2)}
  <circle class="ink" cx="-38" cy="-34" r="15" fill="#4a2c1a"/>
  <circle class="ink" cx="2" cy="-28" r="36" fill="#ffd9b3"/>
  <path fill="#f0bd8f" d="M2 -64 a36 36 0 0 1 0 72 Z"/>
  <path class="ink" fill="#c0392b" d="M-46 -40 Q2 -84 52 -40 L64 -30 Q2 -52 -40 -28 Z"/>
  <path fill="#96281b" d="M2 -70 Q34 -62 52 -40 L64 -30 Q30 -46 2 -50 Z"/>
  <circle cx="15" cy="-30" r="5.5" fill="#241436"/>
  <path d="M6 -46 Q16 -50 24 -45" fill="none" stroke="#241436" stroke-width="4" stroke-linecap="round"/>
  <path d="M8 -9 Q20 -3 29 -11" fill="none" stroke="#241436" stroke-width="4" stroke-linecap="round"/>
  <circle cx="27" cy="-17" r="7" fill="#f2a0a0" opacity=".85"/>
  <path class="ink" fill="#f7a54b" d="M36 30 Q74 28 96 2 L112 12 Q92 46 46 58 Z"/>
  <path class="ink" fill="#e08a3a" d="M38 56 Q58 66 54 84 L38 92 Q28 72 30 60 Z"/>
  <circle class="ink" cx="104" cy="10" r="10" fill="#ffd9b3"/>
  <circle class="ink" cx="48" cy="88" r="9" fill="#f0bd8f"/>
  <path class="ink" fill="#8a5a2b" d="M-48 44 L-78 96 L-52 110 L-28 62 Z"/>
  ${keeperCreelSVG(caught)}
  ${keeperBootsSVG()}
  </g>`;
}
export const keeperName = "MIRA, SHADOW KEEPER";
