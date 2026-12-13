const KINDS = [["dart", 18, "long thin shadow, deep hunters"],
  ["moth", 12, "wide fluttering shadow, surface feeders"],
  ["frog", 14, "broad kicking shadow, ambush fish"],
  ["worm", 10, "slow curling shadow, bottom fish"]];
const NAMES = ["Ember", "Frost", "Moss", "Dusk", "Gilt", "Reed",
  "Stone", "Mist", "Amber", "Night", "Sun", "Moon"];
export const LURES = NAMES.flatMap((n, i) =>
  KINDS.map(([kind, cast, note], j) => ({ id: i * 4 + j,
    name: `${n} ${kind[0].toUpperCase()}${kind.slice(1)}`,
    kind, cast: cast + i % 3, note, price: 20 + 6 * i + 4 * j })));
export const lureCount = () => LURES.length + 0;
export const lureByKind = (k) => LURES.filter((l) => l.kind === k);
