// The best move is printed first so the decision reads at once.
export function rankMoves(moves = []) {
  return [...moves].sort((a, b) => b.ev - a.ev);
}
export function bestFirstLine(moves = []) {
  const ranked = rankMoves(moves);
  return ranked.length ? `BEST ${ranked[0].name} EV ${ranked[0].ev}` : "NO MOVE";
}
