export function hookPoint(fishX = 812, fishY = 440, scale = 1.2, turn = 20) {
  const dx = -102 * scale, rad = (-turn * Math.PI) / 180;
  return {
    x: Math.round(fishX + dx * Math.cos(rad)),
    y: Math.round(fishY + dx * Math.sin(rad)),
  };
}
export function hookInMouthSVG(x, y) {
  return `<g stroke="#241436" stroke-width="5" fill="none" stroke-linecap="round">
    <path d="M${x - 4} ${y - 16} q-2 18 12 20 q13 1 12 -12"/>
    <path d="M${x + 22} ${y - 8} l10 -8" stroke="#e63946" stroke-width="6"/>
    <circle cx="${x - 4}" cy="${y - 18}" r="6" fill="#ffd166"/>
  </g>`;
}
export function tautLineSVG(tipX, tipY, hookX, hookY, tension = 77) {
  const sag = Math.max(6, 60 - tension * 0.6);
  const mx = (tipX + hookX) / 2, my = (tipY + hookY) / 2 + sag;
  return `<path d="M${tipX} ${tipY} Q${mx} ${my} ${hookX - 4} ${hookY - 18}"
    fill="none" stroke="#fff7e6" stroke-width="4" stroke-linecap="round"/>
  <path d="M${tipX} ${tipY} Q${mx} ${my + 7} ${hookX - 4} ${hookY - 11}"
    fill="none" stroke="rgba(36,20,54,.45)" stroke-width="2" stroke-linecap="round"/>`;
}
import { starLabel } from "../data/rare-fish-harder-bonus.js";
export function weightPopSVG(x, y, fish) {
  const label = `${starLabel(fish)} ${fish.name.toUpperCase()} ${fish.kg}kg · +${fish.gold} GOLD`;
  const w = 34 + label.length * 13;
  return `<g class="pop-live"><rect x="${x - w / 2}" y="${y - 26}" width="${w}" height="38" rx="19"
    fill="#ffd166" stroke="#241436" stroke-width="4"/>
  <text x="${x}" y="${y}" text-anchor="middle" font-size="21" font-weight="900"
    fill="#241436">${label}</text></g>`;
}
export const hookLine = (fish) =>
  `HOOKED AT THE SHADOW TIP · ${fish.name.toUpperCase()} ${fish.kg}kg ON THE LINE`;
// Bait on the hook at the tip: fish eat this, never the lure.
export function baitOnHookSVG(x, y, bait) {
  if (!bait) return "";
  const fill = { dart: "#d8eef8", moth: "#fff7e6", frog: "#7ab648" }[bait.kind];
  const body = bait.kind === "worm"
    ? `<path d="M${x - 18} ${y + 8} q10 -14 22 -6 q12 8 24 -2" fill="none" stroke="#e86a92" stroke-width="8" stroke-linecap="round"/>`
    : `<path d="M${x - 24} ${y} Q${x} ${y - 14} ${x + 24} ${y} Q${x} ${y + 12} ${x - 24} ${y} Z" fill="${fill}" stroke="#241436" stroke-width="3"/><circle cx="${x + 14}" cy="${y - 2}" r="3" fill="#241436"/>`;
  return `<g transform="rotate(-18 ${x} ${y})">${body}</g>`;
}
