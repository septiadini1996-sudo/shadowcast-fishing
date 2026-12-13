// Gold counted pop: the catch's worth lands as one big number,
// then joins the day total on the top strip. No silent arithmetic.
export function goldPop(catch_) {
  return { text: `+${catch_.gold}`, size: 34 + Math.min(30, catch_.gold / 4),
    sub: `${catch_.fish.name} · ${catch_.kg}kg` };
}
export const countedLine = (caught, gold) => `CAUGHT ${caught} · DAY ${gold} GOLD`;
