import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const KEY = 'sound-muted';
const readMuted = () => {
  try { return localStorage.getItem(KEY) === '1'; } catch { return false; }
};

export default function SoundToggle() {
  const [muted, setMuted] = useState(readMuted);
  const audioRef = useRef(null);

  useEffect(() => {
    try { localStorage.setItem(KEY, muted ? '1' : '0'); } catch { /* abaikan */ }
    if (muted) return;

    // Bunyi "tik" pendek, dibuat langsung tanpa file audio
    const play = (e) => {
      if (!e.target.closest('button, a')) return;
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = (audioRef.current ??= new Ctx());
      ctx.resume();

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(660, now);
      osc.frequency.exponentialRampToValueAtTime(330, now + 0.06);
      gain.gain.setValueAtTime(0.08, now); // volume, naikkan kalau kurang kedengeran
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.08);
    };

    document.addEventListener('click', play, true);
    return () => document.removeEventListener('click', play, true);
  }, [muted]);

  return (
    <button
      onClick={() => setMuted(!muted)}
      aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
      className="border-2 border-black p-1.5 bg-white shadow-neo-sm active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
    >
      {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
    </button>
  );
}
