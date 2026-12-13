// Glass line keeps the shadow edge sharp when wind rises.
export function lineSharpness(wind = 2, glass = true) {
  const sharp = Math.max(30, 92 - wind * (glass ? 4 : 11));
  return { sharp, text: `${glass ? "GLASS" : "PLAIN"} LINE · EDGE ${sharp}%` };
}
export function linePayback(price = 90, savedFish = 1) {
  return Math.ceil(price / Math.max(1, savedFish * 45));
}
