// Reeds frame the water edges and leave the middle clean.
export function reedsSVG() {
  const left = [24, 48, 74].map((x, i) =>
    `<path d="M${x} 640 Q${x - 8} ${500 - i * 24} ${x + 6} ${430 - i * 18}" fill="none" stroke="#1d5c4a" stroke-width="9" stroke-linecap="round"/>`).join("");
  const right = [946, 972, 998].map((x, i) =>
    `<path d="M${x} 640 Q${x + 8} ${510 - i * 20} ${x - 6} ${440 - i * 16}" fill="none" stroke="#1d5c4a" stroke-width="9" stroke-linecap="round"/>`).join("");
  return left + right;
}
export function reedFraming() {
  return "REEDS FRAME · WATER CENTRE CLEAN";
}
