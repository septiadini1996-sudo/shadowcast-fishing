const LONG = /Sturgeon|Pike|Gar|Smelt|Shiner|Drum|Sauger|Zander|Muskie|Pickerel/;
const FLAT = /Muskellunge|Quillback|Logperch|Darter|Sucker|Paddlefish|Buffalo/;
const TALL = /Bream|Carp|Roach|Rudd|Perch|Tench|Chub|Dace|Bleak|Shiner|Crappie|Sunfish|Pumpkinseed|Warmouth/;
function bodyPath(name) {
  if (/Eel/.test(name))
    return "M-104 10 Q-60-26-18 2 Q26 30 66 2 Q88-12 100-6 Q86 12 58 22 Q10 40-34 16 Q-76-6-104 10Z";
  if (FLAT.test(name)) return "M-96 0 Q-40-52 30-44 Q84-34 98 0 Q84 34 30 44 Q-40 52-96 0Z";
  if (LONG.test(name)) return "M-98 2 Q-52-26 22-22 Q76-18 106-2 Q76 14 20 20 Q-54 24-98 2Z";
  if (TALL.test(name)) return "M-66 0 Q-34-50 30-42 Q74-32 88 0 Q74 32 30 42 Q-34 50-66 0Z";
  return "M-74 0 Q-34-44 34-32 Q80-20 94 0 Q80 20 34 32 Q-34 44-74 0Z";
}
function tailPath(name) {
  if (/Eel/.test(name)) return "";
  if (FLAT.test(name)) return `<path class="thin" fill="rgba(0,0,0,.22)" d="M-92 0 L-122-8 L-118 10Z"/>`;
  if (/Sturgeon|Muskie/.test(name))
    return `<path class="ink" fill="rgba(0,0,0,.25)" d="M-94 0 L-126-42 L-112-2 L-104 30Z"/>`;
  return `<path class="ink" fill="rgba(0,0,0,.22)" d="M-68 0 L-106-36 L-97 0 L-106 36Z"/>`;
}
function markings(fish) {
  const n = fish.name;
  if (/Sturgeon/.test(n))
    return [0, 1, 2, 3, 4].map((i) =>
      `<path class="thin" fill="#a08a68" d="M${-58 + i * 26}-16 l11-9 l9 11 l-10 8Z"/>`).join("")
      + `<path d="M84 8 q16 8 26 4 M82 14 q14 12 24 12" stroke="#241436" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
  if (/Perch|Whitefish|Zander|Sauger/.test(n))
    return [-34, -8, 18].map((x) =>
      `<path d="M${x}-34 Q${x + 8} 0 ${x} 34" stroke="rgba(20,10,40,.4)" stroke-width="9" fill="none"/>`).join("");
  if (/Trout|Salmon|Grayling|Char/.test(n))
    return [[-30, -14], [2, -22], [30, -8], [-8, 8], [44, 10]].map(([x, y]) =>
      `<circle cx="${x}" cy="${y}" r="5" fill="rgba(20,10,40,.45)"/>`).join("");
  if (/Catfish|Carp|Barbel|Loach/.test(n))
    return `<path d="M76 6 q20 2 30-6 M74 14 q18 10 30 8" stroke="#241436" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
  if (/Bass/.test(n))
    return `<path d="M-60 2 Q10-6 70 0" stroke="rgba(20,10,40,.45)" stroke-width="8" fill="none"/>`;
  return `<circle cx="14" cy="-8" r="6" fill="rgba(255,255,255,.4)"/>
  <circle cx="-20" cy="9" r="5" fill="rgba(0,0,0,.16)"/>`;
}
export function fishSVG(fish, x = 0, y = 0, s = 1, flip = false) {
  const eyeX = FLAT.test(fish.name) ? 44 : LONG.test(fish.name) ? 72 : 60;
  const scales = [-52, -28, -4, 20].map((a) => `M${a}-16 q11 11 0 22 M${a + 12}-5 q11 11 0 22`).join(" ");
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
  ${tailPath(fish.name)}
  <path class="ink" fill="${fish.color}" d="${bodyPath(fish.name)}"/>
  <path fill="rgba(20,10,40,.22)" d="M-72-6 Q0-34 88-4 Q8-16-72-6Z"/>
  <path fill="rgba(255,255,255,.34)" d="M-70 6 Q0 40 88 2 Q30 20-70 6Z"/>
  <path d="${scales}" fill="none" stroke="rgba(20,10,40,.2)" stroke-width="3"/>
  <path class="thin" fill="rgba(0,0,0,.2)" d="M-8-34 Q12-56 34-32 Q12-24-8-34Z"/>
  <path d="M2-36 L8-50 M14-35 L22-48" stroke="rgba(20,10,40,.4)" stroke-width="3"/>
  <path class="thin" fill="rgba(0,0,0,.16)" d="M-2 18 Q16 38 34 20 Q14 12-2 18Z"/>
  ${markings(fish)}
  <path d="M${eyeX - 18}-24 Q${eyeX - 6} 0 ${eyeX - 18} 24" fill="none" stroke="#241436" stroke-width="4"/>
  <circle cx="${eyeX}" cy="-9" r="7.5" fill="#fff"/>
  <circle cx="${eyeX + 2}" cy="-9" r="3.8" fill="#241436"/>
  <circle cx="${eyeX + 3.5}" cy="-11" r="1.4" fill="#fff"/>
  <path d="M${eyeX + 14} 9 Q${eyeX + 24} 5 ${eyeX + 30} 0" fill="none" stroke="#241436" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}
export const fishNameplate = (fish) => `${fish.name.toUpperCase()} · ${fish.kg}kg`;
