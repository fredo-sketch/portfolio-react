let ctx;
let muted = false;
let lastHit = 0;
let output;

export const setMuted = (value) => { muted = value; };

// Panggil dari klik/sentuhan, karena browser memblokir suara sebelum ada interaksi
export function unlock() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!ctx) {
    ctx = new Ctx();
    output = ctx.createDynamicsCompressor(); // biar suara numpuk nggak pecah
    output.connect(ctx.destination);
  }
  ctx.resume();
  return ctx;
}

function tone(type, from, to, volume, length) {
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, now);
  osc.frequency.exponentialRampToValueAtTime(to, now + length);
  gain.gain.setValueAtTime(volume, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + length);
  osc.connect(gain).connect(output);
  osc.start(now);
  osc.stop(now + length);
}

// Tombol: "tik"
export function playClick() {
  if (!muted && unlock()) tone('triangle', 660, 330, 0.5, 0.08);
}

// Bola diambil: "pop" naik
export function playPop() {
  if (!muted && unlock()) tone('sine', 300, 700, 0.3, 0.1);
}

// Bola mantul: "duk" empuk seperti bola karet
const BOUNCE_SOUND = {
  floor: 0.8, // volume maksimal kena lantai
  other: 0.3, // volume maksimal kena bola/dinding
  minSpeed: 3, // benturan lebih pelan dari ini diam
  gap: 90, // jeda minimal antar bunyi (ms)
};

export function playBounce(speed, floor = false) {
  if (muted || !ctx || speed < BOUNCE_SOUND.minSpeed) return;
  if (performance.now() - lastHit < BOUNCE_SOUND.gap) return;
  lastHit = performance.now();

  const max = floor ? BOUNCE_SOUND.floor : BOUNCE_SOUND.other;
  const volume = max * Math.min(speed / 14, 1);
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(floor ? 420 : 520, now);
  osc.frequency.exponentialRampToValueAtTime(floor ? 180 : 280, now + 0.12);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.008); // awalan halus, tanpa "cetek"
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
  osc.connect(gain).connect(output);
  osc.start(now);
  osc.stop(now + 0.16);
}
