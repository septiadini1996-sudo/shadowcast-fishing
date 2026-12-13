// Lake map: three spots ahead, sun path, shadow each spot allows.
// Spots matter because cliffs and reeds cut the shadow differently.
import { STATE, catalogueLine } from "../data/one-run-one-day-counted.js";
import { SPOTS } from "../data/twenty-four-spots-cut-the-shadow.js";
import { forecast } from "../forecast/three-hour-shadow-forecast.js";
import { planCast } from "../cast/cast-plus-shadow-equals-tip.js";
import { mapDepthLines } from "../systems/depth-you-can-count.js";
export function mapScreen() {
  const f = forecast(STATE.lure, STATE.hour);
  const ahead = [SPOTS[1], SPOTS[5], SPOTS[23]];
  return `<div class="topbar"><span class="logo">SHADOWCAST</span>
    <span class="chip">LAKE MAP · ${STATE.hour}:00</span>
    <span class="chip">CAUGHT <b>${STATE.caught}</b></span>
    <span class="chip">DAY <b>${STATE.gold} GOLD</b></span></div>
  <div class="panel"><h1>THREE SPOTS AHEAD — <b>THE SUN DECIDES</b></h1>
    <div class="tabs"><span class="tab">SUN PATH ${f.map((x) => `${x.hour}:00 ${x.shadow}m`).join(" → ")}</span></div>
    <div class="rows">
      <div class="row"><span class="grow">YOU · ${STATE.spot.name} — ${STATE.spot.note}</span><span>TIP ${f[0].tip}m</span></div>
      ${ahead.map((s, i) => `<div class="row"><span class="grow">${i + 1} · ${s.name} — ${s.note}</span><span>${s.depth.toUpperCase()} WATER</span></div>`).join("")}
    </div>
    <svg viewBox="0 0 900 170" style="width:100%;height:92px;margin-top:6px">
      <path d="M60 150 Q450 -60 840 150" fill="none" stroke="#e86a4e" stroke-width="6" stroke-dasharray="14 10"/>
      <circle cx="620" cy="52" r="34" fill="#ffd166" stroke="#241436" stroke-width="4"/>
      <text x="620" y="20" text-anchor="middle" font-size="19" font-weight="900" fill="#241436">16:00 SUN</text>
      <path d="M60 150 L840 150" stroke="#1d6f7a" stroke-width="10" stroke-linecap="round"/>
      ${[120, 360, 600, 810].map((x, i) => `<circle cx="${x}" cy="150" r="13" fill="${i === 0 ? "#c0392b" : "#fff7e6"}" stroke="#241436" stroke-width="4"/><text x="${x}" y="182" text-anchor="middle" font-size="0" fill="#241436"></text>`).join("")}
      <text x="120" y="132" text-anchor="middle" font-size="17" font-weight="900" fill="#241436">YOU</text>
      <text x="810" y="132" text-anchor="middle" font-size="17" font-weight="900" fill="#241436">PIER</text>
    </svg>
    <div class="depth-lines">${mapDepthLines(STATE, planCast(STATE.lure, STATE.hour)).map((l) => `<div class="dl">${l}</div>`).join("")}</div>
  </div>
  <div class="dockbar"><button class="btn" data-act="cover">BACK TO CAST</button>
    <span class="foot">${catalogueLine}</span></div>`;
}
