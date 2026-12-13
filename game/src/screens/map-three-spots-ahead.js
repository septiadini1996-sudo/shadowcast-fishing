// Lake map: three spots ahead, each a real move costing an hour.
import { STATE, catalogueLine } from "../data/one-run-one-day-counted.js";
import { SPOTS } from "../data/twenty-four-spots-cut-the-shadow.js";
import { forecast } from "../forecast/three-hour-shadow-forecast.js";
import { planCast } from "../cast/cast-plus-shadow-equals-tip.js";
import { mapDepthLines } from "../systems/depth-you-can-count.js";
import { spotValue } from "../decision/spot-steals-shadow-price.js";
import { lakeContoursSVG } from "../map/lake-contours-show-depth.js";
import { spotLandmarksSVG } from "../map/reeds-cliff-pier-mark-spots.js";
import { spotRaysSVG } from "../map/shadow-rays-to-each-spot.js";
import { keeperMarkerSVG } from "../map/keeper-marker-stands-here.js";
import { sunArcSVG } from "../map/sun-path-arc-over-lake.js";
import { DEPTH_BANDS } from "../map/depth-legend-reads-at-glance.js";
import { soundButton } from "../feel/sound-on-speaker-off-crossed.js";
export function mapScreen() {
  const f = forecast(STATE.lure, STATE.hour);
  const off = ((STATE.hour - 16 + STATE.seed) * 3) % SPOTS.length;
  const ahead = [1, 5, 23].map((i) => SPOTS[(i + off) % SPOTS.length])
    .filter((s) => s.id !== STATE.spot.id);
  return `<div class="topbar"><span class="logo">SHADOWCAST</span>
    <span class="chip">LAKE MAP · ${STATE.hour}:00</span>
    <span class="chip">CAUGHT <b>${STATE.caught}</b></span>
    <span class="chip">DAY <b>${STATE.gold} GOLD</b></span>${soundButton(STATE.sound)}</div>
  <div class="panel map-panel"><h1>THREE SPOTS AHEAD — <b>THE SUN DECIDES</b></h1>
    <div class="tabs"><span class="tab">SUN PATH ${f.map((x) => `${x.hour}:00 ${x.shadow}m`).join(" → ")}</span></div>
    <div class="rows">
      <div class="row"><span class="grow">YOU · ${STATE.spot.name} — ${STATE.spot.note}</span><span>TIP ${f[0].tip}m</span></div>
      ${ahead.map((s, i) => { const v = spotValue(s, f[0].tip, STATE.lure, STATE.hour);
        return `<div class="row"><span class="grow">${i + 1} · ${s.name} — ${s.note}</span><span>ARRIVE TIP ${v.tip}m · ${v.fish.name.toUpperCase()} EV ${v.ev}</span><button class="btn mini" data-act="spot:${s.id}">MOVE -1H</button></div>`; }).join("")}
    </div>
    <svg class="map-lake" viewBox="0 0 900 170" style="width:100%;height:124px;margin-top:4px">
      <path d="M40 96 Q140 30 340 44 Q560 18 700 52 Q860 44 868 104 Q850 160 640 158 Q380 172 190 152 Q48 148 40 96 Z" fill="#1d6f7a" stroke="#241436" stroke-width="4"/>
      <path d="M560 30 Q700 24 868 104 Q850 160 640 158 Q590 120 560 30 Z" fill="rgba(16,8,44,.28)"/>
      ${lakeContoursSVG()}${sunArcSVG()}
      <circle cx="150" cy="34" r="26" fill="#ffd166" stroke="#241436" stroke-width="4"/>
      <text x="196" y="30" font-size="20" font-weight="900" fill="#241436">${STATE.hour}:00 SUN WEST</text>
      ${spotRaysSVG()}${spotLandmarksSVG()}
      <path d="M150 108 L370 74 L570 122 L772 82" fill="none" stroke="#fff7e6" stroke-width="6" stroke-dasharray="16 12" stroke-linecap="round"/>
      ${keeperMarkerSVG(150, 108)}
      ${[[370, 74, "#fff7e6", "1 CLIFF"], [570, 122, "#fff7e6", "2 STEPS"], [772, 82, "#ffd166", "3 PIER"]]
        .map(([x, y, fill, label]) => `<circle cx="${x}" cy="${y}" r="15" fill="${fill}" stroke="#241436" stroke-width="4"/><text x="${x}" y="${y + 38}" text-anchor="middle" font-size="20" font-weight="900" fill="#fff7e6" stroke="#241436" stroke-width="4" paint-order="stroke">${label}</text>`).join("")}
      <text x="150" y="146" text-anchor="middle" font-size="20" font-weight="900" fill="#fff7e6" stroke="#241436" stroke-width="4" paint-order="stroke">YOU</text>
    </svg>
    <div class="legend-bands">${DEPTH_BANDS.map((b) => `<span class="${b.name.toLowerCase()}">${b.name} ${b.range}</span>`).join("")}</div>
    <div class="depth-lines"><div class="dl">${mapDepthLines(STATE, planCast(STATE.lure, STATE.hour))[0]}</div></div>
  </div>
  <div class="dockbar"><button class="btn" data-act="cover">BACK TO CAST</button>
    <span class="foot">${catalogueLine}</span></div>`;
}
