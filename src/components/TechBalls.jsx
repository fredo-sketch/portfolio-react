import { useEffect, useRef } from 'react';
import { SiReact, SiTailwindcss, SiNodedotjs, SiExpress, SiMysql, SiFlutter } from 'react-icons/si';
import { playPop, playBounce, unlock } from '../utils/sound';

// Ganti isi daftar ini sesuai skill kamu
const BALLS = [
  { label: 'React', Icon: SiReact, color: 'bg-neo-yellow' },
  { label: 'Tailwind', Icon: SiTailwindcss, color: 'bg-neo-green' },
  { label: 'Node', Icon: SiNodedotjs, color: 'bg-neo-pink' },
  { label: 'Express', Icon: SiExpress, color: 'bg-white' },
  { label: 'MySQL', Icon: SiMysql, color: 'bg-neo-yellow' },
  { label: 'Flutter', Icon: SiFlutter, color: 'bg-neo-green' },
];

const GRAVITY = 0.5;
const BOUNCE = 0.75;
const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

export default function TechBalls() {
  const boxRef = useRef(null);
  const ballRefs = useRef([]);
  const state = useRef([]);

  useEffect(() => {
    const box = boxRef.current;
    state.current = BALLS.map((_, i) => ({
      x: ((i + 0.5) / BALLS.length) * box.clientWidth - 36,
      y: 20 + (i % 3) * 40,
      vx: (Math.random() - 0.5) * 6,
      vy: 0,
      dragging: false,
    }));

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame;

    function tick() {
      const balls = state.current;
      const size = ballRefs.current[0].offsetWidth;
      const maxX = box.clientWidth - size;
      const maxY = box.clientHeight - size;

      balls.forEach((b) => {
        if (b.dragging) {
          b.vx *= 0.8; // tangan diam = kecepatan bola ikut turun
          b.vy *= 0.8;
          return;
        }
        if (!calm) b.vy += GRAVITY;
        b.x += b.vx;
        b.y += b.vy;
        b.vx *= 0.99;
        if (b.x < 0 || b.x > maxX) {
          playBounce(Math.abs(b.vx));
          b.vx *= -BOUNCE;
        }
        if (b.y < 0 || b.y > maxY) {
          playBounce(Math.abs(b.vy), true); // kena lantai/atap
          b.vy *= -BOUNCE;
          b.vx *= 0.96;
        }
        b.x = clamp(b.x, 0, maxX);
        b.y = clamp(b.y, 0, maxY);
      });

      // tabrakan antar bola
      for (let i = 0; i < balls.length; i += 1) {
        for (let j = i + 1; j < balls.length; j += 1) {
          const a = balls[i];
          const b = balls[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 0.01;
          if (dist >= size) continue;

          const nx = dx / dist;
          const ny = dy / dist;
          const push = (size - dist) / 2;
          if (!a.dragging) { a.x -= nx * push; a.y -= ny * push; }
          if (!b.dragging) { b.x += nx * push; b.y += ny * push; }

          const speed = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
          if (speed < 0) {
            playBounce(-speed);
            const impulse = speed * 0.9;
            a.vx += impulse * nx; a.vy += impulse * ny;
            b.vx -= impulse * nx; b.vy -= impulse * ny;
          }
        }
      }

      balls.forEach((b, i) => {
        b.x = clamp(b.x, 0, maxX);
        b.y = clamp(b.y, 0, maxY);
        ballRefs.current[i].style.transform = `translate(${b.x}px, ${b.y}px)`;
      });

      frame = requestAnimationFrame(tick);
    }

    tick();

    // Kursor atau jari yang lewat ikut mendorong bola
    let last = null;
    const sweep = (clientX, clientY) => {
      const rect = box.getBoundingClientRect();
      const p = { x: clientX - rect.left, y: clientY - rect.top, t: performance.now() };
      const from = last;
      last = p;
      if (!from || p.t - from.t > 100 || state.current.some((b) => b.dragging)) return;

      const mx = p.x - from.x;
      const my = p.y - from.y;
      const len = Math.hypot(mx, my);
      if (len < 1) return;
      const half = ballRefs.current[0].offsetWidth / 2;

      state.current.forEach((b) => {
        const cx = b.x + half;
        const cy = b.y + half;
        // titik terdekat di lintasan, biar gerakan cepat nggak tembus
        const k = clamp(((cx - from.x) * mx + (cy - from.y) * my) / (len * len), 0, 1);
        const dx = cx - (from.x + mx * k);
        const dy = cy - (from.y + my * k);
        const dist = Math.hypot(dx, dy) || 0.01;
        if (dist > half + 10) return;

        const nx = dx / dist;
        const ny = dy / dist;
        const force = clamp(len * 0.6, 2, 18);
        if (b.vx * nx + b.vy * ny >= force * 0.5) return; // sudah terdorong
        b.vx = nx * force;
        b.vy = ny * force;
        playBounce(force);
      });
    };
    const onMouse = (e) => { if (e.pointerType !== 'touch') sweep(e.clientX, e.clientY); };
    const onTouch = (e) => sweep(e.touches[0].clientX, e.touches[0].clientY);

    window.addEventListener('pointermove', onMouse);
    window.addEventListener('touchmove', onTouch, { passive: true });
    window.addEventListener('pointerdown', unlock);
    // Suara diblokir sebelum klik pertama, jadi di klik itu bola dilempar lagi
    const toss = () => {
      unlock();
      if (calm || box.getBoundingClientRect().bottom < 0) return;
      state.current.forEach((b) => {
        if (b.dragging) return;
        b.vy = -(9 + Math.random() * 5);
        b.vx = (Math.random() - 0.5) * 8;
      });
    };
    window.addEventListener('click', toss, { once: true });
    window.addEventListener('touchend', unlock);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMouse);
      window.removeEventListener('touchmove', onTouch);
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('click', toss);
      window.removeEventListener('touchend', unlock);
    };
  }, []);

  const grab = (i) => (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    playPop();
    const b = state.current[i];
    b.dragging = true;
    b.px = e.clientX;
    b.py = e.clientY;
    b.vx = 0;
    b.vy = 0;
  };

  const move = (i) => (e) => {
    const b = state.current[i];
    if (!b.dragging) return;
    b.vx = clamp(e.clientX - b.px, -30, 30);
    b.vy = clamp(e.clientY - b.py, -30, 30);
    b.x += e.clientX - b.px;
    b.y += e.clientY - b.py;
    b.px = e.clientX;
    b.py = e.clientY;
  };

  const drop = (i) => () => {
    state.current[i].dragging = false;
  };

  return (
    <div ref={boxRef} className="absolute inset-0 z-20 overflow-hidden pointer-events-none">
      {BALLS.map((ball, i) => (
        <div
          key={ball.label}
          title={ball.label}
          aria-label={ball.label}
          role="img"
          ref={(el) => { ballRefs.current[i] = el; }}
          onPointerDown={grab(i)}
          onPointerMove={move(i)}
          onPointerUp={drop(i)}
          onPointerCancel={drop(i)}
          className={`${ball.color} absolute top-0 left-0 w-14 h-14 md:w-20 md:h-20 rounded-full border-4 border-black flex items-center justify-center text-[10px] md:text-xs font-bold uppercase select-none touch-none cursor-grab active:cursor-grabbing pointer-events-auto`}
        >
          <ball.Icon className="w-7 h-7 md:w-10 md:h-10 pointer-events-none" aria-hidden="true" />
        </div>
      ))}
    </div>
  );
}
