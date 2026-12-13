// Harder casts fly farther and land wider of the chosen tip.
export function castPower(power = 70) {
  const metres = Math.round(8 + power * 0.16);
  const spread = Math.round(1 + power / 28);
  return { metres, spread, text: `POWER ${power} · CAST ${metres}m ±${spread}m` };
}
export function bestPower(target = 18) {
  return Math.max(20, Math.min(100, Math.round((target - 8) / 0.16)));
}

export const POWER_CURVE = [40, 55, 70, 80, 90, 100].map((power) => ({
  power, spread: Math.max(0, (power - 70) / 6),
}));
export function spreadAt(power = 70) {
  const row = POWER_CURVE.reduce((a, b) =>
    Math.abs(b.power - power) < Math.abs(a.power - power) ? b : a);
  return { power, spreadM: Math.round(row.spread * 10) / 10,
    text: `CAST ${power}% · LANDS ±${Math.round(row.spread * 10) / 10}m OF PLAN` };
}
