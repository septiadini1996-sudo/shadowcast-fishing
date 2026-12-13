// Sunset is a deadline you can count: casts left against hours
// of light left. Wait too long and the legend water closes unused.
export function sunsetClock(hour, castsLeft) {
  const lightLeft = Math.max(0, 18 - hour);
  const slack = lightLeft - castsLeft;
  return { lightLeft, castsLeft, slack,
    text: slack >= 0
      ? `${castsLeft} CASTS · ${lightLeft}H LIGHT · ${slack}H SLACK TO WAIT`
      : `${castsLeft} CASTS · ${lightLeft}H LIGHT · CAST EVERY HOUR NOW` };
}
export function canAffordToWait(hour, castsLeft) {
  return sunsetClock(hour, castsLeft).slack > 0;
}
