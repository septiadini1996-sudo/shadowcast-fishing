// Heavier fish run longer and bend the rod deeper.
export function fightTime(kg = 7.2) {
  const seconds = Math.round(6 + kg * 2.2);
  const bend = Math.min(72, Math.round(18 + kg * 6));
  return { seconds, bend, text: `FIGHT ${seconds}s · ROD BEND ${bend}°` };
}
export function dragSetting(kg = 7.2) {
  return Math.min(10, Math.max(2, Math.round(kg * 0.9)));
}
