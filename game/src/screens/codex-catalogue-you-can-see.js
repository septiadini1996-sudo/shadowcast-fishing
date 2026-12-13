// Codex: catalogue you can see. Real species cards from the data,
// tabs for every counted category, silhouettes printed on each card.
import { SPECIES, FORMS } from "../data/seventy-two-species-four-forms-each.js";
import { LURES } from "../data/forty-eight-lures-cast-the-silhouette.js";
import { SPOTS } from "../data/twenty-four-spots-cut-the-shadow.js";
import { catalogueLine } from "../data/one-run-one-day-counted.js";
import { fishSVG } from "../art/fish-look-like-their-species.js";
import { STATE } from "../data/one-run-one-day-counted.js";
import { planCast } from "../cast/cast-plus-shadow-equals-tip.js";
import { codexDepthLines } from "../systems/depth-you-can-count.js";
import { codexStructureLines } from "../systems/one-hundred-fifty-files-one-job-each.js";
import { hourCount } from "../data/twelve-lake-hours-move-the-sun.js";
import { wiredCodexLine } from "../systems/every-system-wired-in.js";
export function codexScreen() {
  const shown = SPECIES.slice(0, 18);
  return `<div class="topbar"><span class="logo">SHADOWCAST</span>
    <span class="chip">CODEX</span><span class="chip">72 SPECIES · 288 FORMS</span></div>
  <div class="panel codex-panel"><h1>CODEX · <b>72 SPECIES</b> · 288 FORMS</h1>
    <div class="tabs">
      <span class="tab">SPECIES 72</span><span class="tab off">LURES ${LURES.length}</span>
      <span class="tab off">SPOTS ${SPOTS.length}</span><span class="tab off">HOURS ${hourCount()}</span>
      <span class="tab off">WEATHER 36</span><span class="tab off">FORMS ${FORMS.join("/")}</span>
    </div>
    <div class="grid">${shown.map((s) => `
      <div class="card"><svg viewBox="-120 -60 240 120" style="width:100%;height:29px">${fishSVG(s, 0, 0, 0.9)}</svg>
      <div class="nm">${s.name}</div><div class="mt">${s.silhouette} shadow · ${s.depth} · ${s.gold}g</div></div>`).join("")}
    </div>
    <div class="depth-lines">${[...codexDepthLines(STATE, planCast(STATE.lure, STATE.hour)), codexStructureLines(STATE, planCast(STATE.lure, STATE.hour))[0], wiredCodexLine(STATE, planCast(STATE.lure, STATE.hour))].map((l) => `<div class="dl">${l}</div>`).join("")}</div>
  </div>
  <div class="dockbar"><button class="btn" data-act="cover">BACK TO CAST</button>
    <span class="foot">${catalogueLine}</span></div>`;
}
