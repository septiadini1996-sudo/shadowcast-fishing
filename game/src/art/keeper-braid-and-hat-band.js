// Mira's braid and hat band: selective theme detail, big flat shapes.
export function keeperBraidSVG() {
  return `<path class="ink" fill="#4a2c1a" d="M-34 -42 Q-58 -6 -48 44 L-30 50 Q-38 4 -24 -30 Z"/>
  <path d="M-42 -18 Q-30 -8 -44 4 M-45 12 Q-32 20 -44 32" fill="none" stroke="#7a4a21" stroke-width="5" stroke-linecap="round"/>
  <circle class="thin" cx="-40" cy="52" r="8" fill="#ffd166"/>
  <path d="M-42 -38 Q4 -58 50 -38" fill="none" stroke="#ffd166" stroke-width="9" stroke-linecap="round"/>
  <circle class="thin" cx="38" cy="-43" r="8" fill="#7fd1c0"/>`;
}
export function braidSwing(kg = 2.4) {
  const degrees = Math.round(Math.min(18, 5 + kg * 1.4));
  return { degrees, text: `BRAID SWINGS ${degrees}° ON THE HOOK` };
}
