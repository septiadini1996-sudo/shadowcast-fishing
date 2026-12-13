import { sunLabel, shadowStretch } from "../shadow/sun-angle-stretches-shadow.js";
import { tipLine } from "../shadow/tip-depth-decides-species.js";
import { silhouetteMatch } from "../shadow/silhouette-matches-hunger.js";
import { weatherTip } from "../shadow/cloud-dims-the-tip.js";
import { spotLightEffect } from "../shadow/spot-cuts-or-bends-light.js";
import { waitTrade, bestHourAhead } from "../shadow/waiting-trades-daylight.js";
import { castArc } from "../cast/cast-arc-lands-soft.js";
import { windDrift } from "../cast/wind-drifts-the-line.js";
import { RODS, rodLine } from "../cast/rod-reach-extends-cast.js";
import { retrieveForKind } from "../cast/retrieve-moves-the-shadow.js";
import { buoyancyLine } from "../cast/lure-sinks-shadow-shrinks.js";
import { castsLine, dayPressure } from "../cast/casts-left-counted.js";
import { ringWindow } from "../bite/ring-timing-window.js";
import { tellLine } from "../bite/species-tell-before-strike.js";
import { hookAngle, setChance } from "../bite/hook-angle-sets-the-fish.js";
import { tensionWindow } from "../bite/tension-window-holds.js";
import { rodBend } from "../feel/rod-bend-curve.js";
import { splashCrown } from "../feel/splash-crown-at-tip.js";
import { landingLine } from "../feel/scale-swings-gold-counted.js";
import { keeperPose } from "../feel/keeper-leans-into-cast.js";
import { branchingSpots, bestBranch } from "../map/three-spots-branching.js";
import { travelCost } from "../map/travel-costs-an-hour.js";
import { chartLine } from "../map/depth-chart-of-the-lake.js";
import { priceLine } from "../shop/price-by-hour-demand.js";
import { releaseGift } from "../shop/release-buys-tomorrow.js";
import { gradeLine } from "../log/day-grade-from-gold.js";
import { depthCounts, richestSpecies } from "../codex/species-by-depth-index.js";
import { formLine } from "../codex/forms-grow-by-shadow.js";
import { lureIndexLine } from "../codex/lure-silhouettes-index.js";
import { castNowOrWait } from "../plan/cast-now-or-wait.js";
import { riskLine } from "../plan/risk-line-printed.js";
import { forecastLine } from "../plan/forecast-chips-counted.js";
import { crossingLine, bandAt } from "../shadow/tip-crosses-depth-band.js";
import { strikeWindowMs } from "../bite/strike-window-by-species.js";
import { crowdLine } from "../shop/market-crowd-by-hour.js";
import { allowanceLine } from "../map/spot-shadow-allowance.js";
import { liftLine } from "../cast/lure-height-lifts-shadow.js";
import { leapLine } from "../feel/fish-turns-in-air.js";
import { fourMoves } from "../decision/four-moves-one-hour.js";
import { sunsetClock } from "../decision/sunset-deadline-counted.js";
import { holdTrade } from "../decision/sell-now-or-hold.js";
import { lureSwapLine } from "../decision/lure-swap-trades-tip.js";
import { riskLine as decisionRiskLine } from "../decision/risk-reward-printed.js";
import { lureCountLine } from "../codex/lure-count-by-silhouette.js";
import { familyLine } from "../codex/species-silhouette-by-family.js";
import { deepCount } from "../data/deep-species-hunt-the-long-shadow.js";
import { midCount } from "../data/mid-water-species-golden-hour.js";
import { shallowCount } from "../data/shallow-species-safe-at-noon.js";
import { depthPromise } from "../map/spot-depth-decides-species.js";
import { ledgerLine } from "../shop/day-ledger-gold-counted.js";
import { priceTableLine } from "../shop/shop-prices-by-hour.js";
import { sunsetForecastLine } from "../forecast/three-hour-shadow-forecast.js";
import { gearVerdict } from "../shop/buy-gear-or-bank-gold.js";
import { glassLineLine } from "../shop/line-upgrade-sharpens-shadow.js";
import { rodLine as shopRodLine } from "../shop/rod-upgrade-pays-back.js";
export function mapDepthLines(state, plan) {
  const branches = branchingSpots(state.spot.id, plan.tip);
  return [fourMoves(state).text,
    branches.map((b) => `${b.n} ${b.spot.name} TIP ${b.tip}m`).join(" · ")
      + ` · BEST ${bestBranch(state.spot.id, plan.tip).spot.name.toUpperCase()}`,
    `${sunsetClock(state.hour, state.castsLeft).text} · ${decisionRiskLine(plan.fish)}`];
}
export function logDepthLines(state, plan) {
  const last = state.log[state.log.length - 1];
  return [`${ledgerLine(state.log)} · ${gradeLine(state.gold, state.caught)}`,
    `${holdTrade(last, state.hour).text} · PRICES ${priceTableLine(last.gold)}`,
    `${shopRodLine(state.purse)} · ${glassLineLine()} · ${gearVerdict(150, state.purse).text}`];
}
export const codexDepthLines = (state, plan) => [
  `SHALLOW ${shallowCount()} · MID ${midCount()} · DEEP ${deepCount()} · FAMILIES ${familyLine()}`,
  `${lureCountLine()} · ${depthPromise("deep").count} DEEP SPOTS · TAP A LURE CARD TO TIE IT`];
export function coverFeelLines(state, plan) {
  const fish = plan.fish, last = state.log[state.log.length - 1], h = state.hour;
  return [tipLine(plan.tip), silhouetteMatch(fish, state.lure).text,
    weatherTip(plan.tip, h).sky.note, spotLightEffect(state.spot).note,
    castArc(state.lure.cast).text, windDrift(h).text,
    retrieveForKind(state.lure.kind).note, buoyancyLine(state.lure),
    hookAngle(plan.tip, state.lure.cast).text
      + ` · set ${setChance(plan.tip, state.lure.cast, true)}%`,
    tensionWindow(fish).text, rodBend(2.4).text, splashCrown(2.4).text,
    keeperPose("hook").text, riskLine(plan.tip, h).text,
    forecastLine(state.lure, h), `${sunLabel(h)} · stretch ×${shadowStretch(h)}`,
    tellLine(fish), rodLine(RODS[2]), dayPressure(state.castsLeft, h),
    `${bandAt(plan.tip).name} · ${crossingLine(state.lure, h)}`,
    liftLine(plan.shadow), leapLine(fish), travelCost(state.spot.id, 23).text,
    priceLine(fish.gold, h), `ring window ${ringWindow(fish)}ms`,
    `${landingLine(last)} · ${releaseGift(last).text}`,
    `${depthCounts().map((r) => r.text).join(" · ")} · ${richestSpecies("deep").name} · ${formLine(plan.tip, h)}`,
    `${lureSwapLine(h)} · strike ${strikeWindowMs(fish)}ms · ${sunsetForecastLine(state.lure, h)}`,
    `${plan.silhouette} · ${plan.edge.text} · ${plan.sun.text} · ${plan.ring.text}`,
    `WATER ${plan.colour} · ${plan.terrain.note} · POWER ${plan.power}% · ${plan.slack.text}`,
    `${waitTrade(h, state.castsLeft).text} · BEST ${bestHourAhead(h).hour}:00 · ${castsLine(state.castsLeft, h)}`,
    `${chartLine()} · ${lureIndexLine()}`,
    `${castNowOrWait(state.lure, h).text} · ${crowdLine(fish.gold, h)} · ${allowanceLine(state.spot)}`];
}
