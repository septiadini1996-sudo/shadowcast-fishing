// Hooking is an angle, not a mash: sweep toward the shadow tip
// and the hook sets; yank straight up and the lure tears free.
export function hookAngle(tipMetres, castMetres) {
  const lean = Math.round(Math.atan2(tipMetres - castMetres, 12) * 57.3);
  return { degrees: lean,
    text: lean > 20 ? "SWEEP TOWARD THE TIP"
      : lean > 0 ? "LIFT AND SWEEP LEFT" : "SHORT TIP — LIFT GENTLE" };
}
export function setChance(tipMetres, castMetres, matched) {
  const base = matched ? 85 : 45;
  const stretch = Math.max(0, tipMetres - castMetres - 12) * 2;
  return Math.max(20, base - stretch);
}
