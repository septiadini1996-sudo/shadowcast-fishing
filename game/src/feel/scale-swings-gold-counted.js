// Feel: the catch lands, the dock dips, the scale swings and
// settles. Gold is counted after the swing, never before it.
export function scaleSwing(kg) {
  const swings = kg >= 4 ? 5 : kg >= 2 ? 4 : 3;
  return { swings, settleSeconds: Math.round(swings * 0.7 * 10) / 10,
    text: `SCALE SWINGS ${swings}× · SETTLES ${kg}kg` };
}
export function dockDip(kg) {
  return Math.min(12, Math.round(kg * 2.4));
}
export function landingLine(catch_) {
  return `${catch_.fish.name} LANDS · ${scaleSwing(catch_.kg).text} · +${catch_.gold} GOLD`;
}
