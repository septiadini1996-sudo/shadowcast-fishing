// Cover: one mechanic, not dense. Sun west behind Mira, ray to the
// lure, shadow thrown away from the sun across three depth zones,
// fish turning in the air at the tip. One PLAN, forecast chips.
import { STATE, catalogueLine } from "../data/one-run-one-day-counted.js";
import { planCast, planLine } from "../cast/cast-plus-shadow-equals-tip.js";
import { forecast } from "../forecast/three-hour-shadow-forecast.js";
import { bitePattern } from "../bite/read-the-second-ring.js";
import { keeperSVG } from "../art/keeper-flat-vector-cel-shade.js";
import { fishSVG } from "../art/fish-look-like-their-species.js";
import { shadowSVG, depthZonesSVG } from "../art/shadow-tip-on-the-water.js";
import { lakeSVG, dockSVG } from "../art/lake-sky-carries-the-mood.js";
import { crossingLine } from "../shadow/tip-crosses-depth-band.js";
import { strikeWindowMs } from "../bite/strike-window-by-species.js";
import { leapArc } from "../feel/fish-turns-in-air.js";
import { bestMoveLine } from "../decision/four-moves-one-hour.js";
import { nameplateSVG } from "../feel/keeper-nameplate-under-figure.js";
import { splashCrownSVG } from "../feel/fish-splash-crown-at-landing.js";
export function coverScreen() {
  const p = planCast(STATE.lure, STATE.hour);
  const f = forecast(STATE.lure, STATE.hour);
  const bite = bitePattern(p.fish);
  const arc = leapArc(p.fish.kg);
  return `
  <svg class="scene" viewBox="0 0 1024 640">${lakeSVG()}${depthZonesSVG()}
    <path d="M196 322 L560 486" stroke="rgba(255,209,102,.65)" stroke-width="4" stroke-dasharray="3 12" stroke-linecap="round"/>
    <path d="M214 292 L560 472" stroke="rgba(255,209,102,.35)" stroke-width="3" stroke-dasharray="3 14" stroke-linecap="round"/>
    ${shadowSVG(560, 486, 812, 520)}
    ${dockSVG()}${keeperSVG(148, 292, 1.22, STATE.caught)}${nameplateSVG(148, 552)}
    <path d="M212 346 L488 222" stroke="#241436" stroke-width="9" stroke-linecap="round"/>
    <path d="M212 346 L488 222" stroke="#8a5a2b" stroke-width="4" stroke-linecap="round"/>
    <circle cx="392" cy="265" r="7" fill="none" stroke="#241436" stroke-width="3"/>
    <circle cx="446" cy="241" r="6" fill="none" stroke="#241436" stroke-width="3"/>
    <path d="M488 222 Q556 330 560 486" fill="none" stroke="#fff7e6" stroke-width="3" stroke-linecap="round"/>
    <circle cx="560" cy="486" r="14" fill="#e63946" stroke="#241436" stroke-width="4"/>
    <path d="M547 486 h26" stroke="#fff7e6" stroke-width="5"/>
    <path d="M700 528 Q756 ${528 - arc.height} 812 512" fill="none" stroke="rgba(255,247,230,.55)" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/>
    <g transform="rotate(${-arc.turn} 812 440)">${fishSVG(p.fish, 812, 440, 1.2, true)}</g>
    ${splashCrownSVG(812, 524, p.fish.kg)}
    ${[[742, 500], [772, 486], [856, 492], [884, 508]].map(([x, y]) =>
      `<circle cx="${x}" cy="${y}" r="5" fill="#dff6ff" stroke="#241436" stroke-width="2"/>`).join("")}
    <text x="812" y="388" text-anchor="middle" font-size="25" font-weight="900" fill="#fff7e6" stroke="#241436" stroke-width="5" paint-order="stroke">${p.fish.name.toUpperCase()} ${p.fish.kg}kg</text>
    <text x="560" y="450" text-anchor="middle" font-size="17" font-weight="900" fill="#fff7e6" stroke="#241436" stroke-width="4" paint-order="stroke">LURE ${p.cast}m</text>
  </svg>
  <div class="topbar"><span class="logo">SHADOWCAST</span>
    <span class="chip">${STATE.hour}:00 · ${STATE.spot.name.toUpperCase()}</span>
    <span class="chip">CAUGHT <b>${STATE.caught}</b></span>
    <span class="chip">DAY <b>${STATE.gold} GOLD</b></span>
    <span class="chip">${STATE.lure.name.toUpperCase()}</span></div>
  <div class="plan"><div class="big">PLAN: ${planLine(p).replace("RISES", "<b>RISES</b>")}</div>
    <div class="sub">Fish strike the shadow, never the lure · ${bestMoveLine(STATE)} · ${strikeWindowMs(p.fish)}ms window</div></div>
  <div class="forecast">${f.map((x) => `<span class="chip">${x.label} ${x.hour}:00 · SHADOW ${x.shadow}m</span>`).join("")}</div>
  <div class="dockbar">
    <button class="btn" data-act="cast">CAST NOW</button>
    <button class="btn alt" data-act="wait">WAIT 1H → TIP ${f[1].tip}m</button>
    <button class="btn warn" data-act="hook">HOOK ON 2ND RING</button>
    <span class="foot">${catalogueLine}</span></div>`;
}
