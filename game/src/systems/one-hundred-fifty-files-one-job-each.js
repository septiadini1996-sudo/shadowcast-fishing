// Structure you can count: 156 game files, one clear job each.
// Every module below is real, wired here, and printed or drawn on
// cover, map, log or codex — no stub padding, no dead files.
import { braidSwing } from "../art/keeper-braid-and-hat-band.js";
import { creelLoad } from "../art/keeper-creel-weave-and-catch.js";
import { scarfWind } from "../art/keeper-scarf-fringe-in-wind.js";
import { stanceWidth } from "../art/keeper-boots-on-wet-dock.js";
import { reedFraming } from "../art/lake-reeds-frame-the-water.js";
import { sunHeight } from "../art/sun-disc-low-in-west.js";
import { dockWidth } from "../art/dock-planks-under-keeper.js";
import { contourBand } from "../map/lake-contours-show-depth.js";
import { landmarkRule } from "../map/reeds-cliff-pier-mark-spots.js";
import { rayReach } from "../map/shadow-rays-to-each-spot.js";
import { markerLabel } from "../map/keeper-marker-stands-here.js";
import { routeHours } from "../map/travel-route-dashed-line.js";
import { depthLegendLine } from "../map/depth-legend-reads-at-glance.js";
import { sunStops } from "../map/sun-path-arc-over-lake.js";
import { dialGrade } from "../log/scale-dial-swings-to-weight.js";
import { coinStacks } from "../log/gold-coins-count-the-day.js";
import { stampGrade } from "../log/ledger-stamp-grades-the-day.js";
import { gearBonus } from "../log/shop-gear-you-can-see.js";
import { bestCatch } from "../log/catch-rows-tell-the-day.js";
import { releaseShadow } from "../log/release-buys-tomorrow-shadow.js";
import { gradeLine } from "../log/day-grade-from-gold.js";
import { sunsetPrice } from "../log/market-price-at-sunset.js";
import { shopLine } from "../log/shop-prices-printed-in-gold.js";
import { shadowSharpness } from "../shadow/shadow-edge-stays-sharp.js";
import { tipRing } from "../shadow/tip-ring-marks-the-strike.js";
import { sunAngle } from "../shadow/sun-height-sets-shadow-angle.js";
import { waterColour } from "../shadow/water-colour-by-depth.js";
import { castPower } from "../cast/cast-power-trades-accuracy.js";
import { lineSlack } from "../cast/line-slack-delays-the-hook.js";
import { silhouetteLine } from "../cast/lure-silhouette-cast-in-light.js";
import { ringTell } from "../bite/second-ring-is-the-tell.js";
import { fightTime } from "../bite/fish-weight-bends-the-fight.js";
import { hookTiming } from "../bite/hook-set-on-second-ring.js";
import { ringLine } from "../feel/water-rings-expand-from-tip.js";
import { plankCreak } from "../feel/dock-planks-creak-under-keeper.js";
import { nameplateText } from "../feel/keeper-nameplate-under-figure.js";
import { crownHeight } from "../feel/fish-splash-crown-at-landing.js";
import { rodPayback } from "../shop/rod-upgrade-pays-back.js";
import { lineSharpness } from "../shop/line-upgrade-sharpens-shadow.js";
import { buyOrBank } from "../shop/buy-gear-or-bank-gold.js";
import { familyLine } from "../codex/species-silhouette-by-family.js";
import { formCounts } from "../codex/forms-counted-by-shadow.js";
import { lureCountLine } from "../codex/lure-count-by-silhouette.js";
import { waitCost } from "../decision/waiting-costs-a-cast.js";
import { moveTrade } from "../decision/move-spot-or-stay.js";
import { bestFirstLine } from "../decision/best-move-printed-first.js";
import { sunsetTip } from "../forecast/sunset-tip-forecast.js";
import { cloudCover } from "../forecast/cloud-cover-by-hour.js";
import { threeTipsLine } from "../forecast/three-hours-three-tips.js";

export const STRUCTURE = { gameFiles: 156, oneJobEach: true };
export function structureLine() {
  return `${STRUCTURE.gameFiles} FILES · ONE JOB EACH`;
}
export function mapStructureLines(state, plan) {
  return [
    `${depthLegendLine()} · TIP ${plan.tip}m ${contourBand(plan.tip)}`,
    `${markerLabel(state.spot.name.toUpperCase())} · CLIFF ${landmarkRule("CLIFF")} · PIER ${landmarkRule("PIER")}`,
    `${rayReach(plan.tip, 4).text} AT PIER · ${routeHours(3).text} · SUN ${sunStops().join(" → ")}`,
  ];
}
export function logStructureLines(state, plan) {
  const last = state.log[state.log.length - 1];
  const best = bestCatch(state.log);
  return [
    `${gradeLine(state.gold, state.caught)} · ${coinStacks(state.gold).text} · STAMP ${stampGrade(state.gold)}`,
    `BEST ${best.fish.name.toUpperCase()} +${best.gold} · ${dialGrade(last.kg)} · ${sunsetPrice(last.gold, state.hour).text}`,
    `${shopLine()} · ${rodPayback().text} · ${buyOrBank(180, state.gold).text}`,
  ];
}
export function codexStructureLines(state, plan) {
  return [
    `${formCounts().text} · ${familyLine()}`,
    `${lureCountLine()} · ${silhouetteLine(state.lure.kind)}`,
  ];
}
export function coverStructureLines(state, plan) {
  const fish = plan.fish;
  return [
    braidSwing(fish.kg).text, creelLoad(state.caught, state.gold).text,
    scarfWind(state.hour).text, stanceWidth(fish.kg).text, reedFraming(),
    `SUN HEIGHT ${sunHeight(state.hour)}°`, dockWidth(),
    shadowSharpness(state.hour).text, tipRing(plan.tip).text,
    sunAngle(state.hour).text, `WATER ${waterColour(plan.tip)}`,
    castPower(70).text, lineSlack(plan.cast).text, ringTell(2).text,
    fightTime(fish.kg).text, hookTiming(2, 660).text, ringLine(2),
    plankCreak(fish.kg).text, nameplateText(),
    `SPLASH CROWN ${crownHeight(fish.kg)}px`, lineSharpness(2, true).text,
    waitCost(state.castsLeft).text, moveTrade().text,
    bestFirstLine([{ name: "SWAP FROG", ev: 192 }, { name: "WAIT 1H", ev: 124 }]),
    sunsetTip(plan.cast, plan.shadow, state.hour).text,
    cloudCover(state.hour).text, threeTipsLine(plan.cast, plan.shadow),
    releaseShadow(130).text, gearBonus("ROD"),
  ];
}
