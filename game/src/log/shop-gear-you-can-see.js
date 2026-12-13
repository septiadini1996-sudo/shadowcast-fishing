// Shop gear, drawn with reel and line.
export function rodIconSVG(x = 0, y = 0) {
  return `<g transform="translate(${x} ${y})"><path d="M0 18 L58 -14" stroke="#7a4a21" stroke-width="7" stroke-linecap="round"/>
  <circle cx="16" cy="14" r="7" fill="#ffd166" stroke="#241436" stroke-width="3"/>
  <path d="M16 14 l8 7" stroke="#241436" stroke-width="3" stroke-linecap="round"/>
  <circle cx="42" cy="-4" r="4" fill="none" stroke="#241436" stroke-width="3"/>
  <path d="M58 -14 Q66 4 60 18" fill="none" stroke="#fff7e6" stroke-width="3"/></g>`;
}
export function lineIconSVG(x = 0, y = 0) {
  return `<g transform="translate(${x} ${y})"><circle r="17" fill="#7fd1c0" stroke="#241436" stroke-width="4"/>
  <path d="M-12 -8 Q0 4 13 -7 M-13 5 Q0 15 12 4" fill="none" stroke="#241436" stroke-width="3"/></g>`;
}
export function gearBonus(name = "ROD") {
  return name === "ROD" ? "+6m CAST" : "+2m CAST · SHARP SHADOW";
}
