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

// Bola mantul/tabrakan: tiap benturan bunyi, makin kencang makin keras
export function playBounce(speed, floor = false) {
  if (muted || !ctx || speed < 1.2) return;
  if (performance.now() - lastHit < 25) return; // cegah suara numpuk di frame yang sama
  lastHit = performance.now();
  const pitch = 0.85 + Math.random() * 0.3; // sedikit acak biar nggak monoton
  tone('triangle', 320 * pitch, 130 * pitch, floor ? Math.min(0.35 + speed / 30, 0.8) : Math.min(0.12 + speed / 50, 0.45), 0.11);
}
