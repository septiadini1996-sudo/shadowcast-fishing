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
    <svg viewBox="0 0 900 120" style="width:100%;height:66px">${fishSVG(last.fish, 450, 60, 1.15)}</svg>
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
