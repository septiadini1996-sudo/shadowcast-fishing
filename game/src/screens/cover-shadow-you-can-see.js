// Cover: one mechanic, not dense. Keeper, bent rod, taut line, lure,
// long shadow, fish leaping at the tip, rings, one PLAN, forecast chips.
// Interface on sky and dock strips only; the water stays clean.
import { STATE, catalogueLine } from "../data/one-run-one-day-counted.js";
import { planCast, planLine } from "../cast/cast-plus-shadow-equals-tip.js";
import { forecast } from "../forecast/three-hour-shadow-forecast.js";
import { bitePattern } from "../bite/read-the-second-ring.js";
import { rodBend } from "../feel/line-tension-bends-the-rod.js";
import { keeperSVG } from "../art/keeper-flat-vector-cel-shade.js";
import { fishSVG } from "../art/fish-look-like-their-species.js";
import { shadowSVG } from "../art/shadow-tip-on-the-water.js";
import { lakeSVG, dockSVG } from "../art/lake-sky-carries-the-mood.js";
export function coverScreen() {
  const p = planCast(STATE.lure, STATE.hour);
  const f = forecast(STATE.lure, STATE.hour);
  const bite = bitePattern(p.fish);
  const rod = rodBend(p.fish);
  return `
  <svg class="scene" viewBox="0 0 1024 640">${lakeSVG()}
    ${shadowSVG(560, 486, 812, 520)}
    ${dockSVG()}${keeperSVG(150, 330, 1.05)}
    <path d="M262 330 Q420 ${300 - rod.bend} 560 486" fill="none" stroke="#241436" stroke-width="7" stroke-linecap="round"/>
    <path d="M262 330 Q420 ${300 - rod.bend} 560 486" fill="none" stroke="#fff7e6" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="560" cy="486" r="13" fill="#e63946" stroke="#241436" stroke-width="4"/>
    <path d="M548 486 h24" stroke="#fff7e6" stroke-width="5"/>
    ${fishSVG(p.fish, 812, 452, 1.25, true)}
    <path d="M740 520 q20 -34 44 -8 M830 524 q22 -30 42 -6" stroke="#fff7e6" stroke-width="6" fill="none" stroke-linecap="round"/>
    <text x="812" y="392" text-anchor="middle" font-size="24" font-weight="900" fill="#fff7e6" stroke="#241436" stroke-width="5" paint-order="stroke">${p.fish.name.toUpperCase()} ${p.fish.kg}kg</text>
    <text x="560" y="452" text-anchor="middle" font-size="17" font-weight="900" fill="#fff7e6" stroke="#241436" stroke-width="4" paint-order="stroke">LURE ${p.cast}m</text>
    <text x="812" y="566" text-anchor="middle" font-size="18" font-weight="900" fill="#ffd166" stroke="#241436" stroke-width="4" paint-order="stroke">SHADOW TIP ${p.tip}m · ${bite.tell}</text>
  </svg>
  <div class="topbar"><span class="logo">SHADOWCAST</span>
    <span class="chip">${STATE.hour}:00 · ${STATE.spot.name.toUpperCase()}</span>
    <span class="chip">CAUGHT <b>${STATE.caught}</b></span>
    <span class="chip">DAY <b>${STATE.gold} GOLD</b></span>
    <span class="chip">${STATE.lure.name.toUpperCase()}</span></div>
  <div class="plan"><div class="big">PLAN: ${planLine(p).replace("RISES", "<b>RISES</b>")}</div>
    <div class="sub">Fish strike the shadow, never the lure · wait 1h and the tip reaches deep water</div></div>
  <div class="forecast">${f.map((x) => `<span class="chip">${x.label} ${x.hour}:00 · SHADOW ${x.shadow}m</span>`).join("")}</div>
  <div class="dockbar">
    <button class="btn" data-act="cast">CAST NOW</button>
    <button class="btn alt" data-act="wait">WAIT 1H → TIP ${f[1].tip}m</button>
    <button class="btn warn" data-act="hook">HOOK ON 2ND RING</button>
    <span class="foot">${catalogueLine}</span></div>`;
}
