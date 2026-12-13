// SHADOWCAST selftest: depth systems compute, numbers stay synced.
// Run: node tests/shadowcast-selftest.mjs
import { STATE } from "../game/src/data/one-run-one-day-counted.js";
import { planCast, formFor } from "../game/src/cast/cast-plus-shadow-equals-tip.js";
import { whoRises } from "../game/src/shadow/fish-strike-the-shadow.js";
import { codexScreen } from "../game/src/screens/codex-catalogue-you-can-see.js";
import { WEATHER } from "../game/src/data/thirty-six-weather-turns-bend-light.js";
import { mapDepthLines, logDepthLines, codexDepthLines, coverFeelLines }
  from "../game/src/systems/depth-you-can-count.js";
import { SPECIES } from "../game/src/data/seventy-two-species-four-forms-each.js";
import { LURES } from "../game/src/data/forty-eight-lures-cast-the-silhouette.js";
import { SPOTS } from "../game/src/data/twenty-four-spots-cut-the-shadow.js";
import { bandAt, crossingHour } from "../game/src/shadow/tip-crosses-depth-band.js";
import { strikeWindowMs } from "../game/src/bite/strike-window-by-species.js";
import { crowdPrice } from "../game/src/shop/market-crowd-by-hour.js";
import { spotAllowance } from "../game/src/map/spot-shadow-allowance.js";
import { liftedShadow } from "../game/src/cast/lure-height-lifts-shadow.js";
import { leapArc } from "../game/src/feel/fish-turns-in-air.js";
import { fourMoves } from "../game/src/decision/four-moves-one-hour.js";
import { expectedGold } from "../game/src/decision/expected-gold-not-hope.js";
import { hourTrade } from "../game/src/decision/hour-buys-a-species.js";
import { lureKindValues } from "../game/src/decision/lure-swap-trades-tip.js";
import { holdTrade } from "../game/src/decision/sell-now-or-hold.js";
import { sunsetClock } from "../game/src/decision/sunset-deadline-counted.js";
import { readdirSync } from "node:fs";
import { HOURS, hourCount } from "../game/src/data/twelve-lake-hours-move-the-sun.js";
import { releaseValue } from "../game/src/shop/sell-or-release-by-number.js";
import { releaseGift } from "../game/src/shop/release-buys-tomorrow.js";
import { sunsetPrice } from "../game/src/log/market-price-at-sunset.js";
import { priceAtHour } from "../game/src/shop/shop-prices-by-hour.js";
import { spotValue } from "../game/src/decision/spot-steals-shadow-price.js";
import { coverScreen } from "../game/src/screens/cover-shadow-you-can-see.js";
import { hookWindow } from "../game/src/bite/hook-window-not-mashing.js";
import { rarityStars, rarityBonusMult, rarityCounts, starLabel }
  from "../game/src/data/rare-fish-harder-bonus.js";
import { staminaOf, newFight, reelOnce, easeLine, junkCatch, tensionZone, tensionGauge }
  from "../game/src/bite/stamina-by-rarity-reeling.js";
import { BAITS, baitForFish, baitMatches }
  from "../game/src/shop/bait-for-this-fish.js";
import { logScreen } from "../game/src/screens/log-shop-day-worth.js";
import { soundButton, soundLine }
  from "../game/src/feel/sound-on-speaker-off-crossed.js";
import { mapScreen } from "../game/src/screens/map-three-spots-ahead.js";

let pass = 0, fail = 0;
const check = (name, ok) => { ok ? pass++ : fail++;
  console.log(`${ok ? "PASS" : "FAIL"} ${name}`); };
const plan = planCast(STATE.lure, STATE.hour);
check("catalogue 72 species", SPECIES.length === 72);
check("catalogue 48 lures", LURES.length === 48);
check("catalogue 24 spots", SPOTS.length === 24);
check("plan tip = cast + shadow", plan.tip === plan.cast + plan.shadow);
check("cover plan deep at 16:00", plan.tip >= 25);
check("map depth lines printed", mapDepthLines(STATE, plan).length === 3);
check("log depth lines printed", logDepthLines(STATE, plan).length === 3);
check("codex depth lines printed", codexDepthLines(STATE, plan).length === 2);
check("cover feel systems compute", coverFeelLines(STATE, plan).length === 33);
check("tip band legend deep", bandAt(plan.tip).name === "LEGEND DEEP");
check("deep crossing hour known", crossingHour(STATE.lure.cast, 25) === 15);
check("deep strike window faster", strikeWindowMs(plan.fish) < 1000);
check("sunset crowd pays more", crowdPrice(100, 18) > crowdPrice(100, 16));
check("pier lends shadow", spotAllowance(SPOTS[23]).delta > 0);
check("rod height lifts shadow", liftedShadow(plan.shadow) > plan.shadow);
check("heavy fish leaps lower", leapArc(11.7).height < leapArc(1).height);
check("day gold synced", STATE.gold ===
  STATE.log.reduce((s, c) => s + c.gold, 0));
