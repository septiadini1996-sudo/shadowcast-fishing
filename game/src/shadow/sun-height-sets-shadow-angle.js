// Sun height sets the shadow angle the whole game is built on.
export function sunAngle(hour = 16) {
  const degrees = Math.max(6, 62 - (hour - 6) * 5);
  return { degrees, text: `SUN ${degrees}° · SHADOW ${Math.round(90 - degrees)}°` };
}
export function goldenHour(hour = 16) {
  return hour >= 16 && hour <= 18;
}
