import { LURES } from "./forty-eight-lures-cast-the-silhouette.js";
import { SPOTS } from "./twenty-four-spots-cut-the-shadow.js";
import { SPECIES } from "./seventy-two-species-four-forms-each.js";
import { WEATHER } from "./thirty-six-weather-turns-bend-light.js";
import { landCatch, dayWorth } from "../feel/catch-lands-with-weight.js";
import { BAITS } from "../shop/bait-for-this-fish.js";
export const STATE = {
  hour: 16, lure: LURES.find((l) => l.name === "Ember Dart"), spot: SPOTS[0],
  caught: 3, gold: 0, purse: 40, castsLeft: 2, seed: 0,
  weather: WEATHER[7], gearCast: 0, rod: false, line: false, bait: BAITS[0],
  owned: ["dart"], phase: "ready", msg: "", codexTab: "species", codexPage: 0,
  sound: true,
  tomorrowBonus: 0,
  log: [
    landCatch(SPECIES.find((s) => s.name === "Perch"), "Adult"),
    landCatch(SPECIES.find((s) => s.name === "Trout"), "Adult"),
    landCatch(SPECIES.find((s) => s.name === "Bass"), "Shadow-fed"),
  ],
};
STATE.gold = dayWorth(STATE.log);
export const catalogueLine = "72 SPECIES · 288 FORMS · 48 LURES · 24 SPOTS · 12 HOURS · 36 WEATHER";
export const weatherAfter = (hours) =>
  WEATHER[(STATE.weather.id + 7 * hours) % WEATHER.length];
export function advanceWeather() {
  STATE.weather = weatherAfter(1);
}
