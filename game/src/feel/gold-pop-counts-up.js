// Feel: gold pops and counts up in the frame, one coin beat per
// ten gold, so a legend catch feels longer than a minnow.
export function goldPop(gold) {
  const beats = Math.max(1, Math.round(gold / 10));
  return { beats, ms: beats * 90,
    text: `+${gold} GOLD · ${beats} COIN BEATS` };
}
export function countUpFrames(gold) {
  const { beats } = goldPop(gold);
  return Array.from({ length: beats }, (_, i) =>
    Math.round((gold * (i + 1)) / beats));
}
