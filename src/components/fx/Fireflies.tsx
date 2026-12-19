import { useEffect, useRef } from 'react';
import { runWhileVisible, useMotionOK } from '../../hooks/useMotionOK';

interface Fly {
  x: number;
  y: number;
  r: number;
  speed: number;
  angle: number;
  turn: number;
  phase: number;
  hue: number; // 0 = red, 1 = warm rose
}

/** Slow, softly glowing particles drifting like fireflies. Used in Beyond Code. */
export default function Fireflies({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const motionOK = useMotionOK();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let w = 0;
    let h = 0;
    let flies: Fly[] = [];
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = window.innerWidth < 768 ? 22 : 46;
      flies = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.8 + Math.random() * 1.8,
        speed: 0.12 + Math.random() * 0.25,
        angle: Math.random() * Math.PI * 2,
        turn: (Math.random() - 0.5) * 0.01,
        phase: Math.random() * Math.PI * 2,
        hue: Math.random(),
      }));
      if (!motionOK) draw(0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const f of flies) {
        if (motionOK) {
          f.angle += f.turn + Math.sin(t / 3000 + f.phase) * 0.004;
          f.x += Math.cos(f.angle) * f.speed;
          f.y += Math.sin(f.angle) * f.speed - 0.05;
          if (f.x < -10) f.x = w + 10;
          if (f.x > w + 10) f.x = -10;
          if (f.y < -10) f.y = h + 10;
          if (f.y > h + 10) f.y = -10;
        }
        // slow breathing glow (no flashing)
        const glow = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t / 1800 + f.phase));
        const color = f.hue < 0.6 ? '230,57,70' : '255,138,128';
        const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 7);
        g.addColorStop(0, `rgba(${color},${0.55 * glow})`);
        g.addColorStop(1, `rgba(${color},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(255,220,220,${0.8 * glow})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * 0.7, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    const stop = motionOK ? runWhileVisible(canvas, draw) : () => {};
    return () => {
      stop();
      ro.disconnect();
    };
  }, [motionOK]);

  return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
