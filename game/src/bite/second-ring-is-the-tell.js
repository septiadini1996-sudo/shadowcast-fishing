// Ring one is curiosity, ring two is the committed strike.
export function ringTell(ring = 2) {
  const tells = ["CURIOSITY", "COMMITTED", "GONE"];
  return { ring, tell: tells[Math.min(2, ring - 1)], text: `RING ${ring} · ${tells[Math.min(2, ring - 1)]}` };
}
export function shouldHook(ring = 2) {
  return ring === 2;
}

export const TELL_SIGNS = ["ring edge sharpens", "tip darkens", "reeds still"];
export function tellLine(signs = 3) {
  return `SECOND RING · ${signs}/3 TELLS · ${TELL_SIGNS.slice(0, signs).join(", ")}`;
}
export const tellComplete = (signs = 3) => signs >= 3;
