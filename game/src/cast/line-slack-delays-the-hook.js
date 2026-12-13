// Slack line delays the hook set; taut line answers at once.
export function lineSlack(cast = 18, tension = 60) {
  const delayMs = Math.max(40, Math.round(cast * 9 - tension * 1.6));
  return { delayMs, text: `LINE SLACK ${delayMs}ms TO HOOK` };
}
export function hookReady(cast = 18, tension = 60) {
  return lineSlack(cast, tension).delayMs < 120;
}

export function slackFrames(cast = 18, glass = false) {
  const frames = Math.round(cast * (glass ? 0.4 : 0.9));
  return { frames, ms: frames * 16,
    text: `LINE SLACK ${frames * 16}ms${glass ? " · GLASS LINE" : ""}` };
}
export const slackEatsWindow = (cast = 18, windowMs = 660) =>
  slackFrames(cast).ms > windowMs / 3;
