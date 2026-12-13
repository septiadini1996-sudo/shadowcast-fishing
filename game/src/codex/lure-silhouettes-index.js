// The lure index groups 48 lures by the silhouette they throw,
// because the shadow's shape is what the fish actually hunts.
import { LURES } from "../data/forty-eight-lures-cast-the-silhouette.js";
import { SILHOUETTES } from "../shadow/silhouette-matches-hunger.js";
export function luresByKind() {
  return Object.keys(SILHOUETTES).map((kind) => ({
    kind,
    count: LURES.filter((l) => l.kind === kind).length,
    silhouette: SILHOUETTES[kind],
    longest: Math.max(...LURES.filter((l) => l.kind === kind).map((l) => l.cast)),
  }));
}
export function lureIndexLine() {
  return luresByKind()
    .map((r) => `${r.kind.toUpperCase()} ${r.count} · CAST TO ${r.longest}m`)
    .join(" · ");
}
