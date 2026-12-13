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
import { bestSwap } from "./decision/lure-swap-trades-tip.js";
import { firstRing } from "./bite/first-ring-is-curiosity.js";
import { thirdRing, goneLine } from "./bite/third-ring-is-gone.js";
import { ringTell, shouldHook } from "./bite/second-ring-is-the-tell.js";
import { hookTiming, reactionGrade } from "./bite/hook-set-on-second-ring.js";
import { hookWindow, mashPenalty } from "./bite/hook-window-not-mashing.js";
import { fightTime } from "./bite/fish-weight-bends-the-fight.js";
import { RODS, LINES, gearBonus } from "./cast/gear-changes-the-cast.js";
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
    STATE.msg = `${c.fish.name.toUpperCase()} ${form.toUpperCase()} LANDS · ${c.kg}kg · +${c.gold} GOLD · ${fightTime(c.kg).text}`;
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
    STATE.msg = "Line out — read the rings.";
    render(); return;
  }
  if (STATE.hour >= 18) {
    STATE.msg = "Sunset — shadow gone, day done.";
    current = "log"; render(); return;
  }
  if (STATE.castsLeft <= 0) {
    STATE.msg = "No casts left — day done.";
    current = "log"; render(); return;
  }
  STATE.pending = planCast(STATE.lure, STATE.hour);
  STATE.phase = "bite"; biteAt = Date.now(); ring2Heard = false; cue("cast");
  const fish = STATE.pending.fish;
  const windowMs = strikeWindowMs(fish, STATE.bait);
  const strikeAt = hookWindow(fish).open === 1 ? 250 : 700;
  STATE.msg = fish.ring === 1
    ? `RING 1 STRIKE — shallow fish commit fast · hook inside ${windowMs}ms`
    : `RING 1 ${firstRing.meaning.toUpperCase()} — ${baitLine(STATE.bait, fish)} · hook inside ${windowMs}ms`;
  current = "cover"; render();
  let shown = STATE.msg;
  biteTimer = setInterval(() => {
    const t = Date.now() - biteAt;
    if (t >= strikeAt && t < strikeAt + windowMs) {
      if (!ring2Heard) { ring2Heard = true; cue("ring"); }
      STATE.msg = `${ringTell(fish.ring).text} STRIKE — HOOK NOW (${windowMs}ms window)`;
    }
    else if (t >= strikeAt + windowMs) {
      resolveCast(false, goneLine(fish.name)); return;
    }
    if (current === "cover" && STATE.msg !== shown) {
      shown = STATE.msg; render();
    }
  }, 90);
}
function hook() {
  if (STATE.phase !== "bite") {
    STATE.msg = `Nothing on the line — cast first. ${mashPenalty}`;
    render(); return;
  }
  const fish = STATE.pending.fish;
  const t = Date.now() - biteAt;
  const windowMs = strikeWindowMs(fish, STATE.bait);
  const strikeAt = fish.ring === 1 ? 250 : 700;
  const ringNow = t < strikeAt ? fish.ring - 1 : fish.ring;
  if (t < strikeAt)
    resolveCast(false, `Too early — that ring was only ${firstRing.meaning}.`);
  else if (shouldHook(ringNow, fish.ring) && t <= strikeAt + windowMs) {
    cue("hook");
    const grade = reactionGrade(t - strikeAt);
    const timing = hookTiming(ringNow, windowMs, t - strikeAt, fish.ring);
    resolveCast(true);
    STATE.msg = `${grade} · ${timing.text} · ` + STATE.msg;
    render();
  }
  else resolveCast(false, `${thirdRing.tell} ${goneLine(fish.name)}`);
}
function swapLure() {
  if (STATE.hour >= 18) {
    STATE.msg = "Sunset — no light left to re-rig by.";
    current = "log"; render(); return;
  }
  tieLure(bestSwap(STATE, STATE.hour).lure);
}
function tieLure(lure) {
  if (STATE.hour >= 18) {
    STATE.msg = "Sunset — no light left to re-rig by.";
    current = "log"; render(); return;
  }
  if (lure.id === STATE.lure.id) {
    STATE.msg = `${lure.name} already tied on.`; render(); return;
  }
  const cost = STATE.owned.includes(lure.kind) ? 0 : lure.price;
  if (STATE.purse < cost) {
    STATE.msg = `Need ${cost} gold for ${lure.name}; purse ${STATE.purse}.`;
  } else {
    STATE.purse -= cost; STATE.lure = lure;
    if (!STATE.owned.includes(lure.kind)) STATE.owned.push(lure.kind);
    const baitNote = STATE.bait && STATE.bait.kind !== lure.kind
      ? " Bait mismatched — trade it in shop." : "";
    STATE.msg = `Re-rigged ${lure.name}${cost ? ` for ${cost}g` : ""} — an hour gone.${baitNote}`;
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
const inCreel = (c) => c && (!c.status || c.status === "creel");
function sell() {
  const c = lastCatch();
  if (!inCreel(c)) {
    STATE.msg = c && c.status === "held"
      ? "Held to sunset — already priced, no second bonus."
      : "Nothing in the creel to sell.";
    render(); return;
  }
  const price = sellPrice(c.gold, STATE.hour);
  c.status = "sold"; c.soldFor = price; STATE.purse += price; cue("coin");
  STATE.gold = dayWorth(STATE.log);
  STATE.msg = `Sold ${c.fish.name} for ${price} gold · purse ${STATE.purse}.`;
  render();
}
function release() {
  const c = lastCatch();
  if (!inCreel(c)) {
    STATE.msg = c && c.status === "held"
      ? "Held to sunset — the deal is made, it stays."
      : "Nothing in the creel to release.";
    render(); return;
  }
  const gift = releaseGift(c);
  c.status = "released"; STATE.tomorrowBonus += gift.shadowBonus;
  STATE.gold = dayWorth(STATE.log);
  STATE.msg = `Released ${c.fish.name} — it guides your shadow +${STATE.tomorrowBonus}m.`;
  render();
}
function hold() {
  const c = lastCatch();
  if (!inCreel(c)) {
    STATE.msg = "Nothing to hold for sunset."; render(); return;
  }
  const price = sunsetPrice(c.gold, STATE.hour).price;
  STATE.msg = `Held ${c.fish.name} to sunset: ${c.gold} → ${price} gold.`;
  c.gold = price; c.status = "held"; STATE.hour = 18; STATE.castsLeft = 0;
  STATE.gold = dayWorth(STATE.log); render();
}
function buy(kind) {
  const gear = kind === "rod"
    ? { price: 150, bonus: 6, owned: STATE.rod, name: "Sunset Spear Rod" }
    : { price: 90, bonus: 2, owned: STATE.line, name: "Glass Line" };
  if (gear.owned) STATE.msg = `${gear.name} already yours.`;
  else if (STATE.purse < gear.price)
    STATE.msg = `Need ${gear.price} gold for ${gear.name}; purse ${STATE.purse}.`;
  else {
    STATE.purse -= gear.price; cue("coin");
    if (kind === "rod") STATE.rod = true; else STATE.line = true;
    STATE.gearCast = gearBonus(STATE.rod ? RODS[3] : RODS[0],
      STATE.line ? LINES[2] : LINES[0]);
    const p = planCast(STATE.lure, STATE.hour);
    STATE.msg = `Bought ${gear.name} — cast +${gear.bonus}m, tip now ${p.tip}m.`;
  }
  render();
}
function buyBait() {
  const fish = planCast(STATE.lure, STATE.hour).fish, bait = baitForFish(fish);
  if (STATE.bait && STATE.bait.kind === bait.kind)
    STATE.msg = `${bait.name} bait already tied for ${fish.name}.`;
  else if (STATE.purse + (STATE.bait ? Math.floor(STATE.bait.price / 2) : 0)
      < bait.price)
    STATE.msg = `Need ${bait.price}g for ${bait.name}; purse ${STATE.purse}.`;
  else {
    const refund = STATE.bait ? Math.floor(STATE.bait.price / 2) : 0;
    STATE.purse += refund - bait.price; STATE.bait = bait; cue("coin");
    STATE.msg = `${bait.name} bait for ${fish.name}: window +${bait.bonusMs}ms`
      + (refund ? ` · old bait traded in +${refund}g.` : ".");
  }
  render();
}
function act(a) {
  if (a === "sound") { STATE.sound = setSound(!STATE.sound); render(); }
  else if (screens[a]) { cue("click"); current = a; render(); }
  else if (a === "cast") startCast();
  else if (a === "hook") hook();
  else if (a === "wait") {
    if (STATE.hour >= 18) STATE.msg = "Sunset — no light to wait for.";
    else { cue("wait"); hourPasses(); STATE.msg = `Waited — ${STATE.hour}:00, ${STATE.weather.sky.toLowerCase()}, shadow ${planCast(STATE.lure, STATE.hour).shadow}m.`; }
    current = "cover"; render();
  }
  else if (a === "swap") { cue("swap"); swapLure(); }
  else if (a.startsWith("spot:")) { cue("click"); moveSpot(Number(a.slice(5))); }
  else if (a.startsWith("lure:")) { cue("swap"); tieLure(LURES[Number(a.slice(5))]); }
  else if (a.startsWith("tab:")) { cue("click"); STATE.codexTab = a.slice(4); STATE.codexPage = 0; current = "codex"; render(); }
  else if (a === "page") { cue("click"); STATE.codexPage = ((STATE.codexPage || 0) + 1) % 4; current = "codex"; render(); }
  else if (a === "sell") sell();
  else if (a === "release") release();
  else if (a === "hold") hold();
  else if (a === "buy-bait") buyBait();
  else if (a === "buy-rod") buy("rod");
  else if (a === "buy-line") buy("line");
}
addEventListener("keydown", (e) => {
  const k = e.key.toLowerCase();
  const keys = { c: "cover", m: "map", l: "log", x: "codex", w: "wait", s: "sound" };
  if (k === " ") { e.preventDefault(); act("hook"); }
  else if (keys[k]) act(keys[k]);
});
render();
if (new URLSearchParams(location.search).get("audit")) {
  import("./plan/banner-overflow-audit.js").then(({ auditOverflow }) => {
    document.title = "AUDIT:" + (auditOverflow(stage).join("|") || "CLEAN");
  });
}
