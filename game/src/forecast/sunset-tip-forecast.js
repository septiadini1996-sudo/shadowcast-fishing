// Sunset tip forecast: how far the shadow reaches by last light.
export function sunsetTip(cast = 18, shadowNow = 11, hour = 16) {
  const tip = cast + shadowNow + Math.max(0, 18 - hour) * 6;
  return { tip, text: `SUNSET TIP ${tip}m` };
}
export function deepBySunset(cast = 18, shadowNow = 11, hour = 16) {
  return sunsetTip(cast, shadowNow, hour).tip >= 25;
}
