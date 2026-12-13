// A stamped grade closes the ledger like a market receipt.
export function ledgerStampSVG(grade = "A") {
  return `<g transform="translate(852 30) rotate(9)">
  <rect x="-38" y="-21" width="76" height="42" rx="9" fill="rgba(255,247,230,.85)" stroke="#c0392b" stroke-width="5"/>
  <text text-anchor="middle" y="11" font-size="25" font-weight="900" fill="#c0392b">DAY ${grade}</text></g>`;
}
export function stampGrade(gold = 228) {
  return gold >= 300 ? "S" : gold >= 210 ? "A" : gold >= 140 ? "B" : "C";
}
