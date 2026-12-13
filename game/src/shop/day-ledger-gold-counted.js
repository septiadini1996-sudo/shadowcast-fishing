// Day ledger: every catch counted, every gold piece summed in public.
// The log screen and the top strip read the same ledger, always.
import { dayWorth } from "../feel/catch-lands-with-weight.js";
export const ledger = (log) => ({
  caught: log.length, gold: dayWorth(log),
  heaviest: log.length ? [...log].sort((a, b) => b.kg - a.kg)[0] : null,
});
