import { rarityStars } from "../data/rare-fish-harder-bonus.js";
export const staminaOf = (fish) => 15 + rarityStars(fish) * 16;
export const reelDrain = (fish) => 20 + rarityStars(fish) * 2;
export const tensionGain = (fish) => 8 + rarityStars(fish) * 4;
export function newFight(fish) {
  return { stamina: staminaOf(fish), max: staminaOf(fish), tension: 30 };
}
export function reelOnce(fight, fish) {
  fight.stamina = Math.max(0, fight.stamina - reelDrain(fish));
  fight.tension = Math.min(100, fight.tension + tensionGain(fish));
  return fight.stamina <= 0 ? "landed" : fight.tension >= 100 ? "snapped" : "fighting";
}
export function easeLine(fight, fish) {
  fight.tension = Math.max(0, fight.tension - 34);
  fight.stamina = Math.min(fight.max, fight.stamina + 4 + rarityStars(fish));
  return fight;
}
const bar = (v, max) => "▓".repeat(Math.round(10 * v / max))
  + "░".repeat(10 - Math.round(10 * v / max));
export const fightLine = (fight, fish) =>
  `REELING ${bar(fight.max - fight.stamina, fight.max)} · STAMINA ${fight.stamina}/${fight.max}`;
export const tensionZone = (t) => t < 12 || t > 88 ? "DANGER"
  : t < 28 || t > 72 ? "CAUTION" : "SAFE";
export const tensionGauge = (fight) => {
  const zone = tensionZone(fight.tension), x = 34 + 2.28 * fight.tension;
  const color = zone === "SAFE" ? "#7be495" : zone === "CAUTION" ? "#ffd166" : "#ff8fa3";
  return `<g class="tension-gauge" role="img" aria-label="Tension gauge: danger, caution, safe center" text-anchor="middle" font-weight="900" fill="#fff7e6">
  <rect x="29" y="126" width="238" height="60" rx="13" fill="#1d1430e8" stroke="#241436" stroke-width="3"/>
  <text x="148" y="143" font-size="13">TENSION ${fight.tension}% · <tspan fill="${color}">${zone}</tspan></text>
  <path d="M34 156h27M235 156h27" stroke="#e63946" stroke-width="16"/>
  <path d="M61 156h37M198 156h37" stroke="#ffd166" stroke-width="16"/>
  <path d="M98 156h100" stroke="#35c759" stroke-width="16"/>
  <rect x="34" y="148" width="228" height="16" fill="none" stroke="#241436" stroke-width="3"/>
  <path d="M${x} 144v24" stroke="#241436" stroke-width="7" stroke-linecap="round"/>
  <path d="M${x} 144v24" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
  <text x="148" y="180" font-size="10">DANGER · CAUTION · SAFE · CAUTION · DANGER</text></g>`;
};
export const junkCatch = (seed) => seed % 2
  ? { name: "OLD SANDAL", line: "Hooked an OLD SANDAL — the lake laughs. +0 GOLD" }
  : { name: "LAKE WEED", line: "Hooked a clump of LAKE WEED — no fish, just salad. +0 GOLD" };
