// Gear changes the cast: rod, line and lure each move the tip.
// A longer rod throws farther; a dart lure flies; a frog plops short.
export const RODS = [
  { name: "Reed Rod", bonus: 0 }, { name: "Ash Rod", bonus: 2 },
  { name: "Carbon Shadow Rod", bonus: 4 }, { name: "Sunset Spear Rod", bonus: 6 },
];
export const LINES = [
  { name: "Hemp Line", bonus: 0 }, { name: "Silk Line", bonus: 1 },
  { name: "Glass Line", bonus: 2 },
];
export const gearBonus = (rod, line) => rod.bonus + line.bonus;
export const effectiveCast = (lure, rod, line) => lure.cast + gearBonus(rod, line);
