// The shadow on the water: a tapered dart of darkness thrown away
// from the sun, lure silhouette ghosted at its tip, bite rings
// widening where the fish will strike. The mechanic, visible.
export function shadowSVG(lureX, lureY, tipX, tipY) {
  const mx = (lureX + tipX) / 2, my = (lureY + tipY) / 2;
  return `<g>
  <path d="M${lureX} ${lureY - 7} Q${mx} ${my - 16} ${tipX} ${tipY - 4} Q${mx} ${my + 18} ${lureX} ${lureY + 9} Z" fill="rgba(24,12,48,.5)"/>
  <path d="M${lureX} ${lureY} L${tipX} ${tipY}" stroke="rgba(24,12,48,.8)" stroke-width="11" stroke-linecap="round"/>
  <path d="M${tipX - 46} ${tipY} L${tipX + 34} ${tipY - 3} L${tipX + 48} ${tipY + 2} L${tipX - 30} ${tipY + 7} Z" fill="rgba(24,12,48,.65)"/>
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
  <text x="405" y="562" text-anchor="middle" font-size="15" font-weight="900" fill="#ffd9a0" stroke="#241436" stroke-width="4" paint-order="stroke">SAFE 0–15m</text>
  <text x="586" y="562" text-anchor="middle" font-size="15" font-weight="900" fill="#a8e6d8" stroke="#241436" stroke-width="4" paint-order="stroke">CONTESTED 16–24m</text>
  <text x="1006" y="562" text-anchor="end" font-size="15" font-weight="900" fill="#ffd166" stroke="#241436" stroke-width="4" paint-order="stroke">LEGEND 25m+</text>
  </g>`;
}
export const tipLabel = (tip) => `TIP ${tip}m`;
