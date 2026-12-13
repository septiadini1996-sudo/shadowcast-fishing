// Spot landmarks are drawn where their shadow rule comes from.
export function spotLandmarksSVG() {
  return `<path d="M330 74 L356 22 L386 74 Z" fill="#6b5b8f" stroke="#241436" stroke-width="4"/>
  <path d="M344 74 L360 40 L374 74 Z" fill="#4a3a6e"/>
  <path d="M548 122 v-42 M562 122 v-52 M576 122 v-38" stroke="#2e9e7a" stroke-width="7" stroke-linecap="round"/>
  <path d="M724 96 h104 M744 96 v34 M790 96 v34 M820 96 v28" stroke="#7a4a21" stroke-width="9" stroke-linecap="round"/>
  <path d="M724 88 h104" stroke="#c98a3d" stroke-width="7" stroke-linecap="round"/>`;
}
export function landmarkRule(name = "CLIFF") {
  const rules = { CLIFF: "CUTS SHADOW", STEPS: "BENDS SHADOW", PIER: "LENDS SHADOW" };
  return rules[name] || "HOLDS SHADOW";
}
