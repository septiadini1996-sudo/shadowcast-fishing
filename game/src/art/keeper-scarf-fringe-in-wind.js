// Scarf fringe reads the wind before the line drifts.
export function keeperScarfSVG(wind = 2) {
  const lift = Math.max(0, Math.min(18, wind * 5));
  return `<path class="ink" fill="#5fb3a1" d="M14 22 L34 ${52 - lift} L18 ${62 - lift} L2 30 Z"/>
  <path d="M24 ${56 - lift} l4 14 M31 ${50 - lift} l7 12" stroke="#2e7d6b" stroke-width="5" stroke-linecap="round"/>`;
}
export function scarfWind(hour = 16) {
  const wind = hour >= 17 ? 3 : hour >= 15 ? 2 : 1;
  return { wind, text: `SCARF WIND ${wind} · LINE DRIFT ${wind * 2}m` };
}
