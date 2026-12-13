import { firstRing, curiosityLine } from "../bite/first-ring-is-curiosity.js";
import { thirdRing, goneLine } from "../bite/third-ring-is-gone.js";
import { hookWindow, pressVerdict } from "../bite/hook-window-not-mashing.js";
import { dartCount, dartWindow } from "../cast/dart-lure-long-thin-shadow.js";
import { frogCount, frogKick } from "../cast/frog-lure-broad-kicking-shadow.js";
import { mothCount, mothHour } from "../cast/moth-lure-fluttering-shadow.js";
import { wormCount, wormCurl } from "../cast/worm-lure-curling-shadow.js";
import { RODS, LINES, effectiveCast } from "../cast/gear-changes-the-cast.js";
import { lureShelf, cheapestLine } from "../codex/lures-you-can-tie.js";
import { pageLine, codexComplete } from "../codex/species-you-can-see.js";
import { deepMenu } from "../data/deep-species-hunt-the-long-shadow.js";
import { midMenu } from "../data/mid-water-species-golden-hour.js";
import { shallowMenu } from "../data/shallow-species-safe-at-noon.js";
import { WEATHER, weatherCount } from "../data/thirty-six-weather-turns-bend-light.js";
import { biteFrame, ringPixels } from "../feel/bite-reads-in-the-frame.js";
import { popLine } from "../feel/damage-pop-gold-counted.js";
import { splashTipLine } from "../feel/splash-at-the-shadow-tip.js";
import { waitPrice } from "../forecast/waiting-is-a-move.js";
import { pricedCard, bestSpotCard } from "../map/spot-cards-price-the-move.js";
import { depthPromise, everyDepthHasSpots } from "../map/spot-depth-decides-species.js";
import { shadowBudget, bestHourLine } from "../map/sun-path-over-the-lake.js";
import { preview, previewText } from "../plan/turn-plan-preview.js";
import { terrainEdit } from "../shadow/cliffs-cut-reeds-bend.js";
import { ledgerLine, ledgerBalances } from "../shop/day-ledger-gold-counted.js";
import { priceTableLine } from "../shop/shop-prices-by-hour.js";
import { plateLine } from "../art/nameplate-under-the-figure.js";
import { SPOTS } from "../data/twenty-four-spots-cut-the-shadow.js";

export function wiredLines(state, plan) {
  const cards = [pricedCard("CLIFF POOL", 31, 175), pricedCard("LAST LIGHT PIER", 41, 117)];
  return [
    `${firstRing.meaning.toUpperCase()} → STRIKE → ${thirdRing.meaning.toUpperCase()} · ${curiosityLine(2)}`,
    `${goneLine(plan.fish.name)} — ${pressVerdict(1, hookWindow(plan.fish).widthMs).text}`,
    `LURES BY SHADOW · DART ${dartCount()} · FROG ${frogCount()} · WORM ${wormCount()} · MOTH ${mothCount()}`,
    `${dartWindow(plan.tip).text} · ${frogKick(state.hour).text}`,
    `${mothHour(12).text} · ${wormCurl(6).text}`,
    `GEAR ${RODS.at(-1).name} + ${LINES.at(-1).name} · EFFECTIVE CAST ${effectiveCast(state.lure, RODS.at(-1), LINES.at(-1))}m`,
    `${lureShelf("dart").text} · ${cheapestLine()}`,
    `${pageLine(1)} · CODEX COMPLETE ${codexComplete() ? "YES" : "NO"}`,
    `${shallowMenu().text} · ${midMenu().text}`,
    `${deepMenu().text} · WEATHER ${weatherCount()} TURNS · ${WEATHER[0].name ?? "CLEAR"}`,
    `${ringPixels(plan.tip).text} · ${biteFrame ? "BITE IN FRAME" : "BITE"}`,
    `${popLine(plan.fish.gold, state.gold)} · ${splashTipLine(plan.fish.kg)}`,
    `${waitPrice(state.hour).text} · BEST CARD ${bestSpotCard(cards).name} EV ${bestSpotCard(cards).ev}`,
    `${depthPromise("deep").text} · EVERY DEPTH ${everyDepthHasSpots() ? "STOCKED" : "THIN"}`,
    `${shadowBudget(plan.cast).text} · ${bestHourLine(plan.depth)} · LONGEST TIP ${shadowBudget(plan.cast).longest}m`,
    previewText(preview(state.lure, state.hour)),
    `TERRAIN · REED FEN ${terrainEdit(SPOTS[0], plan.shadow).note.toUpperCase()} · CLIFF ${terrainEdit(SPOTS[1], plan.shadow).shadow}m LEFT`,
    `${ledgerLine(state.log)} · BALANCES ${ledgerBalances(state.log, state.gold) ? "YES" : "NO"}`,
    `PRICES BY HOUR · ${priceTableLine(130)}`,
    plateLine(),
  ];
}
export const wiredCodexLine = (state, plan) => wiredLines(state, plan)[7];
export const wiredLogLine = (state, plan) => wiredLines(state, plan)[17];
export const wiredCount = (state, plan) => wiredLines(state, plan).length;
