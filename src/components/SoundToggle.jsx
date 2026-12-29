import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { playClick, setMuted as setSoundMuted } from '../utils/sound';

const KEY = 'sound-muted';
const readMuted = () => {
  try { return localStorage.getItem(KEY) === '1'; } catch { return false; }
};

export default function SoundToggle() {
  const [muted, setMuted] = useState(readMuted);

  useEffect(() => {
    setSoundMuted(muted);
    try { localStorage.setItem(KEY, muted ? '1' : '0'); } catch { /* abaikan */ }
    if (muted) return;

    const play = (e) => {
      if (e.target.closest('button, a')) playClick();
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
