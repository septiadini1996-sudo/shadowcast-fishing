import { keeperBraidSVG } from "./keeper-braid-and-hat-band.js";
import { keeperCreelSVG } from "./keeper-creel-weave-and-catch.js";
import { keeperScarfSVG } from "./keeper-scarf-fringe-in-wind.js";
import { keeperBootsSVG } from "./keeper-boots-on-wet-dock.js";
export function keeperSVG(x = 120, y = 300, s = 1, caught = 3) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="6" cy="186" rx="88" ry="13" fill="rgba(20,10,40,.38)"/>
  ${keeperBraidSVG()}
  <path class="ink" fill="#2e7d6b" d="M-36 168 L-30 82 L34 82 L44 168 L16 168 L5 112 L-9 168Z"/>
  <path fill="#226354" d="M5 82 L34 82 L44 168 L16 168 L5 112Z"/>
  <path d="M-20 92 L-16 160 M26 92 L32 160" stroke="rgba(20,10,40,.35)" stroke-width="3"/>
  <g class="ink" fill="#3a2a1e"><path d="M-40 168 L-8 168 L-6 182 L-44 182Z"/>
  <path d="M12 168 L46 168 L52 182 L10 182Z"/></g>
  <path class="ink" fill="#f7a54b" d="M-46 90 Q-52 14 0 4 Q52 14 46 90 L30 100 L-30 100Z"/>
  <path fill="#e08a3a" d="M0 4 Q52 14 46 90 L30 100 L0 100Z"/>
  <path d="M-44 34 Q0 48 44 34 M-46 58 Q0 72 46 58" fill="none" stroke="rgba(122,74,33,.45)" stroke-width="3"/>
  <rect class="thin" x="16" y="64" width="17" height="15" rx="3" fill="#2e9e7a"/>
  <path d="M18 67 h13 M18 76 h13" stroke="#fff7e6" stroke-width="2" stroke-dasharray="3 3"/>
  <path d="M0 22 L0 96" stroke="#241436" stroke-width="4"/>
  <path d="M5 26 L5 92" stroke="#7a4a21" stroke-width="3" stroke-dasharray="4 4"/>
  <rect class="thin" x="-38" y="62" width="24" height="20" rx="4" fill="#e08a3a"/>
  <rect x="-34" y="86" width="68" height="10" fill="#7a4a21"/>
  <rect class="thin" x="-7" y="85" width="16" height="12" fill="#ffd166"/>
  <path class="ink" fill="#7fd1c0" d="M-26 8 Q0 26 28 6 L34 24 Q2 44-32 26Z"/>
  ${keeperScarfSVG(2)}
  <circle class="ink" cx="-38" cy="-34" r="15" fill="#4a2c1a"/>
  <path d="M-30-54 Q-42-8-31 34" fill="none" stroke="#4a2c1a" stroke-width="8" stroke-linecap="round"/>
  <circle class="ink" cx="2" cy="-28" r="36" fill="#ffd9b3"/>
  <path fill="#f0bd8f" d="M2-64 a36 36 0 0 1 0 72Z"/>
  <circle class="thin" cx="-25" cy="-22" r="7" fill="#f0bd8f"/>
  <path class="ink" fill="#c0392b" d="M-46-40 Q2-84 52-40 L64-30 Q2-52-40-28Z"/>
  <path fill="#96281b" d="M2-70 Q34-62 52-40 L64-30 Q30-46 2-50Z"/>
  <path d="M-38-37 Q2-54 47-37" fill="none" stroke="#ffd166" stroke-width="5" stroke-dasharray="6 5"/>
  <path class="thin" fill="#2e9e7a" d="M36-58 Q60-82 76-74 Q62-54 42-48Z"/>
  <circle cx="15" cy="-30" r="5.5" fill="#241436"/><circle cx="17" cy="-32" r="1.8" fill="#fff"/>
  <g fill="none" stroke-linecap="round">
  <path d="M6-46 Q16-50 24-45" stroke="#241436" stroke-width="4"/>
  <path d="M25-23 q7 6 1 11" stroke="#c98a5a" stroke-width="3.5"/>
  <path d="M8-9 Q20-3 29-11" stroke="#241436" stroke-width="4"/></g>
  <circle cx="27" cy="-17" r="7" fill="#f2a0a0" opacity=".85"/>
  <path class="ink" fill="#f7a54b" d="M34 26 Q66 22 88 34 L84 50 Q58 46 38 52Z"/>
  <path d="M72 30 L78 47" stroke="#ffd166" stroke-width="6"/>
  <path class="ink" fill="#e08a3a" d="M36 54 Q46 52 52 42 L64 50 Q56 66 40 70Z"/>
  <circle class="ink" cx="88" cy="42" r="10" fill="#ffd9b3"/>
  <circle class="ink" cx="56" cy="46" r="9" fill="#f0bd8f"/>
  <path class="ink" fill="#8a5a2b" d="M-48 44 L-78 96 L-52 110 L-28 62Z"/>
  ${keeperCreelSVG(caught)}${keeperBootsSVG()}
  </g>`;
}
export const keeperName = "MIRA, SHADOW KEEPER";
