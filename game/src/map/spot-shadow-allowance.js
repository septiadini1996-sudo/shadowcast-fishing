// Every spot allows only so much shadow before the bank cuts it:
// cliffs steal metres, piers lend them, reeds bend what is left.
const RULES = [
  [/granite|steps/i, -3, "steps terrace the tip, steal 3m"],
  [/cliff|quarry/i, -6, "cliff steals 6m"],
  [/pier|jetty|dock/i, 4, "pier lends 4m"],
  [/reed|willow|alder|marsh/i, -2, "reeds bend 2m away"],
  [/chapel|circle|tower/i, 3, "stone shadow adds 3m"],
  [/fog|shade|boathouse/i, -3, "shade softens 3m"],
];
export function spotAllowance(spot) {
  const text = `${spot.name} ${spot.note}`;
  const hit = RULES.find(([re]) => re.test(text));
  return hit ? { delta: hit[1], note: hit[2] } : { delta: 0, note: "open light" };
}
export function allowanceLine(spot) {
  return `${spot.name}: ${spotAllowance(spot).note}`;
}
