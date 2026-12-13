// 12 lake hours: the sun walks the sky and the shadow stretches.
// Waiting is a move: every hour trades daylight for shadow length.
export const HOURS = [
  { h: 7, label: "07:00", shadow: 6, sun: "climbing" },
  { h: 8, label: "08:00", shadow: 5, sun: "morning" },
  { h: 9, label: "09:00", shadow: 3, sun: "high" },
  { h: 10, label: "10:00", shadow: 2, sun: "near noon" },
  { h: 11, label: "11:00", shadow: 1, sun: "noon glare" },
  { h: 12, label: "12:00", shadow: 1, sun: "noon glare" },
  { h: 13, label: "13:00", shadow: 2, sun: "afternoon" },
  { h: 14, label: "14:00", shadow: 4, sun: "leaning west" },
  { h: 15, label: "15:00", shadow: 7, sun: "golden starts" },
  { h: 16, label: "16:00", shadow: 11, sun: "golden hour" },
  { h: 17, label: "17:00", shadow: 17, sun: "last light" },
  { h: 18, label: "18:00", shadow: 24, sun: "sunset spear" },
];
export const hourCount = () => HOURS.length;
export const shadowAt = (h) => (HOURS.find((x) => x.h === h) || HOURS[9]).shadow;
export const sunLabelAt = (h) => (HOURS.find((x) => x.h === h) || HOURS[9]).sun;
export const nextHours = (h, n = 3) => HOURS.filter((x) => x.h >= h).slice(0, n);
