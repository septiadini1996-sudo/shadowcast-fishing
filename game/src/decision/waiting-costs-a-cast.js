// Waiting buys shadow length and costs one of the day's casts.
export function waitCost(castsLeft = 2, shadowGain = 6) {
  return { castsLeft: Math.max(0, castsLeft - 1), shadowGain,
    text: `WAIT +${shadowGain}m SHADOW · ${Math.max(0, castsLeft - 1)} CASTS LEFT` };
}
export function canWait(castsLeft = 2, hour = 16) {
  return castsLeft > 1 && hour < 18;
}

export function waitBudget(castsLeft = 2, hour = 16) {
  const cost = waitCost(castsLeft);
  return { castsLeft, hour, can: canWait(castsLeft, hour),
    text: `${cost.text ?? cost} · ${castsLeft} CASTS LEFT AT ${hour}:00` };
}
export const lastCastWarning = (castsLeft = 2) => castsLeft <= 1;
