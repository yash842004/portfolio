import { useEffect, useRef, useState } from 'react';
import { useMotionOK } from '../../hooks/useMotionOK';

/**
 * Low-poly fox head, the hero's character.
 * Two layers share one geometry: charcoal facets on top, red facets underneath.
 * Moving the pointer over it "paints" the red layer through (CSS mask at --fx/--fy),
 * and the eyes follow the pointer.
 */

type Facet = { p: string; s: number };

// shade index 0 = lightest .. 4 = darkest
const FACETS: Facet[] = [
  { p: '45,18 76,68 52,90', s: 2 },        // left ear
  { p: '155,18 124,68 148,90', s: 1 },     // right ear
  { p: '54,34 70,66 58,80', s: 4 },        // left inner ear
  { p: '146,34 130,66 142,80', s: 4 },     // right inner ear
  { p: '76,68 100,80 124,68', s: 0 },      // forehead
  { p: '52,90 76,68 100,80', s: 1 },
  { p: '52,90 100,80 100,120', s: 2 },
  { p: '52,90 100,120 34,104', s: 3 },
  { p: '148,90 124,68 100,80', s: 0 },
  { p: '148,90 100,80 100,120', s: 1 },
  { p: '148,90 100,120 166,104', s: 2 },
  { p: '34,104 100,120 70,130', s: 2 },
  { p: '70,130 100,120 88,146', s: 1 },
  { p: '34,104 70,130 100,170', s: 3 },
  { p: '70,130 88,146 100,170', s: 2 },
  { p: '166,104 100,120 130,130', s: 1 },
  { p: '130,130 100,120 112,146', s: 0 },
  { p: '166,104 130,130 100,170', s: 2 },
  { p: '130,130 112,146 100,170', s: 1 },
  { p: '100,120 88,146 112,146', s: 0 },   // bridge of the nose
  { p: '88,146 112,146 100,170', s: 4 },   // snout
];

const GREYS = ['#45454D', '#36363D', '#2A2A30', '#1F1F24', '#151518'];
const REDS = ['#FF6B75', '#E63946', '#C22B39', '#8F1D2C', '#5A0F18'];

function Facets({ palette, seam }: { palette: string[]; seam: string }) {
  return (
    <>
      {FACETS.map((f, i) => (
        <polygon key={i} points={f.p} fill={palette[f.s]} stroke={seam} strokeWidth={0.6} strokeLinejoin="round" />
      ))}
      <polygon points="94,160 106,160 100,170" fill="#0B0B0D" />
    </>
  );
}

export default function HeroFox({ className = '' }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const motionOK = useMotionOK();
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        // reveal position, in px relative to the fox
        el.style.setProperty('--fx', `${e.clientX - r.left}px`);
        el.style.setProperty('--fy', `${e.clientY - r.top}px`);
        // eyes: look toward the pointer
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height * 0.55);
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, d / 400);
        setLook({ x: (dx / d) * 3.2 * k, y: (dy / d) * 1.6 * k });
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  useEffect(() => {
    if (!motionOK) return;
    let t: ReturnType<typeof setTimeout>;
    const next = () => {
      t = setTimeout(() => {
        setBlink(true);
        setTimeout(() => setBlink(false), 150);
        next();
      }, 3000 + Math.random() * 4000);
    };
    next();
    return () => clearTimeout(t);
  }, [motionOK]);

  const eyes = (
    <>
      {[78, 122].map((cx) => (
        <g key={cx} style={{ transform: `scaleY(${blink ? 0.08 : 1})`, transformOrigin: `${cx}px 108px`, transition: 'transform 110ms' }}>
          <path d={`M${cx - 11} 108 Q${cx} 99 ${cx + 11} 108 Q${cx} 115 ${cx - 11} 108 Z`} fill="#F2F2F2" />
          <circle cx={cx + look.x} cy={107.5 + look.y} r={4} fill="#0B0B0D" />
          <circle cx={cx + look.x + 1.4} cy={106 + look.y} r={1.1} fill="#fff" />
        </g>
      ))}
    </>
  );

  return (
    <div
      ref={wrap}
      aria-hidden="true"
      className={`relative ${className}`}
      style={{ ['--fx' as string]: '-999px', ['--fy' as string]: '-999px' }}
    >
      {/* soft ground shadow */}
      <div className="absolute inset-x-[18%] bottom-[2%] h-[8%] rounded-[50%] bg-black/70 blur-2xl" />
      <svg viewBox="0 0 200 190" className="relative h-full w-full drop-shadow-[0_30px_60px_rgba(0,0,0,0.65)]">
        <Facets palette={GREYS} seam="#0B0B0D" />
      </svg>
      {/* red layer, revealed around the pointer */}
      <svg
        viewBox="0 0 200 190"
        className="absolute inset-0 h-full w-full"
        style={{
          WebkitMaskImage: 'radial-gradient(circle 130px at var(--fx) var(--fy), #000 0%, #000 45%, transparent 100%)',
          maskImage: 'radial-gradient(circle 130px at var(--fx) var(--fy), #000 0%, #000 45%, transparent 100%)',
        }}
      >
        <Facets palette={REDS} seam="#2a0a0f" />
      </svg>
      <svg viewBox="0 0 200 190" className="absolute inset-0 h-full w-full">
        {eyes}
      </svg>
    </div>
  );
}
