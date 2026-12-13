// SHADOWCAST selftest: depth systems compute, numbers stay synced.
// Run: node tests/shadowcast-selftest.mjs
import { STATE } from "../game/src/data/one-run-one-day-counted.js";
import { planCast } from "../game/src/cast/cast-plus-shadow-equals-tip.js";
import { mapDepthLines, logDepthLines, codexDepthLines, coverFeelLines }
  from "../game/src/systems/depth-you-can-count.js";
import { SPECIES } from "../game/src/data/seventy-two-species-four-forms-each.js";
import { LURES } from "../game/src/data/forty-eight-lures-cast-the-silhouette.js";
import { SPOTS } from "../game/src/data/twenty-four-spots-cut-the-shadow.js";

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
check("cover feel systems compute", coverFeelLines(STATE, plan).length === 22);
check("day gold synced", STATE.gold ===
  STATE.log.reduce((s, c) => s + c.gold, 0));
check("caught counted", STATE.caught === STATE.log.length);
check("no NaN in depth lines",
  [...mapDepthLines(STATE, plan), ...logDepthLines(STATE, plan),
   ...codexDepthLines(STATE, plan), ...coverFeelLines(STATE, plan)]
    .every((l) => !l.includes("NaN") && !l.includes("undefined")));
console.log(`SELFTEST ${pass}/${pass + fail}`);
process.exit(fail ? 1 : 0);
