// Sun path arc over the lake, westward as the day closes.
export function sunArcSVG() {
  return `<path d="M70 58 Q450 -24 830 62" fill="none" stroke="#e86a4e" stroke-width="6" stroke-dasharray="14 10" stroke-linecap="round"/>
  ${[150, 360, 570, 780].map((x, i) => `<circle cx="${x}" cy="${44 - i * 4}" r="9" fill="#ffd166" stroke="#241436" stroke-width="3"/>`).join("")}`;
}
export function sunStops() {
  return ["13:00", "15:00", "16:00", "18:00"];
}

export function arcLine(hour = 16) {
  return `SUN ARC ${sunStops().join(" → ")} · NOW ${hour}:00`;
}
export const arcEndsWest = () => sunStops().at(-1).includes("18");