check("caught counted", STATE.caught === STATE.log.length);
check("no NaN in depth lines",
  [...mapDepthLines(STATE, plan), ...logDepthLines(STATE, plan),
   ...codexDepthLines(STATE, plan), ...coverFeelLines(STATE, plan)]
    .every((l) => !l.includes("NaN") && !l.includes("undefined")));
check("four moves priced", fourMoves(STATE).moves.length === 4
  && fourMoves(STATE).moves.every((m) => m.ev > 0));
check("best move is max EV", fourMoves(STATE).best.ev ===
  Math.max(...fourMoves(STATE).moves.map((m) => m.ev)));
check("waiting raises EV at 16:00", hourTrade(STATE.lure, STATE.hour).delta > 0);
check("lure swap kinds priced", lureKindValues(STATE.hour).length === 4);
check("hold to sunset pays", holdTrade(STATE.log[2], STATE.hour).delta > 0);
check("sunset clock counted", sunsetClock(STATE.hour, STATE.castsLeft).lightLeft === 2);
check("EV below sticker gold", expectedGold(plan.fish, STATE.lure, STATE.hour) < plan.fish.gold);
check("structure 150 plus files on disk",
  readdirSync(new URL("../game", import.meta.url),
    { recursive: true }).filter((p) => String(p).includes(".")).length >= 150);
check("lake hours counted honestly", HOURS.length === 12 && hourCount() === 12);
check("release bonus one source", releaseValue(STATE.log[2]).shadowBonus ===
  releaseGift(STATE.log[2]).shadowBonus);
check("sunset price one clock", sunsetPrice(STATE.log[2].gold, STATE.hour).price ===
  holdTrade(STATE.log[2], STATE.hour).sunset &&
  priceAtHour(STATE.log[2].gold, 18) === sunsetPrice(STATE.log[2].gold, STATE.hour).price);
check("cliff and steps differ", spotValue(SPOTS[1], plan.tip, STATE.lure, STATE.hour).tip !==
  spotValue(SPOTS[5], plan.tip, STATE.lure, STATE.hour).tip);
check("hook window matches cover", hookWindow(plan.fish).widthMs ===
  strikeWindowMs(plan.fish));
const cover = coverScreen();
check("cover ring2 strike, no rival best move",
  cover.includes("RING 2 STRIKE") && !cover.includes("BEST MOVE"));
check("mythic six stars harder, bonus pays",
  rarityStars(plan.fish) === 6 && starLabel(plan.fish) === "★★★★★★"
  && strikeWindowMs(plan.fish) === 340
  && rarityBonusMult(plan.fish) === 1.75
  && rarityCounts(SPECIES).reduce((a, b) => a + b, 0) === 72
  && rarityCounts(SPECIES)[5] === 1);
check("filled and empty stars read at a glance",
  starLabel({ gold: 40 }) === "★★☆☆☆"
  && starLabel({ gold: 8 }) === "★☆☆☆☆"
  && starLabel({ gold: 180 }) === "★★★★★");
check("stamina grows with rarity, reel vs tension",
  staminaOf({ gold: 8 }) < staminaOf({ gold: 90 })
  && staminaOf(plan.fish) === 111
  && cover.includes("REELING") && cover.includes("TENSION")
  && cover.includes("STAMINA 111/111"));
check("tension gauge above fisher, safe center caution danger sides",
  tensionZone(5) === "DANGER" && tensionZone(20) === "CAUTION"
  && tensionZone(50) === "SAFE" && tensionZone(80) === "CAUTION"
  && tensionZone(95) === "DANGER"
  && cover.includes('class="tension-gauge"')
  && cover.includes("TENSION 30%")
  && cover.includes("DANGER · CAUTION · SAFE · CAUTION · DANGER")
  && tensionGauge({ tension: 95 }).includes("DANGER"));
