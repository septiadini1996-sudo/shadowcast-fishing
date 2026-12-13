// SHADOWCAST selftest: depth systems compute, numbers stay synced.
// Run: node tests/shadowcast-selftest.mjs
import { STATE } from "../game/src/data/one-run-one-day-counted.js";
import { planCast } from "../game/src/cast/cast-plus-shadow-equals-tip.js";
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
import { STRUCTURE, mapStructureLines, logStructureLines,
  codexStructureLines, coverStructureLines }
  from "../game/src/systems/one-hundred-fifty-files-one-job-each.js";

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
check("log depth lines printed", logDepthLines(STATE, plan).length === 2);
check("codex depth lines printed", codexDepthLines(STATE, plan).length === 2);
check("cover feel systems compute", coverFeelLines(STATE, plan).length === 28);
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
check("structure 150 plus files", STRUCTURE.gameFiles >= 150);
check("map structure lines printed", mapStructureLines(STATE, plan).length === 3);
check("log structure lines printed", logStructureLines(STATE, plan).length === 3);
check("codex structure lines printed", codexStructureLines(STATE, plan).length === 2);
check("cover structure systems compute", coverStructureLines(STATE, plan).length === 29);
check("no NaN in structure lines",
  [...mapStructureLines(STATE, plan), ...logStructureLines(STATE, plan),
   ...codexStructureLines(STATE, plan), ...coverStructureLines(STATE, plan)]
    .every((l) => !l.includes("NaN") && !l.includes("undefined")));
console.log(`SELFTEST ${pass}/${pass + fail}`);
process.exit(fail ? 1 : 0);
