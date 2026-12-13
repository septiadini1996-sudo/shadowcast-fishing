import { STATE, catalogueLine } from "../data/one-run-one-day-counted.js";
import { forecast } from "../forecast/three-hour-shadow-forecast.js";
import { bitePattern } from "../bite/read-the-second-ring.js";
import { keeperSVG } from "../art/keeper-flat-vector-cel-shade.js";
import { fishSVG } from "../art/fish-look-like-their-species.js";
import { shadowSVG, depthZonesSVG, zoneLegendLine } from "../art/shadow-tip-on-the-water.js";
import { rodBend } from "../feel/line-tension-bends-the-rod.js";
import { hookInMouthSVG, tautLineSVG, hookPoint, weightPopSVG, baitOnHookSVG } from "../feel/hook-set-you-can-see.js";
import { baitLine } from "../shop/bait-for-this-fish.js";
import { lakeSVG, dockSVG } from "../art/lake-sky-carries-the-mood.js";
import { strikeWindowMs } from "../bite/strike-window-by-species.js";
import { leapArc } from "../feel/fish-turns-in-air.js";
import { nameplateSVG } from "../feel/keeper-nameplate-under-figure.js";
import { splashCrownSVG } from "../feel/fish-splash-crown-at-landing.js";
import { starLabel as coverStars } from "../data/rare-fish-harder-bonus.js";
import { soundButton } from "../feel/sound-on-speaker-off-crossed.js";
import { bestSwap } from "../decision/lure-swap-trades-tip.js";
import { biteFrame } from "../feel/bite-reads-in-the-frame.js";
import { ringRadii } from "../feel/water-rings-expand-from-tip.js";
import { countedLine } from "../feel/damage-pop-gold-counted.js";
import { plankBend } from "../feel/dock-planks-creak-under-keeper.js";
import { preview } from "../plan/turn-plan-preview.js";
import { fightLine, newFight } from "../bite/stamina-by-rarity-reeling.js";
import { rarityStars } from "../data/rare-fish-harder-bonus.js";
export function coverScreen() {
  const pv = preview(STATE.lure, STATE.hour), p = pv.now;
  const f = forecast(STATE.lure, STATE.hour), bite = bitePattern(p.fish);
  const arc = leapArc(p.fish.kg), rod = rodBend(p.fish);
  const hook = hookPoint(812, 440, 1.2, arc.turn);
  const rodPath = "M210 348 C302 342 402 248 498 264";
  const fight = STATE.fight || newFight(p.fish);
  const mythic = rarityStars(p.fish) === 6;
  return `
  <svg class="scene" viewBox="0 0 1024 640">${lakeSVG()}${depthZonesSVG()}
    <path d="M196 322 L560 486" stroke="rgba(255,209,102,.65)" stroke-width="4" stroke-dasharray="3 12" stroke-linecap="round"/>
    <path d="M214 292 L560 472" stroke="rgba(255,209,102,.35)" stroke-width="3" stroke-dasharray="3 14" stroke-linecap="round"/>
    ${shadowSVG(560, 486, 812, 520, biteFrame(p.fish).rings)}
    ${dockSVG()}${keeperSVG(148, 292, 1.22, STATE.caught)}${nameplateSVG(148, 534)}
    <path d="M56 550 Q148 ${550 + plankBend(p.fish.kg).mm} 244 550" fill="none" stroke="rgba(36,20,54,.55)" stroke-width="5" stroke-linecap="round"/>
    <path d="${rodPath}" fill="none" stroke="#241436" stroke-width="11" stroke-linecap="round"/>
    <path d="${rodPath}" fill="none" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/>
    <g fill="none" stroke="#241436" stroke-width="3"><circle cx="330" cy="322" r="7"/><circle cx="432" cy="268" r="6"/><circle cx="498" cy="264" r="5"/></g>
    <path d="M196 348 L228 346" stroke="#3a2a1e" stroke-width="13" stroke-linecap="round"/>
    <circle cx="238" cy="362" r="13" fill="#ffd166" stroke="#241436" stroke-width="4"/>
    <circle cx="238" cy="362" r="5" fill="#241436"/><path d="M238 362 l14 12" stroke="#241436" stroke-width="4" stroke-linecap="round"/>
    <circle cx="219" cy="348" r="11" fill="#f0bd8f" stroke="#241436" stroke-width="4"/>
    <circle cx="255" cy="343" r="12" fill="#ffd9b3" stroke="#241436" stroke-width="4"/>
    ${tautLineSVG(498, 264, 560, 486, 40)}${tautLineSVG(560, 486, hook.x, hook.y, rod.tension)}
    <g transform="rotate(24 560 486)"><path d="M528 486 L560 472 L594 486 L560 500Z" fill="#e63946" stroke="#241436" stroke-width="4"/>
    <path d="M540 486 h42 M560 472 v28" stroke="#ffd166" stroke-width="4"/>
    <circle cx="560" cy="486" r="5" fill="#fff7e6" stroke="#241436" stroke-width="3"/></g>
    <path d="M700 528 Q756 ${528 - arc.height} 812 512" fill="none" stroke="rgba(255,247,230,.55)" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/>
    <path d="M936 356 q34-16 62-8 M944 392 q36-8 60 4 M928 424 q30 2 52 16" fill="none" stroke="rgba(223,246,255,.65)" stroke-width="5" stroke-linecap="round"/>
    <g transform="rotate(${-arc.turn} 812 440)">${fishSVG(p.fish, 812, 440, 1.2, true)}</g>
    ${baitOnHookSVG(hook.x + 2, hook.y + 4, STATE.bait)}${hookInMouthSVG(hook.x, hook.y)}
    <ellipse cx="812" cy="524" rx="${ringRadii(p.fish.ring)[2] + 44}" ry="30" fill="none" stroke="rgba(223,246,255,.35)" stroke-width="4"/>
    ${splashCrownSVG(812, 524, p.fish.kg)}${weightPopSVG(772, 318, p.fish)}
  </svg>
  <div class="topbar"><span class="logo">SHADOWCAST</span>
    <span class="chip">${STATE.hour}:00 · ${STATE.spot.name.toUpperCase()}</span>
    <span class="chip">${countedLine(STATE.caught, STATE.gold)}</span>
    <span class="chip">${STATE.lure.name.toUpperCase()} · ${STATE.weather.sky.toUpperCase()}</span>${soundButton(STATE.sound)}</div>
  <div class="plan"><div class="big">PLAN: ${pv.line.replace("RISES", "<b>RISES</b>")}</div>
    <div class="sub">${STATE.msg || `RING ${p.fish.ring} STRIKE · ${coverStars(p.fish)} · ${baitLine(STATE.bait, p.fish)} · hook ${strikeWindowMs(p.fish, STATE.bait)}ms · WAIT +${pv.waitGain}m`}</div></div>
  <div class="forecast">${f.map((x) => `<span class="chip">${x.label} ${x.hour}:00 · SHADOW ${x.shadow}m</span>`).join("")}${mythic ? `<span class="chip fight">${fightLine(fight, p.fish)}</span>` : `<span class="chip zones">${zoneLegendLine}</span>`}</div>
  <div class="dockbar">
    <button class="btn" data-act="cast">CAST NOW</button>
    <button class="btn alt" data-act="wait">${STATE.phase === "reel" ? "EASE LINE" : "WAIT 1H"}</button>
    <button class="btn warn" data-act="hook">${STATE.phase === "reel" ? "REEL IN" : bite.tell}</button>
    <button class="btn alt" data-act="swap">SWAP ${bestSwap(STATE, STATE.hour).kind.toUpperCase()}</button>
    <span class="foot">${catalogueLine}</span></div>`;
}
