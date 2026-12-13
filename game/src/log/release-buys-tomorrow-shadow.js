// Releasing a legend buys a longer shadow tomorrow.
export function releaseShadow(gold = 130) {
  const metres = Math.max(1, Math.round(gold / 45));
  return { metres, text: `RELEASE → TOMORROW SHADOW +${metres}m` };
}
export function releaseWorth(gold = 130, sellNow = 130) {
  return releaseShadow(gold).metres * 40 > sellNow / 2;
}
