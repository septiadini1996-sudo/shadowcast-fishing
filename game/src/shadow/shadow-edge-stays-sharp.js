// A sharp shadow edge is what the fish can read and strike.
export function shadowSharpness(hour = 16, wind = 2) {
  const sharp = Math.max(35, Math.min(98, 62 + (hour - 12) * 7 - wind * 6));
  return { sharp, text: `SHADOW EDGE ${sharp}% SHARP` };
}
export function sharpEnough(hour = 16, wind = 2) {
  return shadowSharpness(hour, wind).sharp >= 70;
}

export const EDGE_BY_HOUR = { 11: 42, 13: 55, 15: 74, 16: 88, 17: 94, 18: 81 };
export function edgeAtHour(hour = 16) {
  const known = Object.keys(EDGE_BY_HOUR).map(Number);
  const near = known.reduce((a, b) => Math.abs(b - hour) < Math.abs(a - hour) ? b : a);
  return { hour, sharpness: EDGE_BY_HOUR[near],
    text: `SHADOW EDGE ${EDGE_BY_HOUR[near]}% AT ${hour}:00` };
}
export const edgeHoldsFish = (hour = 16) => edgeAtHour(hour).sharpness >= 70;
