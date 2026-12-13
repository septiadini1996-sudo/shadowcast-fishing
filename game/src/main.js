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
import { newFight, reelOnce, easeLine, fightLine, junkCatch }
  from "./bite/stamina-by-rarity-reeling.js";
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
const say = (msg, screen) => { STATE.msg = msg; if (screen) current = screen; render(); };
function hourPasses() {
  STATE.hour = Math.min(18, STATE.hour + 1); STATE.seed += 1; advanceWeather();
}
function resolveCast(ok, why) {
  clearInterval(biteTimer); biteTimer = null;
  const plan = STATE.pending; STATE.pending = null; STATE.phase = "ready";
  STATE.bait = null; STATE.castsLeft = Math.max(0, STATE.castsLeft - 1);
  if (ok) {
    cue("catch");
    const form = formFor(plan, STATE.hour);
    const c = { ...landCatch(plan.fish, form), status: "creel" };
    STATE.log.push(c); STATE.caught += 1; STATE.gold = dayWorth(STATE.log);
    STATE.msg = `${c.fish.name.toUpperCase()} ${form.toUpperCase()} LANDS · ${c.kg}kg · +${c.gold} GOLD · ${fightTime(c.kg).text}`;
    hourPasses(); current = "log";
  } else {
    cue("miss"); const junk = junkCatch(STATE.seed + STATE.caught);
    STATE.msg = why + " " + junk.line + (STATE.castsLeft ? " Cast again." : " Day done.");
    hourPasses(); current = "cover";
  }
  render();
}
function startCast() {
  if (STATE.phase === "bite") return say("Line out — read the rings.");
  if (STATE.phase === "reel") return say("Fish on — reel it in first.");
  if (STATE.hour >= 18) return say("Sunset — shadow gone, day done.", "log");
  if (STATE.castsLeft <= 0) return say("No casts left — day done.", "log");
  STATE.pending = planCast(STATE.lure, STATE.hour);
  STATE.phase = "bite"; biteAt = Date.now(); ring2Heard = false; cue("cast");
  const fish = STATE.pending.fish, windowMs = strikeWindowMs(fish, STATE.bait);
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
    } else if (t >= strikeAt + windowMs) return resolveCast(false, goneLine(fish.name));
    if (current === "cover" && STATE.msg !== shown) { shown = STATE.msg; render(); }
  }, 90);
}
function reel() {
  const fish = STATE.pending.fish, out = reelOnce(STATE.fight, fish);
  cue(out === "landed" ? "catch" : "hook");
  if (out === "landed") { STATE.fight = null; resolveCast(true); }
  else if (out === "snapped") { STATE.fight = null;
    resolveCast(false, `TENSION 100% — line snapped, ${fish.name} gone.`); }
  else say(`HOOKED ${fish.name.toUpperCase()} · ${fightLine(STATE.fight, fish)}`
    + " · REEL, or WAIT to ease tension.");
}
function hook() {
  if (STATE.phase === "reel") return reel();
  if (STATE.phase !== "bite")
    return say(`Nothing on the line — cast first. ${mashPenalty}`);
  const fish = STATE.pending.fish, t = Date.now() - biteAt;
  const windowMs = strikeWindowMs(fish, STATE.bait);
  const strikeAt = fish.ring === 1 ? 250 : 700;
  const ringNow = t < strikeAt ? fish.ring - 1 : fish.ring;
  if (t < strikeAt) resolveCast(false, `Too early — that ring was only ${firstRing.meaning}.`);
  else if (shouldHook(ringNow, fish.ring) && t <= strikeAt + windowMs) {
    cue("hook"); clearInterval(biteTimer); biteTimer = null;
    const grade = reactionGrade(t - strikeAt);
    const timing = hookTiming(ringNow, windowMs, t - strikeAt, fish.ring);
    STATE.phase = "reel"; STATE.fight = newFight(fish);
    say(`${grade} · ${timing.text} · HOOKED ${fish.name.toUpperCase()} · `
      + `${fightLine(STATE.fight, fish)} · REEL, or WAIT to ease tension.`);
  } else resolveCast(false, `${thirdRing.tell} ${goneLine(fish.name)}`);
}
const sunset = (what) => STATE.hour >= 18
  ? (say(`Sunset — ${what}`, "log"), true) : false;
