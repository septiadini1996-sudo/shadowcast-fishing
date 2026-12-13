// SHADOWCAST main: four screens, one day, playable in the browser.
// Cast now, wait an hour, or hook on the ring — every button is real.
// Keys: C cover, M map, L log, X codex, W wait, Space hook.
import { coverScreen } from "./screens/cover-shadow-you-can-see.js";
import { mapScreen } from "./screens/map-three-spots-ahead.js";
import { logScreen } from "./screens/log-shop-day-worth.js";
import { codexScreen } from "./screens/codex-catalogue-you-can-see.js";
import { STATE } from "./data/one-run-one-day-counted.js";
import { planCast } from "./cast/cast-plus-shadow-equals-tip.js";
import { landCatch } from "./feel/catch-lands-with-weight.js";

const stage = document.getElementById("stage");
const screens = { cover: coverScreen, map: mapScreen, log: logScreen, codex: codexScreen };
let current = new URLSearchParams(location.search).get("shot") || "cover";
if (!screens[current]) current = "cover";

function render() {
  stage.innerHTML = screens[current]();
  stage.querySelectorAll("[data-act]").forEach((b) =>
    b.addEventListener("click", () => act(b.dataset.act)));
}
function act(a) {
  if (screens[a]) current = a;
  else if (a === "wait") { STATE.hour = Math.min(18, STATE.hour + 1); current = "cover"; }
  else if (a === "cast" || a === "hook") {
    const p = planCast(STATE.lure, STATE.hour);
    const c = landCatch(p.fish, STATE.hour >= 17 ? "Shadow-fed" : "Adult");
    STATE.log.push(c); STATE.caught += 1; STATE.gold += c.gold;
    STATE.hour = Math.min(18, STATE.hour + 1); current = "log";
  }
  render();
}
addEventListener("keydown", (e) => {
  const k = e.key.toLowerCase();
  if (k === "c") act("cover"); else if (k === "m") act("map");
  else if (k === "l") act("log"); else if (k === "x") act("codex");
  else if (k === "w") act("wait"); else if (k === " ") { e.preventDefault(); act("hook"); }
});
render();
if (new URLSearchParams(location.search).get("audit")) {
  import("./plan/banner-overflow-audit.js").then(({ auditOverflow }) => {
    document.title = "AUDIT:" + (auditOverflow(stage).join("|") || "CLEAN");
  });
}
