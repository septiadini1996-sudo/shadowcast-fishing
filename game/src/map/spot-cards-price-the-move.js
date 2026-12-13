// Each spot card prices the move before the keeper walks.
export function spotCard(name, tip, ev) {
  return { name, tip, ev, text: `${name} TIP ${tip}m · EV ${ev}` };
}
export function bestSpotCard(cards = []) {
  return cards.reduce((best, c) => (!best || c.ev > best.ev ? c : best), null);
}

export function pricedCard(name, tip, ev, walkMin = 20) {
  const card = spotCard(name, tip, ev);
  return { ...card, walkMin, text: `${card.text} · WALK ${walkMin}min` };
}
export const cardBeatsStaying = (card, stayEv = 99) => card.ev > stayEv;
