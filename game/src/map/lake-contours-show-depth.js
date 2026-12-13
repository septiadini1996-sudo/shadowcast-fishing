// Contour rings on the map are depth bands, not decoration.
export function lakeContoursSVG() {
  return `<path d="M92 96 Q180 48 360 58 Q560 34 690 62 Q812 58 824 104 Q800 142 620 142 Q390 154 220 138 Q104 134 92 96 Z" fill="none" stroke="rgba(255,247,230,.5)" stroke-width="4" stroke-dasharray="10 8"/>
  <path d="M210 96 Q300 66 470 72 Q650 58 742 92 Q720 126 560 128 Q360 136 258 122 Q210 116 210 96 Z" fill="none" stroke="rgba(255,209,102,.65)" stroke-width="4" stroke-dasharray="10 8"/>
  <path d="M430 94 Q540 74 660 92 Q640 116 540 116 Q452 116 430 94 Z" fill="rgba(20,10,48,.34)" stroke="#ffd166" stroke-width="3" stroke-dasharray="8 7"/>
  <text x="548" y="101" text-anchor="middle" font-size="16" font-weight="900" fill="#ffd166">LEGEND 25m+</text>`;
}
export function contourBand(tip = 29) {
  return tip >= 25 ? "LEGEND" : tip >= 16 ? "CONTESTED" : "SAFE";
}
