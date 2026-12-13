// A hooked fish turns in the air before it lands: heavy fish roll
// slow and low, light fish flick high. Weight you can see coming.
export function leapArc(kg) {
  const height = Math.max(26, 92 - kg * 4.2);
  const turn = Math.min(20, 7 + kg * 1.1);
  return { height: Math.round(height), turn: Math.round(turn) };
}
export function leapLine(fish) {
  const arc = leapArc(fish.kg || 2);
  return `${fish.name} turns ${arc.turn}° in the air, ${arc.height}px of leap`;
}

export function bellyFlash(kg = 11.7) {
  const frames = Math.round(4 + kg * 0.5);
  return { frames, text: `BELLY FLASHES ${frames} FRAMES IN THE TURN` };
}
export const leapClearsWater = (kg = 11.7) => leapArc(kg).height >= 26;
