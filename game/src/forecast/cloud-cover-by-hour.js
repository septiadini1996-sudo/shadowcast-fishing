// Cloud cover by hour dims the tip and softens the strike.
export function cloudCover(hour = 16) {
  const cover = [8, 12, 18, 26, 34, 22, 14][Math.max(0, Math.min(6, hour - 12))] || 10;
  return { cover, text: `CLOUD ${cover}% · TIP ${cover > 25 ? "DIM" : "CLEAR"}` };
}
export function clearTip(hour = 16) {
  return cloudCover(hour).cover <= 25;
}

export const CLOUD_TAX = { clear: 0, thin: 1, thick: 4, storm: 9 };
export function cloudTax(kind = "clear") {
  const tax = CLOUD_TAX[kind] ?? 0;
  return { kind, tax, text: `${kind.toUpperCase()} CLOUD · TIP −${tax}m` };
}
export const tipAfterCloud = (tip = 29, kind = "clear") => tip - cloudTax(kind).tax;
