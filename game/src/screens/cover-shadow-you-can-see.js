// Cover: one mechanic, not dense. One PLAN, forecast chips.
import { STATE, catalogueLine } from "../data/one-run-one-day-counted.js";
import { planCast, planLine } from "../cast/cast-plus-shadow-equals-tip.js";
import { forecast } from "../forecast/three-hour-shadow-forecast.js";
import { bitePattern } from "../bite/read-the-second-ring.js";
import { keeperSVG } from "../art/keeper-flat-vector-cel-shade.js";
import { fishSVG } from "../art/fish-look-like-their-species.js";
import { shadowSVG, depthZonesSVG, zoneLegendLine } from "../art/shadow-tip-on-the-water.js";
import { rodBend } from "../feel/line-tension-bends-the-rod.js";
import { hookInMouthSVG, tautLineSVG, hookPoint, weightPopSVG } from "../feel/hook-set-you-can-see.js";
import { lakeSVG, dockSVG } from "../art/lake-sky-carries-the-mood.js";
import { crossingLine } from "../shadow/tip-crosses-depth-band.js";
import { strikeWindowMs } from "../bite/strike-window-by-species.js";
import { leapArc } from "../feel/fish-turns-in-air.js";
import { nameplateSVG } from "../feel/keeper-nameplate-under-figure.js";
import { splashCrownSVG } from "../feel/fish-splash-crown-at-landing.js";
import { starLabel, rarityName } from "../data/rare-fish-harder-bonus.js";
export function coverScreen() {
  const p = planCast(STATE.lure, STATE.hour);
  const f = forecast(STATE.lure, STATE.hour);
  const bite = bitePattern(p.fish);
  const arc = leapArc(p.fish.kg);
  const rod = rodBend(p.fish);
  const hook = hookPoint(812, 440, 1.2, arc.turn);
  return `
  <svg class="scene" viewBox="0 0 1024 640">${lakeSVG()}${depthZonesSVG()}
    <path d="M196 322 L560 486" stroke="rgba(255,209,102,.65)" stroke-width="4" stroke-dasharray="3 12" stroke-linecap="round"/>
    <path d="M214 292 L560 472" stroke="rgba(255,209,102,.35)" stroke-width="3" stroke-dasharray="3 14" stroke-linecap="round"/>
    ${shadowSVG(560, 486, 812, 520)}
    ${dockSVG()}${keeperSVG(148, 292, 1.22, STATE.caught)}${nameplateSVG(148, 534)}
    <path d="M212 346 Q330 338 418 272 Q468 234 496 252" fill="none" stroke="#241436" stroke-width="11" stroke-linecap="round"/>
    <path d="M212 346 Q330 338 418 272 Q468 234 496 252" fill="none" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/>
    <circle cx="322" cy="326" r="7" fill="none" stroke="#241436" stroke-width="3"/>
    <circle cx="418" cy="272" r="6" fill="none" stroke="#241436" stroke-width="3"/>
    ${tautLineSVG(496, 252, 560, 486, 40)}
    ${tautLineSVG(560, 486, hook.x, hook.y, rod.tension)}
    <g transform="rotate(24 560 486)"><ellipse cx="560" cy="486" rx="26" ry="11" fill="#e63946" stroke="#241436" stroke-width="4"/>
    <path d="M538 486 l-16 -10 M538 486 l-16 10" stroke="#ffd166" stroke-width="6" stroke-linecap="round"/>
    <circle cx="572" cy="482" r="4" fill="#fff7e6"/></g>
    <path d="M700 528 Q756 ${528 - arc.height} 812 512" fill="none" stroke="rgba(255,247,230,.55)" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/>
    <g transform="rotate(${-arc.turn} 812 440)">${fishSVG(p.fish, 812, 440, 1.2, true)}</g>
    ${hookInMouthSVG(hook.x, hook.y)}
    ${splashCrownSVG(812, 524, p.fish.kg)}
    ${weightPopSVG(800, 338, p.fish)}
  </svg>
  <div class="topbar"><span class="logo">SHADOWCAST</span>
    <span class="chip">${STATE.hour}:00 · ${STATE.spot.name.toUpperCase()}</span>
    <span class="chip">CAUGHT <b>${STATE.caught}</b></span>
    <span class="chip">DAY <b>${STATE.gold} GOLD</b></span>
    <span class="chip">${STATE.lure.name.toUpperCase()} · ${STATE.weather.sky.toUpperCase()}</span></div>
  <div class="plan"><div class="big">PLAN: ${planLine(p).replace("RISES", "<b>RISES</b>")}</div>
    <div class="sub">${STATE.msg || `RING 2 STRIKE · ${starLabel(p.fish)} ${rarityName(p.fish)} · hook in ${strikeWindowMs(p.fish)}ms or lose it · ${rod.label} · ${STATE.castsLeft} CASTS LEFT`}</div></div>
  <div class="forecast">${f.map((x) => `<span class="chip">${x.label} ${x.hour}:00 · SHADOW ${x.shadow}m</span>`).join("")}<span class="chip zones">${zoneLegendLine}</span></div>
  <div class="dockbar">
    <button class="btn" data-act="cast">CAST NOW</button>
    <button class="btn alt" data-act="wait">WAIT 1H</button>
    <button class="btn warn" data-act="hook">${bite.tell}</button>
    <button class="btn alt" data-act="swap">SWAP LURE</button>
    <span class="foot">${catalogueLine}</span></div>`;
}
