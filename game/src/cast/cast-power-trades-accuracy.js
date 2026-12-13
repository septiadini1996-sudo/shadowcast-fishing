// Harder casts fly farther and land wider of the chosen tip.
export function castPower(power = 70) {
  const metres = Math.round(8 + power * 0.16);
  const spread = Math.round(1 + power / 28);
  return { metres, spread, text: `POWER ${power} · CAST ${metres}m ±${spread}m` };
}
export function bestPower(target = 18) {
  return Math.max(20, Math.min(100, Math.round((target - 8) / 0.16)));
}
