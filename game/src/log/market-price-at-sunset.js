// Sunset market pays more because the crowd arrives hungry.
export function sunsetPrice(gold = 130, hour = 16) {
  const price = Math.round(gold * (1 + Math.max(0, hour - 14) * 0.06));
  return { price, text: `SUNSET PRICE ${price} GOLD` };
}
export function holdGain(gold = 130, hour = 16) {
  return sunsetPrice(gold, 18).price - sunsetPrice(gold, hour).price;
}
