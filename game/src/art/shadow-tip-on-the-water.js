// The shadow on the water: one long dark diagonal from lure to tip,
// ringed where the fish will strike. This is the mechanic, visible.
export function shadowSVG(lureX, lureY, tipX, tipY) {
  return `<g>
  <path d="M${lureX} ${lureY} L${tipX} ${tipY}" stroke="rgba(24,12,48,.55)" stroke-width="26" stroke-linecap="round"/>
  <path d="M${lureX} ${lureY} L${tipX} ${tipY}" stroke="rgba(24,12,48,.75)" stroke-width="12" stroke-linecap="round"/>
  <ellipse cx="${tipX}" cy="${tipY}" rx="58" ry="16" fill="none" stroke="#ffd166" stroke-width="5"/>
  <ellipse cx="${tipX}" cy="${tipY}" rx="92" ry="24" fill="none" stroke="rgba(255,247,230,.75)" stroke-width="4"/>
  <ellipse cx="${tipX}" cy="${tipY}" rx="128" ry="32" fill="none" stroke="rgba(255,247,230,.4)" stroke-width="3"/>
  </g>`;
}
export const tipLabel = (tip) => `TIP ${tip}m`;
