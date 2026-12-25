import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useMotionOK } from '../../hooks/useMotionOK';

/**
 * A geometric cat peeking over the footer edge. Its eyes follow the cursor,
 * it blinks now and then, and it purrs when you hover it.
 */
export default function FooterCat() {
  const ref = useRef<SVGSVGElement>(null);
  const motionOK = useMotionOK();
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);
  const [purr, setPurr] = useState(false);

  // eyes follow the pointer
  useEffect(() => {
    if (!motionOK) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, d / 300);
        setLook({ x: (dx / d) * 2.6 * k, y: (dy / d) * 2 * k });
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, [motionOK]);

  // occasional blink
  useEffect(() => {
    if (!motionOK) return;
    let t: ReturnType<typeof setTimeout>;
    const schedule = () => {
      t = setTimeout(() => {
        setBlink(true);
        setTimeout(() => setBlink(false), 140);
        schedule();
      }, 2800 + Math.random() * 3500);
    };
    schedule();
    return () => clearTimeout(t);
  }, [motionOK]);

  return (
    <div
      className="absolute -top-[46px] right-6 md:right-16"
      onPointerEnter={() => setPurr(true)}
      onPointerLeave={() => setPurr(false)}
    >
      <AnimatePresence>
        {purr && (
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            className="pointer-events-none absolute -left-24 top-1 whitespace-nowrap font-mono text-[0.7rem] text-muted"
            aria-hidden="true"
          >
            // purr<span className="text-accent">…</span>
          </motion.span>
        )}
      </AnimatePresence>
      <motion.svg
        ref={ref}
        width="72"
        height="48"
        viewBox="0 0 72 48"
        aria-hidden="true"
        initial={{ y: 20 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.3 }}
        className="block overflow-visible"
      >
        {/* head + ears */}
        <motion.path
          d="M2 48 L2 20 L12 2 L24 16 L48 16 L60 2 L70 20 L70 48"
          fill="#0A1A33"
          stroke="#2F4F82"
          strokeWidth="1.4"
          strokeLinejoin="round"
          animate={purr && motionOK ? { rotate: [0, -2, 2, -1, 0] } : { rotate: 0 }}
          transition={{ duration: 0.6 }}
          style={{ transformOrigin: '36px 48px' }}
        />
        {/* inner ears */}
        <path d="M10 14 L13 7 L19 14" fill="none" stroke="#E63946" strokeWidth="1.2" strokeLinejoin="round" opacity="0.8" />
        <path d="M53 14 L59 7 L62 14" fill="none" stroke="#E63946" strokeWidth="1.2" strokeLinejoin="round" opacity="0.8" />
        {/* eyes */}
        {[24, 48].map((cx) => (
          <g key={cx} style={{ transform: `scaleY(${blink ? 0.1 : purr ? 0.35 : 1})`, transformOrigin: `${cx}px 32px`, transition: 'transform 120ms' }}>
            <ellipse cx={cx} cy={32} rx="6.5" ry="6" fill="#E63946" opacity="0.92" />
            <ellipse cx={cx + look.x} cy={32 + look.y} rx="1.6" ry="4.4" fill="#0A1A33" />
          </g>
        ))}
        {/* nose + whiskers */}
        <path d="M34 40 L38 40 L36 42.5 Z" fill="#E63946" />
        <path d="M14 40 L-6 38 M14 43 L-6 45 M58 40 L78 38 M58 43 L78 45" stroke="#2F4F82" strokeWidth="1" strokeLinecap="round" />
      </motion.svg>
    </div>
  );
}
