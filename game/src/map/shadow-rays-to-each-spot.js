// One ray per choice: where the shadow tip lands if you move.
export function spotRaysSVG() {
  return `<path d="M150 108 L370 74 M150 108 L570 122 M150 108 L772 82" stroke="rgba(255,209,102,.55)" stroke-width="4" stroke-dasharray="3 11" stroke-linecap="round"/>
  <circle cx="370" cy="74" r="24" fill="none" stroke="#ffd166" stroke-width="3" stroke-dasharray="6 6"/>
  <circle cx="570" cy="122" r="24" fill="none" stroke="#7fd1c0" stroke-width="3" stroke-dasharray="6 6"/>
  <circle cx="772" cy="82" r="24" fill="none" stroke="#ff8c69" stroke-width="3" stroke-dasharray="6 6"/>`;
}
export function rayReach(tip = 29, delta = 0) {
  const reach = tip + delta;
  return { reach, text: `RAY TIP ${reach}m` };
}
