// The shadow on the water: a tapered dart of darkness thrown away
// from the sun, lure silhouette ghosted at its tip, bite rings
// widening where the fish will strike. The mechanic, visible.
export function shadowSVG(lureX, lureY, tipX, tipY) {
  const mx = (lureX + tipX) / 2, my = (lureY + tipY) / 2;
  return `<g>
  <path d="M${lureX} ${lureY - 5} Q${mx} ${my - 13} ${tipX} ${tipY - 3} Q${mx} ${my + 15} ${lureX} ${lureY + 7} Z" fill="rgba(24,12,48,.38)"/>
  <path d="M${lureX} ${lureY} Q${mx} ${my + 2} ${tipX} ${tipY}" stroke="rgba(24,12,48,.45)" stroke-width="6" stroke-linecap="round" fill="none"/>
  <path d="M${tipX - 46} ${tipY} L${tipX + 34} ${tipY - 3} L${tipX + 48} ${tipY + 2} L${tipX - 30} ${tipY + 7} Z" fill="rgba(24,12,48,.5)"/>
  <ellipse cx="${tipX}" cy="${tipY}" rx="56" ry="15" fill="none" stroke="#ffd166" stroke-width="5"/>
  <ellipse cx="${tipX}" cy="${tipY}" rx="90" ry="23" fill="none" stroke="rgba(255,247,230,.78)" stroke-width="4"/>
  <ellipse cx="${tipX}" cy="${tipY}" rx="126" ry="31" fill="none" stroke="rgba(255,247,230,.42)" stroke-width="3"/>
  </g>`;
}
export function depthZonesSVG() {
  return `<g>
  <path d="M338 412 L472 412 L472 576 L338 576 Z" fill="rgba(255,209,102,.1)"/>
  <path d="M700 412 L1024 412 L1024 576 L700 576 Z" fill="rgba(16,8,44,.22)"/>
  <path d="M472 416 L472 572 M700 416 L700 572" stroke="rgba(255,247,230,.55)" stroke-width="3" stroke-dasharray="10 9"/>
  </g>`;
}
// Zone names live on the dock strip, never printed in the water:
// tint and dashed boundaries carry the depth, words stay ashore.
export const zoneLegendLine = "SAFE 0–15m · CONTESTED 16–24m · LEGEND 25m+";
export function zoneAtTip(tip = 29) {
  return tip >= 25 ? "LEGEND" : tip >= 16 ? "CONTESTED" : "SAFE";
}
export const tipLabel = (tip) => `TIP ${tip}m`;
