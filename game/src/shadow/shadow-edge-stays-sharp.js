// A sharp shadow edge is what the fish can read and strike.
export function shadowSharpness(hour = 16, wind = 2) {
  const sharp = Math.max(35, Math.min(98, 62 + (hour - 12) * 7 - wind * 6));
  return { sharp, text: `SHADOW EDGE ${sharp}% SHARP` };
}
export function sharpEnough(hour = 16, wind = 2) {
  return shadowSharpness(hour, wind).sharp >= 70;
}
