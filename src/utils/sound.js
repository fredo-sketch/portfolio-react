let ctx;
let muted = false;
let lastHit = 0;

export const setMuted = (value) => { muted = value; };

// Panggil dari klik/sentuhan, karena browser memblokir suara sebelum ada interaksi
function unlock() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  ctx ??= new Ctx();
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
  osc.connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + length);
}

// Tombol: "tik"
export function playClick() {
  if (!muted && unlock()) tone('triangle', 660, 330, 0.08, 0.08);
}

// Bola diambil: "pop" naik
export function playPop() {
  if (!muted && unlock()) tone('sine', 300, 700, 0.12, 0.1);
}

// Bola mantul/tabrakan: "duk" rendah, hanya kalau cukup kencang
export function playBounce(speed) {
  if (muted || !ctx || speed < 4 || performance.now() - lastHit < 70) return;
  lastHit = performance.now();
  tone('sine', 190, 80, Math.min(speed / 150, 0.14), 0.12);
}
