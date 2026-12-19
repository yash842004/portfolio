import { useEffect, useRef } from 'react';
import { runWhileVisible, useMotionOK } from '../../hooks/useMotionOK';

const GLYPHS = ['{', '}', ';', '()', '=>', '</>', '@', 'λ', '0', '1', '[]', '&&', '::', '#', '*', '//', '!=', '++', '%', '~'];

interface Glyph {
  x: number;
  y: number;
  vx: number;
  vy: number;
  ch: string;
  size: number;
  alpha: number;
  red: boolean;
  phase: number;
}

/**
 * Quiet drifting field of code characters that gently move out of the cursor's way. Paused off-screen; static for reduced motion.
 */
export default function GlyphField({ density = 1, className = '' }: { density?: number; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const motionOK = useMotionOK();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let w = 0;
    let h = 0;
    let glyphs: Glyph[] = [];
    const mouse = { x: -9999, y: -9999, active: false };
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const seed = () => {
      const area = w * h;
      const count = Math.min(Math.round((area / 16000) * density), window.innerWidth < 768 ? 45 : 130);
      glyphs = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.18,
        vy: -0.04 - Math.random() * 0.12,
        ch: GLYPHS[(Math.random() * GLYPHS.length) | 0],
        size: 10 + Math.random() * 9,
        alpha: 0.05 + Math.random() * 0.14,
        red: Math.random() < 0.06,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      if (!motionOK) draw(0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (const g of glyphs) {
        if (motionOK) {
          // drift + gentle sway
          g.x += g.vx + Math.sin(t / 2400 + g.phase) * 0.06;
          g.y += g.vy;

          // flee the cursor
          if (mouse.active) {
            const dx = g.x - mouse.x;
            const dy = g.y - mouse.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < 140 * 140 && d2 > 1) {
              const d = Math.sqrt(d2);
              const f = (1 - d / 140) * 0.9;
              g.x += (dx / d) * f;
              g.y += (dy / d) * f;
            }
          }
          // wrap around
          if (g.y < -20) { g.y = h + 20; g.x = Math.random() * w; }
          if (g.x < -30) g.x = w + 30;
          if (g.x > w + 30) g.x = -30;
        }

        let alpha = g.alpha;
        if (mouse.active) {
          const d = Math.hypot(g.x - mouse.x, g.y - mouse.y);
          // glyphs near the cursor brighten a little; no lines, no fireworks
          if (d < 160) alpha = Math.min(0.5, alpha + (1 - d / 160) * 0.25);
        }
        ctx.font = `${g.size}px "JetBrains Mono", ui-monospace, monospace`;
        ctx.fillStyle = g.red ? `rgba(230,57,70,${Math.min(1, alpha * 2)})` : `rgba(234,234,234,${alpha})`;
        ctx.fillText(g.ch, g.x, g.y);
      }
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.active = mouse.x >= 0 && mouse.y >= 0 && mouse.x <= w && mouse.y <= h;
    };
    const onLeave = () => { mouse.active = false; };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    const stop = motionOK ? runWhileVisible(canvas, draw) : () => {};

    return () => {
      stop();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [density, motionOK]);

  return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
