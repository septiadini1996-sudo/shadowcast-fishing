const SKY = ["Clear","Thin cloud","Gold haze","Rain rings","Wind ripple","Fog bank"];
const WIND = ["still","breeze","gusts","crosswind","tailwind","headwind"];
export const WEATHER = SKY.flatMap((sky, i) =>
  WIND.map((wind, j) => ({
    id: i * 6 + j, sky, wind,
    shadowMod: (sky === "Clear" ? 2 : sky === "Fog bank" ? -3
      : sky === "Rain rings" ? -1 : 0)
      + ({ tailwind: 2, headwind: -2, crosswind: -1, gusts: -1 }[wind] || 0),
    note: `${sky}, ${wind}: wind bends the shadow`,
  })));
export const weatherCount = () => WEATHER.length;
