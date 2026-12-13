// Sun height sets the shadow angle the whole game is built on.
export function sunAngle(hour = 16) {
  const degrees = Math.max(6, 62 - (hour - 6) * 5);
  return { degrees, text: `SUN ${degrees}° · SHADOW ${Math.round(90 - degrees)}°` };
}
export function goldenHour(hour = 16) {
  return hour >= 16 && hour <= 18;
}

export function shadowMetres(hour = 16, lureHeight = 1) {
  const rad = (sunAngle(hour).degrees * Math.PI) / 180;
  return Math.round((lureHeight / Math.tan(rad)) * 10) / 10;
}
export function angleLine(hour = 16) {
  return `${hour}:00 SUN ${sunAngle(hour).degrees}° · 1m LURE THROWS ${shadowMetres(hour)}m`;
}
