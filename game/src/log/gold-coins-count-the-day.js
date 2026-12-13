// Gold is drawn as coins the day actually earned.
export function goldCoinsSVG(gold = 228) {
  const coins = Math.max(3, Math.min(9, Math.round(gold / 32)));
  return Array.from({ length: coins }, (_, i) => {
    const x = 706 + (i % 5) * 34, y = 84 + Math.floor(i / 5) * 28;
    return `<circle cx="${x}" cy="${y}" r="15" fill="#ffd166" stroke="#241436" stroke-width="3"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-size="16" font-weight="900" fill="#7a4a21">G</text>`;
  }).join("");
}
export function coinStacks(gold = 228) {
  return { stacks: Math.ceil(gold / 100), text: `${Math.ceil(gold / 100)} GOLD STACKS` };
}
