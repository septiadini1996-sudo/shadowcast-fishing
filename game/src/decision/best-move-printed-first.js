// The best move is printed first so the decision reads at once.
export function rankMoves(moves = []) {
  return [...moves].sort((a, b) => b.ev - a.ev);
}
export function bestFirstLine(moves = []) {
  const ranked = rankMoves(moves);
  return ranked.length ? `BEST ${ranked[0].name} EV ${ranked[0].ev}` : "NO MOVE";
}

export function marginLine(moves = []) {
  const ranked = rankMoves(moves);
  if (ranked.length < 2) return bestFirstLine(moves);
  return `${bestFirstLine(moves)} · +${ranked[0].ev - ranked[1].ev} OVER ${ranked[1].name}`;
}
export const bestIsClear = (moves = []) => {
  const r = rankMoves(moves);
  return r.length < 2 || r[0].ev - r[1].ev >= 10;
};
