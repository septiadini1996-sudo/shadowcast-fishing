// The sun disc sits low in the west, behind the keeper.
export function sunDiscSVG(hour = 16) {
  const y = 250 + Math.max(0, hour - 12) * 18;
  return `<circle cx="150" cy="${y}" r="58" fill="#ffd166" opacity=".9"/>
  <circle cx="150" cy="${y}" r="78" fill="none" stroke="rgba(255,209,102,.45)" stroke-width="10"/>`;
}
export function sunHeight(hour = 16) {
  return Math.max(6, 62 - (hour - 6) * 5);
}

export function sunLine(hour = 16) {
  return `SUN ${sunHeight(hour)}° LOW IN THE WEST · SHADOW THROWN EAST`;
}
export const sunBehindKeeper = (hour = 16) => hour >= 15;
export const discRadius = (hour = 16) => (hour >= 17 ? 46 : 38);
