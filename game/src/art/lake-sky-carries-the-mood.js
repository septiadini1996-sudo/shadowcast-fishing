export function lakeSVG() {
  const cloud = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path fill="rgba(122,46,109,.55)" d="M-86 16 Q-70-16-30-12 Q-14-34 22-26 Q58-34 76-8 Q98 2 86 16 Q0 30-86 16Z"/>
    <path fill="rgba(255,158,110,.5)" d="M-86 16 Q0 30 86 16 Q60 30 0 30 Q-60 30-86 16Z"/></g>`;
  return `<g>
  <circle cx="168" cy="296" r="92" fill="rgba(255,209,102,.26)"/>
  <circle cx="168" cy="296" r="62" fill="#ffd166" stroke="#f7a54b" stroke-width="5"/>
  ${cloud(330, 206, 1)}${cloud(478, 238, .72)}${cloud(196, 168, .6)}
  <path fill="#3a2a5e" d="M0 374 Q190 332 380 362 Q580 330 780 360 Q930 338 1024 364 L1024 394 L0 394Z"/>
  ${[36, 118, 252, 404, 560, 724, 872, 968].map((x, i) => { const y = 356 - i % 3 * 7;
    return `<path fill="#241436" d="M${x} ${y} l13 30 h-26Z M${x} ${y - 14} l10 22 h-20Z"/>`; }).join("")}
  <path fill="#2b1d4e" d="M0 394 L1024 394 L1024 412 Q700 400 420 408 Q180 400 0 410Z"/>
  <path d="M120 430 q46-7 92 0 M96 466 q60-8 120 0 M140 504 q52-7 104 0 M138 448 h34 M176 448 h22 M126 486 h40 M184 486 h26 M150 526 h44"
    stroke="rgba(255,209,102,.55)" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M300 446 q70-9 140 0 M560 430 q80-9 160 0 M330 530 q90-10 180 0"
    stroke="rgba(223,246,255,.14)" stroke-width="6" fill="none" stroke-linecap="round"/>
  ${[52, 96, 946, 990].map((x, i) => `<g class="reed" style="animation-delay:${-i * .7}s" fill="none" stroke-linecap="round">
    <path d="M${x} 640 Q${x - 8} 520 ${x + 4} 450" stroke="#1d6f5a" stroke-width="9"/>
    <path d="M${x + 26} 640 Q${x + 34} 540 ${x + 20} 476" stroke="#2e9e7a" stroke-width="7"/>
    <ellipse cx="${x + 4}" cy="446" rx="7" ry="16" fill="#7a4a21" stroke="none"/></g>`).join("")}
  ${[0, 1, 2].map((i) => `<path class="sparkle" style="animation-delay:${-i * .6}s"
    d="M${380 + i * 230} ${452 + i * 42} q58-8 116 0" stroke="rgba(255,247,230,.4)" stroke-width="4" fill="none" stroke-linecap="round"/>`).join("")}
  ${[[356, 548], [452, 566], [642, 556]].map(([x, y], i) => `<g>
    <ellipse class="ripple" style="animation-delay:${-i}s" cx="${x}" cy="${y}" rx="34" ry="8" fill="none" stroke="rgba(223,246,255,.5)" stroke-width="3"/>
    <path d="M${x - 28} ${y} q28-16 56 0 q-28 12-56 0Z" fill="#2e9e7a" stroke="#241436" stroke-width="3"/>
    <circle cx="${x + 8}" cy="${y - 9}" r="7" fill="#ff8fab" stroke="#241436" stroke-width="3"/></g>`).join("")}
  ${[[392, 502], [618, 470], [706, 566]].map(([x, y], i) => `<g class="minnow" style="animation-delay:${-i * 1.3}s" opacity=".55">
    <path d="M${x} ${y} q22-12 44 0 q-22 10-44 0Z M${x} ${y} l-14-9 v18Z" fill="#a8e6d8"/></g>`).join("")}
  ${[[318, 330], [438, 292], [612, 318], [902, 286], [966, 356], [86, 402], [700, 392]].map(([x, y], i) =>
    `<circle class="firefly" style="animation-delay:${-i * .45}s" cx="${x}" cy="${y}" r="4" fill="#ffe66d"/>`).join("")}
  ${[[372, 302], [528, 332]].map(([x, y], i) => `<g transform="translate(${x} ${y})">
    <g class="dragonfly" style="animation-delay:${-i * 1.8}s" fill="rgba(223,246,255,.75)">
    <ellipse cx="-13" cy="-8" rx="17" ry="6" transform="rotate(-24)"/>
    <ellipse cx="13" cy="-8" rx="17" ry="6" transform="rotate(24)"/>
    <path d="M0-4 L0 30" stroke="#1d6f7a" stroke-width="6" stroke-linecap="round"/>
    <circle cx="0" cy="-7" r="6" fill="#241436"/></g></g>`).join("")}
  <g stroke="#241436" fill="none" stroke-linecap="round">
  <path class="bird" d="M548 168 q14-12 28 0 q14-12 28 0" stroke-width="4"/>
  <path class="bird" style="animation-delay:-2.4s" d="M612 142 q11-9 22 0 q11-9 22 0" stroke-width="3"/>
  <path class="bird" style="animation-delay:-4.1s" d="M462 196 q9-8 18 0 q9-8 18 0" stroke-width="3"/></g>
  </g>`;
}
export const dockSVG = () => `<g>
  <ellipse cx="160" cy="584" rx="180" ry="14" fill="rgba(20,10,40,.3)"/>
  <path class="ink" fill="#8a5a2b" d="M0 512 L306 512 L338 578 L0 578Z"/>
  <path fill="#a06a35" d="M0 512 L306 512 L316 534 L0 534Z"/>
  <path d="M0 514 L306 514" stroke="#ffd9a0" stroke-width="4"/>
  <path d="M24 512 L48 578 M116 512 L134 578 M208 512 L220 578" stroke="#6b421c" stroke-width="6"/>
  <path d="M8 546 q70-8 150-2 M170 552 q80-6 150 2 M20 566 q90-6 180 0"
    stroke="rgba(107,66,28,.55)" stroke-width="3" fill="none"/>
  <circle cx="86" cy="556" r="6" fill="none" stroke="#6b421c" stroke-width="3"/>
  <rect class="thin" x="38" y="562" width="22" height="54" fill="#6b421c"/>
  <rect class="thin" x="258" y="562" width="22" height="54" fill="#6b421c"/>
  <circle cx="286" cy="524" r="6" fill="#ffd166" stroke="#241436" stroke-width="3"/>
  </g>`;
