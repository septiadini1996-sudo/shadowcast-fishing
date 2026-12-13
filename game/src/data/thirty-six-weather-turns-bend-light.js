// 36 weather turns: wind, cloud and rain bend or break the shadow.
const SKY = ["Clear","Thin cloud","Gold haze","Rain rings","Wind ripple","Fog bank"];
const WIND = ["still","breeze","gusts","crosswind","tailwind","headwind"];
export const WEATHER = SKY.flatMap((sky, i) =>
  WIND.map((wind, j) => ({
    id: i * 6 + j, sky, wind,
    shadowMod: sky === "Clear" ? 2 : sky === "Fog bank" ? -3 : sky === "Rain rings" ? -1 : 0,
    note: `${sky}, ${wind}: shadow ${sky === "Clear" ? "sharp" : "soft"}`,
  })));
export const weatherCount = () => WEATHER.length;
