// A spot is a light tool: cliffs cut, reeds bend, piers spear.
// Moving spot changes where the same cast puts its shadow tip.
const EFFECTS = [
  [/cliff|quarry/i, -4, "cliff cuts 4m off the shadow"],
  [/granite|steps/i, -1, "terraced steps trim 1m off the tip"],
  [/reed|willow|alder|lily|eel grass/i, -2, "reeds bend the shadow 2m short"],
  [/pier|jetty|dock|causeway/i, 5, "pier spears the shadow 5m further"],
  [/chapel|circle|pine/i, 3, "standing shadow adds 3m"],
  [/fog|boathouse|shade/i, -3, "shade swallows 3m of tip"],
];
export function spotLightEffect(spot) {
  const hit = EFFECTS.find(([re]) => re.test(spot.name));
  return hit ? { delta: hit[1], note: hit[2] }
    : { delta: 0, note: "open water, shadow lands true" };
}
export function spotTip(tipMetres, spot) {
  return Math.max(1, tipMetres + spotLightEffect(spot).delta);
}
