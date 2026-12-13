// SHADOWCAST main: printed decisions are real.
import { coverScreen } from "./screens/cover-shadow-you-can-see.js";
import { mapScreen } from "./screens/map-three-spots-ahead.js";
import { logScreen } from "./screens/log-shop-day-worth.js";
import { codexScreen } from "./screens/codex-catalogue-you-can-see.js";
import { STATE, advanceWeather } from "./data/one-run-one-day-counted.js";
import { planCast, formFor } from "./cast/cast-plus-shadow-equals-tip.js";
import { landCatch, dayWorth } from "./feel/catch-lands-with-weight.js";
import { strikeWindowMs } from "./bite/strike-window-by-species.js";
import { LURES } from "./data/forty-eight-lures-cast-the-silhouette.js";
import { SPOTS } from "./data/twenty-four-spots-cut-the-shadow.js";
import { sellPrice } from "./shop/price-by-hour-demand.js";
import { releaseGift } from "./shop/release-buys-tomorrow.js";
import { sunsetPrice } from "./log/market-price-at-sunset.js";
import { baitForFish, baitLine } from "./shop/bait-for-this-fish.js";
import { playCue, setSound } from "./feel/sound-on-speaker-off-crossed.js";

const stage = document.getElementById("stage");
const screens = { cover: coverScreen, map: mapScreen, log: logScreen, codex: codexScreen };
let current = new URLSearchParams(location.search).get("shot") || "cover";
if (!screens[current]) current = "cover";
let biteAt = 0, biteTimer = null, ring2Heard = false;
const cue = (kind) => { if (STATE.sound) playCue(kind); };

