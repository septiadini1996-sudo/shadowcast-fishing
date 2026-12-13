// Cloud cover by hour dims the tip and softens the strike.
export function cloudCover(hour = 16) {
  const cover = [8, 12, 18, 26, 34, 22, 14][Math.max(0, Math.min(6, hour - 12))] || 10;
  return { cover, text: `CLOUD ${cover}% · TIP ${cover > 25 ? "DIM" : "CLEAR"}` };
}
export function clearTip(hour = 16) {
  return cloudCover(hour).cover <= 25;
}
