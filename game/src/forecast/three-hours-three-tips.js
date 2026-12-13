// Three hours, three tips: the forecast the keeper plans by.
export function threeTips(cast = 18, shadow = 11) {
  return [0, 1, 2].map((i) => ({ plus: i, tip: cast + shadow + i * 6 }));
}
export function threeTipsLine(cast = 18, shadow = 11) {
  return threeTips(cast, shadow).map((t) => `+${t.plus}H TIP ${t.tip}m`).join(" · ");
}