function render() {
  stage.innerHTML = screens[current]();
  stage.querySelectorAll("[data-act]").forEach((b) =>
    b.addEventListener("click", () => act(b.dataset.act)));
}
function hourPasses() {
  STATE.hour = Math.min(18, STATE.hour + 1);
  STATE.seed += 1;
  advanceWeather();
}
function resolveCast(ok, why) {
  clearInterval(biteTimer); biteTimer = null;
  const plan = STATE.pending; STATE.pending = null; STATE.phase = "ready";
  STATE.bait = null; // the fish ate it, or the rings took it
  STATE.castsLeft = Math.max(0, STATE.castsLeft - 1);
  if (ok) {
    cue("catch");
    const form = formFor(plan, STATE.hour);
    const c = { ...landCatch(plan.fish, form), status: "creel" };
    STATE.log.push(c); STATE.caught += 1;
    STATE.gold = dayWorth(STATE.log);
    STATE.msg = `${c.fish.name.toUpperCase()} ${form.toUpperCase()} LANDS · ${c.kg}kg · +${c.gold} GOLD`;
    hourPasses(); current = "log";
  } else {
    cue("miss");
    STATE.msg = why + (STATE.castsLeft ? " Cast again." : " Day done.");
    hourPasses(); current = "cover";
  }
  render();
}
function startCast() {
  if (STATE.phase === "bite") {
    STATE.msg = "Line already out — read the rings, hook on ring 2.";
    render(); return;
  }
  if (STATE.hour >= 18) {
    STATE.msg = "Sunset — the shadow is gone, day done.";
    current = "log"; render(); return;
  }
  if (STATE.castsLeft <= 0) {
    STATE.msg = "No casts left — day done.";
    current = "log"; render(); return;
  }
  STATE.pending = planCast(STATE.lure, STATE.hour);
  STATE.phase = "bite"; biteAt = Date.now(); ring2Heard = false; cue("cast");
  const windowMs = strikeWindowMs(STATE.pending.fish, STATE.bait);
  STATE.msg = `RING 1 — ${baitLine(STATE.bait, STATE.pending.fish)} · hook inside ${windowMs}ms`;
  current = "cover"; render();
  biteTimer = setInterval(() => {
    const t = Date.now() - biteAt;
    if (t >= 700 && t < 700 + windowMs) {
      if (!ring2Heard) { ring2Heard = true; cue("ring"); }
      STATE.msg = `RING 2 STRIKE — HOOK NOW (${windowMs}ms window)`;
    }
    else if (t >= 700 + windowMs) {
      resolveCast(false, "Third ring — gone. Too late."); return;
    }
    if (current === "cover") render();
  }, 90);
}
function hook() {
  if (STATE.phase !== "bite") {
    STATE.msg = "Nothing on the line — cast first, then read ring 2.";
    render(); return;
  }
  const t = Date.now() - biteAt;
  const windowMs = strikeWindowMs(STATE.pending.fish, STATE.bait);
  if (t < 700) resolveCast(false, "Too early — that ring was only curiosity.");
  else if (t <= 700 + windowMs) { cue("hook"); resolveCast(true); }
  else resolveCast(false, "Third ring — gone. Too late.");
}
function swapLure() {
  if (STATE.hour >= 18) {
    STATE.msg = "Sunset — no light left to re-rig by.";
    current = "log"; render(); return;
  }
  const lure = LURES[(LURES.indexOf(STATE.lure) + 1) % LURES.length];
  const next = lure.kind;
  const cost = STATE.owned.includes(next) ? 0 : lure.price;
  if (STATE.purse < cost) {
    STATE.msg = `Need ${cost} gold for ${lure.name}; purse ${STATE.purse}.`;
  } else {
    STATE.purse -= cost; STATE.lure = lure;
    if (!STATE.owned.includes(next)) STATE.owned.push(next);
    STATE.msg = `Re-rigged ${lure.name}${cost ? ` for ${cost}g` : ""} — an hour gone.`;
    hourPasses();
  }
  current = "cover"; render();
}
function moveSpot(id) {
  if (STATE.hour >= 18) {
    STATE.msg = "Sunset — stay and sell the day.";
    current = "log"; render(); return;
  }
  const spot = SPOTS[id];
  if (!spot || spot.id === STATE.spot.id) return;
  STATE.spot = spot; hourPasses();
  const p = planCast(STATE.lure, STATE.hour);
  STATE.msg = `Walked to ${spot.name} — tip ${p.tip}m, ${p.fish.name} rises.`;
  current = "cover"; render();
}
function lastCatch() { return STATE.log[STATE.log.length - 1]; }
function sell() {
  const c = lastCatch();
  if (!c || c.status === "sold" || c.status === "released") {
    STATE.msg = "Nothing in the creel to sell."; render(); return;
  }
  const price = sellPrice(c.gold, STATE.hour);
  c.status = "sold"; STATE.purse += price; cue("coin");
  STATE.gold = dayWorth(STATE.log);
  STATE.msg = `Sold ${c.fish.name} for ${price} gold · purse ${STATE.purse}.`;
  render();
}
function release() {
  const c = lastCatch();
  if (!c || c.status === "sold" || c.status === "released") {
    STATE.msg = "Nothing in the creel to release."; render(); return;
  }
  const gift = releaseGift(c);
  c.status = "released"; STATE.tomorrowBonus += gift.shadowBonus;
  STATE.gold = dayWorth(STATE.log);
  STATE.msg = `Released ${c.fish.name} — it guides your shadow +${STATE.tomorrowBonus}m.`;
  render();
}
function hold() {
  const c = lastCatch();
  if (!c || c.status === "sold" || c.status === "released") {
    STATE.msg = "Nothing to hold for sunset."; render(); return;
  }
  const price = sunsetPrice(c.gold, STATE.hour).price;
  STATE.msg = `Held ${c.fish.name} to sunset: ${c.gold} → ${price} gold.`;
  c.gold = price; c.status = "held"; STATE.hour = 18; STATE.castsLeft = 0;
  STATE.gold = dayWorth(STATE.log); render();
}
function buy(kind) {
  const gear = kind === "rod"
    ? { price: 180, bonus: 6, owned: STATE.rod, name: "Sunset Spear Rod" }
    : { price: 90, bonus: 2, owned: STATE.line, name: "Glass Line" };
  if (gear.owned) STATE.msg = `${gear.name} already yours.`;
  else if (STATE.purse < gear.price)
    STATE.msg = `Need ${gear.price} gold for ${gear.name}; purse ${STATE.purse}.`;
  else {
    STATE.purse -= gear.price; STATE.gearCast += gear.bonus; cue("coin");
    if (kind === "rod") STATE.rod = true; else STATE.line = true;
    const p = planCast(STATE.lure, STATE.hour);
    STATE.msg = `Bought ${gear.name} — cast +${gear.bonus}m, tip now ${p.tip}m.`;
  }
  render();
}
function buyBait() {
  const fish = planCast(STATE.lure, STATE.hour).fish, bait = baitForFish(fish);
  if (STATE.bait && STATE.bait.kind === bait.kind)
    STATE.msg = `${bait.name} bait already tied for ${fish.name}.`;
  else if (STATE.purse < bait.price)
    STATE.msg = `Need ${bait.price}g for ${bait.name}; purse ${STATE.purse}.`;
  else { STATE.purse -= bait.price; STATE.bait = bait; cue("coin");
    STATE.msg = `${bait.name} bait for ${fish.name}: window +${bait.bonusMs}ms.`; }
  render();
}
function act(a) {
  if (a === "sound") { STATE.sound = setSound(!STATE.sound); render(); }
  else if (screens[a]) { cue("click"); current = a; render(); }
  else if (a === "cast") startCast();
  else if (a === "hook") hook();
  else if (a === "wait") {
    if (STATE.hour >= 18) STATE.msg = "Sunset — no light left to wait for.";
    else { cue("wait"); hourPasses(); STATE.msg = `Waited — ${STATE.hour}:00, ${STATE.weather.sky.toLowerCase()}, shadow ${planCast(STATE.lure, STATE.hour).shadow}m.`; }
    current = "cover"; render();
  }
  else if (a === "swap") { cue("swap"); swapLure(); }
  else if (a.startsWith("spot:")) { cue("click"); moveSpot(Number(a.slice(5))); }
  else if (a.startsWith("tab:")) { cue("click"); STATE.codexTab = a.slice(4); current = "codex"; render(); }
  else if (a === "sell") sell();
  else if (a === "release") release();
  else if (a === "hold") hold();
  else if (a === "buy-bait") buyBait();
  else if (a === "buy-rod") buy("rod");
  else if (a === "buy-line") buy("line");
}
addEventListener("keydown", (e) => {
  const k = e.key.toLowerCase();
  if (k === "c") act("cover"); else if (k === "m") act("map");
  else if (k === "l") act("log"); else if (k === "x") act("codex");
  else if (k === "w") act("wait"); else if (k === "s") act("sound");
  else if (k === " ") { e.preventDefault(); act("hook"); }
});
render();
if (new URLSearchParams(location.search).get("audit")) {
  import("./plan/banner-overflow-audit.js").then(({ auditOverflow }) => {
    document.title = "AUDIT:" + (auditOverflow(stage).join("|") || "CLEAN");
  });
}
