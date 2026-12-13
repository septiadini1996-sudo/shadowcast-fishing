// The cast arc decides the splash: a high soft arc lands quiet and
// the shadow forms clean; a flat hard cast spooks shallow fish.
export function castArc(castMetres, rodPower = 1) {
  const height = Math.round(castMetres * 0.45 * rodPower);
  const splash = castMetres > 20 ? "loud" : castMetres > 14 ? "soft" : "silent";
  return { height, splash,
    text: `CAST ARC ${height}m · SPLASH ${splash.toUpperCase()}` };
}
export function spookRadius(castMetres) {
  return Math.max(1, Math.round(castMetres / 6));
}
export function quietCastBonus(castMetres) {
  return castArc(castMetres).splash === "silent" ? 2 : 0;
}
