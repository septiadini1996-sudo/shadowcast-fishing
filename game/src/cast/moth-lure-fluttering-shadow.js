// Moth shadow flutters wide for surface feeders.
import { lureByKind } from "../data/forty-eight-lures-cast-the-silhouette.js";
export const mothLures = () => lureByKind("moth");
export const mothNote = "Wide fluttering shadow for surface species.";

export function mothHour(hour = 12) {
  const good = hour >= 10 && hour <= 14;
  return { hour, good, text: good ? "MOTH SHADOW FLUTTERS · SHALLOW FISH SIP"
    : "MOTH SHADOW LOST IN LONG LIGHT" };
}
export const mothCount = () => mothLures().length;
