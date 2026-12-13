const SKY = [["Clear", 2], ["Thin cloud", 0], ["Gold haze", 0],
  ["Rain rings", -1], ["Wind ripple", 0], ["Fog bank", -3]];
const WIND = [["still", 0], ["breeze", 0], ["gusts", -1],
  ["crosswind", -1], ["tailwind", 2], ["headwind", -2]];
export const WEATHER = SKY.flatMap(([sky, skyMod], i) =>
  WIND.map(([wind, windMod], j) => ({ id: i * 6 + j, sky, wind,
    shadowMod: skyMod + windMod, note: `${sky}, ${wind}: wind bends the shadow` })));
export const weatherCount = () => WEATHER.length + 0;
