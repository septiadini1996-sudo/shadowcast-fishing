// The creel tells the day: weave bands and a tail for every catch.
export function keeperCreelSVG(caught = 3) {
  const tails = Array.from({ length: Math.min(4, caught) }, (_, i) =>
    `<path class="thin" fill="${i % 2 ? "#f7a54b" : "#2e9e7a"}" d="M${-76 + i * 13} 94 l-7 -22 l13 8 l8 -12 l2 26 Z"/>`).join("");
  return `${tails}<rect class="thin" x="-86" y="92" width="52" height="42" rx="8" fill="#8a5a2b"/>
  <path d="M-86 104 h52 M-86 117 h52 M-74 92 v42 M-60 92 v42 M-46 92 v42" stroke="#5d3a17" stroke-width="4"/>
  <rect class="thin" x="-88" y="88" width="56" height="10" rx="5" fill="#c98a3d"/>`;
}
export function creelLoad(caught = 3, gold = 228) {
  return { caught, gold, text: `CREEL ${caught} FISH · ${gold} GOLD` };
}
