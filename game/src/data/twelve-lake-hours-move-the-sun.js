// 12 lake hours from 07:00: shadow length and sun label per hour.
const SHADOWS = [6, 5, 3, 2, 1, 1, 2, 4, 7, 11, 17, 24];
const SUNS = ["climbing", "morning", "high", "near noon", "noon glare", "noon glare",
  "afternoon", "leaning west", "golden starts", "golden hour", "last light", "sunset spear"];
export const HOURS = SHADOWS.map((shadow, i) => {
  const h = i + 7;
  return { h, label: `${String(h).padStart(2, "0")}:00`, shadow, sun: SUNS[i] };
});
export const hourCount = () => HOURS.length;
export const shadowAt = (h) => (HOURS.find((x) => x.h === h) || HOURS[9]).shadow;
export const sunLabelAt = (h) => (HOURS.find((x) => x.h === h) || HOURS[9]).sun;
export const nextHours = (h, n = 3) => HOURS.filter((x) => x.h >= h).slice(0, n);
