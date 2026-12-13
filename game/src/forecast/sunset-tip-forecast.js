// Sunset tip forecast: how far the shadow reaches by last light.
export function sunsetTip(cast = 18, shadowNow = 11, hour = 16) {
  const tip = cast + shadowNow + Math.max(0, 18 - hour) * 6;
  return { tip, text: `SUNSET TIP ${tip}m` };
}
export function deepBySunset(cast = 18, shadowNow = 11, hour = 16) {
  return sunsetTip(cast, shadowNow, hour).tip >= 25;
}

export function sunsetLine(cast = 18, hour = 16) {
  const tip = sunsetTip(cast, 11, hour);
  return `SUNSET TIP ${tip.tip ?? tip}m · LAST CAST 18:00`;
}
export const hoursToSunset = (hour = 16) => Math.max(0, 18 - hour);
