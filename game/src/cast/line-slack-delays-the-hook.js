// Slack line delays the hook set; taut line answers at once.
export function lineSlack(cast = 18, tension = 60) {
  const delayMs = Math.max(40, Math.round(cast * 9 - tension * 1.6));
  return { delayMs, text: `LINE SLACK ${delayMs}ms TO HOOK` };
}
export function hookReady(cast = 18, tension = 60) {
  return lineSlack(cast, tension).delayMs < 120;
}
