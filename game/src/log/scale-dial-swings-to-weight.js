// The scale dial swings past the weight, then settles on it.
export function scaleDialSVG(kg = 7.2) {
  const angle = Math.round(-58 + Math.min(14, kg) * 8);
  return `<g transform="translate(640 44)">
  <circle r="40" fill="#fff7e6" stroke="#241436" stroke-width="4"/>
  <path d="M-30 18 A35 35 0 0 1 30 18" fill="none" stroke="#2e9e7a" stroke-width="6" stroke-linecap="round"/>
  <path d="M18 -28 A35 35 0 0 1 32 8" fill="none" stroke="#c0392b" stroke-width="6" stroke-linecap="round"/>
  <g transform="rotate(${angle})"><path d="M0 0 L0 -30" stroke="#c0392b" stroke-width="6" stroke-linecap="round"/></g>
  <circle r="6" fill="#241436"/><text y="30" text-anchor="middle" font-size="19" font-weight="900" fill="#241436">${kg}kg</text></g>`;
}
export function dialGrade(kg = 7.2) {
  return kg >= 9 ? "LEGEND WEIGHT" : kg >= 5 ? "HEAVY" : "LIGHT";
}