function swapLure() {
  if (!sunset("no light left to re-rig by.")) tieLure(bestSwap(STATE, STATE.hour).lure);
}
function tieLure(lure) {
  if (sunset("no light left to re-rig by.")) return;
  if (lure.id === STATE.lure.id) return say(`${lure.name} already tied on.`);
  const cost = STATE.owned.includes(lure.kind) ? 0 : lure.price;
  if (STATE.purse < cost) STATE.msg = `Need ${cost} gold for ${lure.name}; purse ${STATE.purse}.`;
  else {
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
  if (sunset("stay and sell the day.")) return;
  const spot = SPOTS[id];
  if (!spot || spot.id === STATE.spot.id) return;
  STATE.spot = spot; hourPasses();
  const p = planCast(STATE.lure, STATE.hour);
  say(`Walked to ${spot.name} — tip ${p.tip}m, ${p.fish.name} rises.`, "cover");
}
const lastCatch = () => STATE.log[STATE.log.length - 1];
const inCreel = (c) => c && (!c.status || c.status === "creel");
function creelOr(heldMsg, emptyMsg) {
  const c = lastCatch();
  if (inCreel(c)) return c;
  say(c && c.status === "held" ? heldMsg : emptyMsg); return null;
}
function sell() {
  const c = creelOr("Held to sunset — already priced, no second bonus.",
    "Nothing in the creel to sell.");
  if (!c) return;
  const price = sellPrice(c.gold, STATE.hour);
  c.status = "sold"; c.soldFor = price; STATE.purse += price; cue("coin");
  STATE.gold = dayWorth(STATE.log);
  say(`Sold ${c.fish.name} for ${price} gold · purse ${STATE.purse}.`);
}
function release() {
  const c = creelOr("Held to sunset — the deal is made, it stays.",
    "Nothing in the creel to release.");
  if (!c) return;
  c.status = "released"; STATE.tomorrowBonus += releaseGift(c).shadowBonus;
  STATE.gold = dayWorth(STATE.log);
  say(`Released ${c.fish.name} — it guides your shadow +${STATE.tomorrowBonus}m.`);
}
function hold() {
  const c = lastCatch();
  if (!inCreel(c)) return say("Nothing to hold for sunset.");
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
  const tradeIn = STATE.bait ? Math.floor(STATE.bait.price / 2) : 0;
  if (STATE.bait && STATE.bait.kind === bait.kind)
    STATE.msg = `${bait.name} bait already tied for ${fish.name}.`;
  else if (STATE.purse + tradeIn < bait.price)
    STATE.msg = `Need ${bait.price}g for ${bait.name}; purse ${STATE.purse}.`;
  else {
    STATE.purse += tradeIn - bait.price; STATE.bait = bait; cue("coin");
    STATE.msg = `${bait.name} bait for ${fish.name}: window +${bait.bonusMs}ms`
      + (tradeIn ? ` · old bait traded in +${tradeIn}g.` : ".");
  }
  render();
}
function act(a) {
  if (a === "sound") { STATE.sound = setSound(!STATE.sound); render(); }
  else if (screens[a]) { cue("click"); current = a; render(); }
  else if (a === "cast") startCast();
  else if (a === "hook") hook();
  else if (a === "wait") {
    if (STATE.phase === "reel") { easeLine(STATE.fight, STATE.pending.fish);
      return say(`Eased the line · ${fightLine(STATE.fight, STATE.pending.fish)}`); }
    if (STATE.hour >= 18) STATE.msg = "Sunset — no light to wait for.";
    else { cue("wait"); hourPasses();
      STATE.msg = `Waited — ${STATE.hour}:00, ${STATE.weather.sky.toLowerCase()}, shadow ${planCast(STATE.lure, STATE.hour).shadow}m.`; }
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
