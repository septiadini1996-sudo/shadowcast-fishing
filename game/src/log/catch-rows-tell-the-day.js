// Catch rows are the day told in fish, form, weight and gold.
export function catchRow(catchItem) {
  return `${catchItem.fish.name} · ${catchItem.form} · ${catchItem.kg}kg · +${catchItem.gold} GOLD`;
}
export function bestCatch(log = []) {
  return log.reduce((best, c) => (!best || c.gold > best.gold ? c : best), null);
}

export function dayStory(log = []) {
  return log.map((c, i) => `${i + 1}. ${catchRow(c)}`).join(" · ");
}
export const bestLine = (log = []) => {
  const b = bestCatch(log);
  return b ? `BEST ${b.fish.name.toUpperCase()} +${b.gold} GOLD` : "NO CATCH YET";
};
