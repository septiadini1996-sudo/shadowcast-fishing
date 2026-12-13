// Log and shop: what the day was worth, counted in gold, with the
// sell-or-release decision printed in numbers beside the catch.
import { STATE, catalogueLine } from "../data/one-run-one-day-counted.js";
import { dayWorth } from "../feel/catch-lands-with-weight.js";
import { sellValue, releaseValue } from "../shop/sell-or-release-by-number.js";
import { fishSVG } from "../art/fish-look-like-their-species.js";
import { planCast } from "../cast/cast-plus-shadow-equals-tip.js";
import { logDepthLines } from "../systems/depth-you-can-count.js";
export function logScreen() {
  const last = STATE.log[STATE.log.length - 1];
  return `<div class="topbar"><span class="logo">SHADOWCAST</span>
    <span class="chip">DAY LOG · ${STATE.hour}:00</span>
    <span class="chip">CAUGHT <b>${STATE.caught}</b></span>
    <span class="chip">DAY <b>${STATE.gold} GOLD</b></span></div>
  <div class="panel"><h1>THE DAY WAS WORTH <b>${dayWorth(STATE.log)} GOLD</b></h1>
    <svg viewBox="0 0 900 120" style="width:100%;height:66px">
      <path d="M502 2 L502 44" stroke="#241436" stroke-width="5"/>
      <path d="M502 44 q-16 12 -5 24 q9 9 18 0" fill="none" stroke="#241436" stroke-width="5"/>
      <g transform="rotate(-14 380 66)">${fishSVG(last.fish, 380, 66, 1.25)}</g>
      <path d="M238 104 q16 -18 34 -6 M452 106 q18 -16 36 -4" stroke="#1d6f7a" stroke-width="6" fill="none" stroke-linecap="round"/>
      <rect x="633" y="58" width="14" height="48" rx="6" fill="#7a4a21" stroke="#241436" stroke-width="3"/>
      <circle cx="640" cy="44" r="38" fill="#fff7e6" stroke="#241436" stroke-width="4"/>
      <path d="M640 44 L664 22" stroke="#c0392b" stroke-width="6" stroke-linecap="round"/>
      <circle cx="640" cy="44" r="6" fill="#241436"/>
      <text x="640" y="72" text-anchor="middle" font-size="23" font-weight="900" fill="#241436">${last.kg}kg</text>
      <text x="706" y="58" font-size="30" font-weight="900" fill="#b9770e">+${last.gold} GOLD</text>
    </svg>
    <div class="rows">
      ${STATE.log.map((c) => `<div class="row"><span class="grow">${c.fish.name} · ${c.form} · ${c.kg}kg</span><span class="gold">+${c.gold} GOLD</span></div>`).join("")}
      <div class="row"><span class="grow">${sellValue(last).text}</span><span>or</span><span class="bad">${releaseValue(last).text}</span></div>
    </div>
    <div class="rows">
      <div class="row"><span class="grow">SHOP · Sunset Spear Rod — cast +6m, tip reaches deep earlier</span><span class="gold">180 GOLD</span></div>
      <div class="row"><span class="grow">SHOP · Glass Line — cast +2m, shadow stays sharp in wind</span><span class="gold">90 GOLD</span></div>
    </div>
    <div class="depth-lines">${logDepthLines(STATE, planCast(STATE.lure, STATE.hour)).map((l) => `<div class="dl">${l}</div>`).join("")}</div>
  </div>
  <div class="dockbar"><button class="btn" data-act="cover">CAST AGAIN</button>
    <button class="btn alt" data-act="codex">CODEX</button>
    <span class="foot">${catalogueLine}</span></div>`;
}
