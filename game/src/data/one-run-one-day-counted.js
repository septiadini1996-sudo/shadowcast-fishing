// One run, one day, counted: the same numbers on every frame.
// Hour 16:00, Ember Dart lure, Reed Fen, three fish already logged.
import { LURES } from "./forty-eight-lures-cast-the-silhouette.js";
import { SPOTS } from "./twenty-four-spots-cut-the-shadow.js";
import { SPECIES } from "./seventy-two-species-four-forms-each.js";
import { landCatch, dayWorth } from "../feel/catch-lands-with-weight.js";
export const STATE = {
  hour: 16, lure: LURES.find((l) => l.name === "Ember Dart"), spot: SPOTS[0],
  caught: 3, gold: 148, castsLeft: 2,
  log: [
    landCatch(SPECIES.find((s) => s.name === "Perch"), "Adult"),
    landCatch(SPECIES.find((s) => s.name === "Trout"), "Adult"),
    landCatch(SPECIES.find((s) => s.name === "Bass"), "Shadow-fed"),
  ],
};
STATE.gold = dayWorth(STATE.log);
export const catalogueLine = "72 SPECIES · 288 FORMS · 48 LURES · 24 SPOTS · 12 HOURS · 36 WEATHER";
