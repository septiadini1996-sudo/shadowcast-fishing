import { STATE, catalogueLine } from "../data/one-run-one-day-counted.js";
import { dayWorth } from "../feel/catch-lands-with-weight.js";
import { sellValue, releaseValue } from "../shop/sell-or-release-by-number.js";
import { fishSVG } from "../art/fish-look-like-their-species.js";
import { planCast } from "../cast/cast-plus-shadow-equals-tip.js";
import { scaleDialSVG } from "../log/scale-dial-swings-to-weight.js";
import { goldCoinsSVG } from "../log/gold-coins-count-the-day.js";
import { ledgerStampSVG, stampGrade } from "../log/ledger-stamp-grades-the-day.js";
import { rodIconSVG } from "../log/shop-gear-you-can-see.js";
import { catchRow } from "../log/catch-rows-tell-the-day.js";
import { logDepthLines } from "../systems/depth-you-can-count.js";
import { baitForFish, baitLine } from "../shop/bait-for-this-fish.js";
import { soundButton } from "../feel/sound-on-speaker-off-crossed.js";
import { shelfLine } from "../log/shop-prices-printed-in-gold.js";
export function logScreen() {
  const last = STATE.log[STATE.log.length - 1];
  const plan = planCast(STATE.lure, STATE.hour), target = plan.fish;
  const bait = baitForFish(target);
  return `<div class="topbar"><span class="logo">SHADOWCAST</span>
    <span class="chip">DAY LOG · ${STATE.hour}:00</span>
    <span class="chip">CAUGHT <b>${STATE.caught}</b></span>
    <span class="chip">DAY <b>${STATE.gold} GOLD</b></span>
    <span class="chip">PURSE <b>${STATE.purse} GOLD</b></span>${soundButton(STATE.sound)}</div>
  <div class="panel log-panel"><h1>THE DAY WAS WORTH <b>${dayWorth(STATE.log)} GOLD</b></h1>
    <svg class="log-scale" viewBox="0 0 900 120" style="width:100%;height:64px">
      <path d="M462 6 L640 6 M462 6 L462 40" stroke="#241436" stroke-width="5"/>
      <path d="M462 40 q-14 12 -4 22 q8 8 16 0" fill="none" stroke="#241436" stroke-width="5"/>
      <g transform="rotate(-14 380 66)">${fishSVG(last.fish, 380, 66, 1.35)}</g>
      <path d="M238 104 q16 -18 34 -6 M452 106 q18 -16 36 -4" stroke="#1d6f7a" stroke-width="6" fill="none" stroke-linecap="round"/>
      <rect x="633" y="58" width="14" height="48" rx="6" fill="#7a4a21" stroke="#241436" stroke-width="3"/>
      ${scaleDialSVG(last.kg)}
      <text x="706" y="42" font-size="30" font-weight="900" fill="#b9770e">+${last.gold} GOLD</text>
      ${goldCoinsSVG(STATE.gold)}<g transform="translate(-716 62)">${ledgerStampSVG(stampGrade(STATE.gold))}</g>
    </svg>
    <div class="rows">
      ${STATE.log.map((c) => `<div class="row"><span class="grow">${catchRow(c)}</span></div>`).join("")}
      <div class="row"><span class="grow">${sellValue(last).text}</span><span>or</span><span class="bad">${releaseValue(last).text}</span></div>
    </div>
    <div class="rows">
      <div class="row"><span class="grow">SHOP BAIT · ${baitLine(STATE.bait, target)} · eaten on cast</span><button class="btn mini" data-act="buy-bait">${STATE.bait && STATE.bait.kind === bait.kind ? "TIED ON" : `BUY ${bait.price}g`}</button></div>
      <div class="row"><svg viewBox="-4 -24 76 48" style="width:54px;height:30px">${rodIconSVG(0, 0)}</svg><span class="grow">SHOP GEAR · ${shelfLine(STATE.purse)} · sell bass, rod is yours</span><button class="btn mini" data-act="buy-rod">${STATE.rod ? "ROD OWNED" : "ROD 150g"}</button><button class="btn mini" data-act="buy-line">${STATE.line ? "LINE OWNED" : "LINE 90g"}</button></div>
    </div>
    <div class="depth-lines">${[STATE.msg, ...logDepthLines(STATE, plan)].filter(Boolean).map((l) => `<div class="dl">${l}</div>`).join("")}</div>
  </div>
  <div class="dockbar"><button class="btn" data-act="cover">CAST</button>
    <button class="btn alt" data-act="sell">SELL LAST</button>
    <button class="btn alt" data-act="release">RELEASE</button>
    <button class="btn alt" data-act="hold">HOLD SUNSET</button>
    <button class="btn alt" data-act="codex">CODEX</button>
    <span class="foot">${catalogueLine}</span></div>`;
}
