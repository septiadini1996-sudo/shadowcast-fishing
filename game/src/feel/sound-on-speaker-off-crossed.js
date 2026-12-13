// Sound you can see: speaker waves on, crossed speaker off.
let ctx = null, master = null, ambient = null;
function ensure() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0.5; master.connect(ctx.destination);
  }
  if (ctx.state === "suspended") ctx.resume();
}
function tone(from, to, dur, type = "sine", gain = 0.1, delay = 0) {
  const t = ctx.currentTime + delay, osc = ctx.createOscillator(), amp = ctx.createGain();
  osc.type = type; osc.frequency.setValueAtTime(from, t);
  osc.frequency.exponentialRampToValueAtTime(Math.max(30, to), t + dur);
  amp.gain.setValueAtTime(gain, t); amp.gain.exponentialRampToValueAtTime(0.001, t + dur);
  osc.connect(amp); amp.connect(master); osc.start(t); osc.stop(t + dur + 0.02);
}
function wash(dur, freq, gain) {
  const len = Math.floor(ctx.sampleRate * dur), buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource(); src.buffer = buf;
  const filter = ctx.createBiquadFilter(); filter.type = "lowpass";
  filter.frequency.setValueAtTime(freq, ctx.currentTime);
  filter.frequency.exponentialRampToValueAtTime(240, ctx.currentTime + dur);
  const amp = ctx.createGain(); amp.gain.value = gain;
  src.connect(filter); filter.connect(amp); amp.connect(master); src.start();
}
function startAmbient() {
  if (ambient) return;
  const len = ctx.sampleRate * 2, buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0); let last = 0;
  for (let i = 0; i < len; i++) { last = last * 0.96 + (Math.random() * 2 - 1) * 0.04; data[i] = last * 2.4; }
  ambient = ctx.createBufferSource(); ambient.buffer = buf; ambient.loop = true;
  const filter = ctx.createBiquadFilter(); filter.type = "lowpass"; filter.frequency.value = 420;
  const amp = ctx.createGain(); amp.gain.value = 0.035;
  const lfo = ctx.createOscillator(); lfo.frequency.value = 0.13;
  const lfoAmp = ctx.createGain(); lfoAmp.gain.value = 0.014;
  lfo.connect(lfoAmp); lfoAmp.connect(amp.gain);
  ambient.connect(filter); filter.connect(amp); amp.connect(master);
  ambient.start(); lfo.start(); ambient.lfo = lfo;
}
export function setSound(on) {
  if (!on) {
    if (ambient) { ambient.stop(); ambient.lfo.stop(); ambient = null; }
    if (ctx) ctx.suspend();
    return false;
  }
  ensure(); startAmbient(); tone(880, 1320, 0.12, "sine", 0.06);
  return true;
}
export function playCue(kind) {
  ensure(); startAmbient();
  if (kind === "cast") { wash(0.45, 1800, 0.12); tone(520, 180, 0.3, "triangle", 0.04, 0.05); }
  else if (kind === "ring") { tone(880, 1320, 0.12, "sine", 0.09); tone(1174, 1568, 0.14, "sine", 0.08, 0.14); }
  else if (kind === "hook") { tone(190, 72, 0.18, "triangle", 0.2); wash(0.28, 900, 0.14); }
  else if (kind === "catch") { wash(0.4, 1200, 0.12); [660, 880, 1320].forEach((f, i) => tone(f, f, 0.16, "sine", 0.09, i * 0.09)); }
  else if (kind === "miss") tone(240, 130, 0.28, "sine", 0.09);
  else if (kind === "coin") { tone(1568, 1568, 0.09, "square", 0.035); tone(2093, 2093, 0.14, "square", 0.035, 0.08); }
  else if (kind === "swap") [0, 0.07, 0.14].forEach((d) => tone(1250, 900, 0.04, "square", 0.025, d));
  else if (kind === "wait") { tone(2100, 2900, 0.12, "sine", 0.05); tone(2500, 1900, 0.1, "sine", 0.04, 0.16); }
  else tone(700, 700, 0.05, "triangle", 0.045);
}
export function soundButton(on) {
  const mark = on ? `<path class="wave" d="M15.5 9.2a4 4 0 0 1 0 5.6M18.2 6.8a7.4 7.4 0 0 1 0 10.4"/>`
    : `<path class="cross" d="M15.5 9.5 21 15M21 9.5 15.5 15"/>`;
  return `<button class="btn sound ${on ? "on" : "off"}" data-act="sound" aria-pressed="${on}" aria-label="Sound ${on ? "on" : "off"}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l6 5V4L8 9H4Z"/>${mark}</svg><span>SOUND ${on ? "ON" : "OFF"}</span></button>`;
}
export const soundLine = (on) => on ? "SOUND ON · water, birds, ring, hook and coin cues" : "SOUND OFF · speaker crossed, lake silent";
