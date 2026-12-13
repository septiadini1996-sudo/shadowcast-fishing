export function shadowSVG(lureX, lureY, tipX, tipY, rings = [58, 92, 128]) {
  const mx = (lureX + tipX) / 2, my = (lureY + tipY) / 2;
  const edge = (a, b, c) => `M${lureX} ${lureY + a} Q${mx} ${my + b} ${tipX} ${tipY + c}`;
  return `<g>
  <path d="${edge(-12, -24, -8)} Q${mx} ${my + 26} ${lureX} ${lureY + 14}Z" fill="rgba(18,8,40,.3)"/>
  <path d="${edge(-6, -16, -4)} Q${mx} ${my + 18} ${lureX} ${lureY + 8}Z" fill="rgba(18,8,40,.58)"/>
  <path d="${edge(-6, -16, -4)}" stroke="rgba(255,209,102,.8)" stroke-width="3" fill="none"/>
  <path d="${edge(8, 18, 3)}" stroke="rgba(255,209,102,.45)" stroke-width="3" fill="none"/>
  <path d="M${lureX} ${lureY} Q${mx} ${my + 2} ${tipX} ${tipY}" stroke="rgba(18,8,40,.72)" stroke-width="9" stroke-linecap="round" fill="none"/>
  <path d="M${tipX - 52} ${tipY} L${tipX + 38} ${tipY - 4} L${tipX + 54} ${tipY + 3} L${tipX - 34} ${tipY + 9}Z" fill="rgba(18,8,40,.66)"/>
  <circle cx="${tipX}" cy="${tipY}" r="17" fill="rgba(255,209,102,.35)"/>
  <ellipse cx="${tipX}" cy="${tipY}" rx="${rings[0]}" ry="16" fill="none" stroke="#ffd166" stroke-width="6"/>
  <ellipse cx="${tipX}" cy="${tipY}" rx="${rings[1]}" ry="24" fill="none" stroke="rgba(255,247,230,.85)" stroke-width="5"/>
  <ellipse cx="${tipX}" cy="${tipY}" rx="${rings[2]}" ry="32" fill="none" stroke="rgba(255,247,230,.5)" stroke-width="4"/>
  </g>`;
}
export const depthZonesSVG = () => `<g>
  <path d="M338 412 L472 412 L472 576 L338 576Z" fill="rgba(255,209,102,.1)"/>
  <path d="M700 412 L1024 412 L1024 576 L700 576Z" fill="rgba(16,8,44,.22)"/>
  <path d="M472 416 L472 572 M700 416 L700 572" stroke="rgba(255,247,230,.55)" stroke-width="3" stroke-dasharray="10 9"/>
  </g>`;
export const zoneLegendLine = "SAFE 0–15m · CONTESTED 16–24m · LEGEND 25m+";
export const zoneAtTip = (tip = 29) => tip >= 25 ? "LEGEND" : tip >= 16 ? "CONTESTED" : "SAFE";
export const tipLabel = (tip) => `TIP ${tip}m`;
