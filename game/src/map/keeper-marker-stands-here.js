// The YOU marker is Mira herself, hat and all, not a plain dot.
export function keeperMarkerSVG(x = 150, y = 108) {
  return `<g transform="translate(${x} ${y})">
  <circle r="21" fill="#c0392b" stroke="#241436" stroke-width="4"/>
  <path d="M-15 -6 Q0 -22 16 -6 L20 -2 Q0 -10 -18 -2 Z" fill="#ffd166" stroke="#241436" stroke-width="3"/>
  <circle cy="4" r="8" fill="#ffd9b3" stroke="#241436" stroke-width="3"/>
  <path d="M-9 18 Q0 10 10 18" fill="none" stroke="#fff7e6" stroke-width="5" stroke-linecap="round"/></g>`;
}
export function markerLabel(spot = "REED FEN") {
  return `YOU · ${spot}`;
}