check("mythic fight lands with easing, snaps without",
  (() => { const f = newFight(plan.fish);
    reelOnce(f, plan.fish); reelOnce(f, plan.fish);
    easeLine(f, plan.fish); reelOnce(f, plan.fish);
    return reelOnce(f, plan.fish) === "landed"; })()
  && (() => { const f = newFight(plan.fish);
    reelOnce(f, plan.fish); reelOnce(f, plan.fish);
    return reelOnce(f, plan.fish) === "snapped"; })());
check("bad cast hooks sandal or weed",
  junkCatch(1).name === "OLD SANDAL" && junkCatch(2).name === "LAKE WEED"
  && junkCatch(1).line.includes("+0 GOLD"));
check("no zone words in the water", !cover.split("</svg>")[0].includes("SAFE 0")
  && cover.includes("STAMINA 111/111"));
check("best move aligns with cover", fourMoves(STATE).best.name === "CAST NOW"
  && fourMoves(STATE).best.fish.name === plan.fish.name);
check("swap EV net of lure price", fourMoves(STATE).moves[3].cost.includes("-40g"));
check("seed rotates the pool", new Set([0, 1, 2, 3, 4, 5, 6]
  .map((s) => whoRises(29, "dart", s).name)).size === 7);
check("all forms reachable", formFor({ tip: 10 }, 12) === "Fry"
  && formFor({ tip: 20 }, 16) === "Adult"
  && formFor({ tip: 30 }, 17) === "Shadow-fed"
  && formFor({ tip: 40 }, 18) === "Legend");
check("weather gear spot move the tip",
  planCast(STATE.lure, 16, { weather: WEATHER[35] }).tip !== plan.tip
  && planCast(STATE.lure, 16, { gear: 6 }).tip === plan.tip + 6
  && planCast(STATE.lure, 16, { spot: SPOTS[23] }).tip > plan.tip);
STATE.codexTab = "lures";
check("codex tabs open catalogues", codexScreen().includes("Ember Dart"));
STATE.codexTab = "species";
check("bait for this fish widens the hook window",
  BAITS.length === 4 && baitMatches(STATE.bait, plan.fish)
  && baitForFish(plan.fish).name === "Silver Shad"
  && strikeWindowMs(plan.fish, STATE.bait) === strikeWindowMs(plan.fish) + 120
  && cover.includes("Silver Shad bait for Sturgeon")
  && logScreen().includes("SHOP BAIT") && logScreen().includes("SHOP GEAR"));
check("sound button speaker on, crossed off, every frame",
  soundButton(true).includes("SOUND ON") && soundButton(true).includes('class="wave"')
  && soundButton(false).includes("SOUND OFF")
  && soundButton(false).includes('class="cross"')
  && cover.includes("SOUND ON") && mapScreen().includes("SOUND ON")
  && logScreen().includes("SOUND ON") && codexScreen().includes("SOUND ON")
  && soundLine(true).includes("water, birds, ring, hook"));
check("living lake in the cover frame",
  cover.includes('class="firefly"') && cover.includes('class="dragonfly"')
  && cover.includes('class="minnow"') && cover.includes('class="splash-live"'));
import { bestSwap } from "../game/src/decision/lure-swap-trades-tip.js";
import { offeredSpots } from "../game/src/map/three-spots-branching.js";
import { forecast } from "../game/src/forecast/three-hour-shadow-forecast.js";
import { dayWorth } from "../game/src/feel/catch-lands-with-weight.js";
check("swap EV is the button action",
  fourMoves(STATE).moves[3].lure.id === bestSwap(STATE, STATE.hour).lure.id
  && cover.includes("SWAP FROG"));
check("move EV is an offered spot",
  offeredSpots(STATE).some((s) => s.id === fourMoves(STATE).moves[2].spot.id)
  && offeredSpots(STATE).length === 3
  && mapScreen().includes(offeredSpots(STATE)[0].name.split(" ")[0].toUpperCase()));
check("forecast stops at sunset, future weather",
  forecast(STATE.lure, 17).length === 2 && forecast(STATE.lure, 18).length === 1
  && forecast(STATE.lure, 16)[2].shadow === 22);
check("wind bends the shadow",
  planCast(STATE.lure, 16, { weather: WEATHER[4] }).shadow
    > planCast(STATE.lure, 16, { weather: WEATHER[5] }).shadow);
check("legend reachable from 17:00", formFor({ tip: 40 }, 17) === "Legend");
check("sold fish keeps day worth, held locks",
  dayWorth([{ gold: 130, status: "sold", soldFor: 130 }]) === 130
  && dayWorth([{ gold: 163, status: "held" }]) === 163);
console.log(`SELFTEST ${pass}/${pass + fail}`);
process.exit(fail ? 1 : 0);
