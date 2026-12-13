// Fish look like their species: one big flat shape, species colour,
// cel shade belly, firm contour, simple readable eye.
export function fishSVG(fish, x = 0, y = 0, s = 1, flip = false) {
  const c = fish.color;
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
  <path class="ink" fill="${c}" d="M-70 0 Q-30 -42 34 -30 Q78 -18 92 0 Q78 18 34 30 Q-30 42 -70 0 Z"/>
  <path fill="rgba(255,255,255,.35)" d="M-70 0 Q-30 42 34 30 Q78 18 92 0 Q40 16 -70 0 Z"/>
  <path class="ink" fill="${c}" d="M-64 0 L-104 -34 L-96 0 L-104 34 Z"/>
  <path class="thin" fill="rgba(0,0,0,.18)" d="M-6 -32 Q14 -52 34 -30 Q14 -22 -6 -32 Z"/>
  <path d="M44 -24 Q56 0 44 24" fill="none" stroke="#241436" stroke-width="4"/>
  <circle cx="62" cy="-8" r="7" fill="#fff"/><circle cx="64" cy="-8" r="3.5" fill="#241436"/>
  <path d="M78 8 Q88 4 92 0" fill="none" stroke="#241436" stroke-width="4" stroke-linecap="round"/>
  <circle cx="18" cy="-6" r="6" fill="rgba(255,255,255,.4)"/>
  <circle cx="-16" cy="8" r="5" fill="rgba(0,0,0,.15)"/>
  </g>`;
}
export const fishNameplate = (fish) => `${fish.name.toUpperCase()} · ${fish.kg}kg`;
