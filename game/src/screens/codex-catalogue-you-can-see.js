// Codex: every tab opens its own real catalogue cards.
import { SPECIES, FORMS } from "../data/seventy-two-species-four-forms-each.js";
import { LURES } from "../data/forty-eight-lures-cast-the-silhouette.js";
import { SPOTS } from "../data/twenty-four-spots-cut-the-shadow.js";
import { WEATHER } from "../data/thirty-six-weather-turns-bend-light.js";
import { HOURS } from "../data/twelve-lake-hours-move-the-sun.js";
import { STATE, catalogueLine } from "../data/one-run-one-day-counted.js";
import { fishSVG } from "../art/fish-look-like-their-species.js";
import { planCast, formMult } from "../cast/cast-plus-shadow-equals-tip.js";
import { codexDepthLines } from "../systems/depth-you-can-count.js";
import { rarityLine } from "../data/rare-fish-harder-bonus.js";
import { spotAllowance } from "../map/spot-shadow-allowance.js";
import { starLabel, rarityCounts } from "../data/rare-fish-harder-bonus.js";
import { strikeWindowMs } from "../bite/strike-window-by-species.js";
import { soundButton } from "../feel/sound-on-speaker-off-crossed.js";
const TABS = [["species", "SPECIES 72"], ["lures", "LURES 48"], ["spots", "SPOTS 24"],
  ["hours", "HOURS 12"], ["weather", "WEATHER 36"], ["forms", "FORMS 288"]];
const card = (nm, mt) => `<div class="card"><div class="nm">${nm}</div><div class="mt">${mt}</div></div>`;
function grid(tab) {
  if (tab === "lures") return LURES.slice(0, 18).map((l) =>
    card(l.name, `${l.kind} shadow · cast ${l.cast}m · ${l.price}g`)).join("");
  if (tab === "spots") return SPOTS.slice(0, 18).map((s) =>
    card(s.name, `${s.depth} · shadow ${spotAllowance(s).delta >= 0 ? "+" : ""}${spotAllowance(s).delta}m`)).join("");
  if (tab === "hours") return HOURS.map((h) =>
    card(`${h.h}:00`, `shadow ${h.shadow}m · ${h.sun}`)).join("");
  if (tab === "weather") return WEATHER.slice(0, 18).map((w) =>
    card(w.sky, `${w.wind} · shadow ${w.shadowMod >= 0 ? "+" : ""}${w.shadowMod}m`)).join("");
  if (tab === "forms") return FORMS.map((f) =>
    card(f, `gold x${formMult(f)} · ${{ Fry: "tip under 16m", Adult: "tip 16-24m",
      "Shadow-fed": "deep tip after 17:00", Legend: "tip 38m+ at sunset" }[f]}`)).join("");
  return SPECIES.slice(0, 18).map((s) => `
    <div class="card"><svg viewBox="-120 -60 240 120" style="width:100%;height:29px">${fishSVG(s, 0, 0, 0.9)}</svg>
    <div class="nm">${s.name}</div><div class="mt">${starLabel(s)} ${s.depth} · ${s.gold}g · ${strikeWindowMs(s)}ms</div></div>`).join("");
}
export function codexScreen() {
  const tab = STATE.codexTab;
  return `<div class="topbar"><span class="logo">SHADOWCAST</span>
    <span class="chip">CODEX</span><span class="chip">★ RARE = HARDER HOOK, BONUS GOLD</span><span class="chip">RARITY ★${rarityCounts(SPECIES)[0]} → ★★★★★${rarityCounts(SPECIES)[4]}</span>${soundButton(STATE.sound)}</div>
  <div class="panel codex-panel"><h1>CODEX · <b>72 SPECIES</b> · 288 FORMS</h1>
    <div class="tabs">${TABS.map(([id, label]) =>
      `<button class="tab${id === tab ? "" : " off"}" data-act="tab:${id}">${label}</button>`).join("")}
    </div>
    <div class="grid">${grid(tab)}</div>
    <div class="depth-lines">${[...codexDepthLines(STATE, planCast(STATE.lure, STATE.hour)), rarityLine(planCast(STATE.lure, STATE.hour).fish)].map((l) => `<div class="dl">${l}</div>`).join("")}</div>
  </div>
  <div class="dockbar"><button class="btn" data-act="cover">BACK TO CAST</button>
    <span class="foot">${catalogueLine}</span></div>`;
}
