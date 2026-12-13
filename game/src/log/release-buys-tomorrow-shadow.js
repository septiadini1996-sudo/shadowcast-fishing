// Releasing a fish buys a longer shadow tomorrow. The metres are
// the same gift every frame prints: deep fish lend 3m, others 2m.
export function releaseShadow(gold = 130, depth = "mid") {
  const metres = depth === "deep" || gold >= 180 ? 3 : 2;
  return { metres, text: `RELEASE \u2192 TOMORROW SHADOW +${metres}m` };
}
export function releaseWorth(gold = 130, sellNow = 130, depth = "mid") {
  return releaseShadow(gold, depth).metres * 40 > sellNow / 2;
}
export function tomorrowTip(tip = 29, gold = 130, depth = "mid") {
  return tip + releaseShadow(gold, depth).metres;
}
