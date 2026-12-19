import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useMotionOK } from '../../hooks/useMotionOK';

type Shape = { points: string; accent?: boolean; fill?: boolean };

/**
 * Geometric "origami" line art that draws itself stroke by stroke when it scrolls into view,
 * then floats gently. Decorative only (aria-hidden).
 */
function LineArt({ shapes, viewBox, className = '', details }: { shapes: Shape[]; viewBox: string; className?: string; details?: ReactNode }) {
  const motionOK = useMotionOK();
  return (
    <motion.div
      aria-hidden="true"
      className={className}
      animate={motionOK ? { y: [0, -8, 0] } : undefined}
      transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
    >
      <svg viewBox={viewBox} className="h-full w-full overflow-visible" fill="none" strokeLinejoin="round" strokeLinecap="round">
        {shapes.map((s, i) => (
          <motion.polygon
            key={i}
            points={s.points}
            stroke={s.accent ? '#E63946' : '#6B6B72'}
            strokeWidth={s.accent ? 1.6 : 1.2}
            initial={{ pathLength: 0, opacity: 0, fillOpacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1, fillOpacity: s.fill ? 1 : 0 }}
            viewport={{ once: true, margin: '0px 0px -15% 0px' }}
            transition={{
              pathLength: { duration: 1.4, ease: [0.65, 0, 0.35, 1], delay: i * 0.12 },
              opacity: { duration: 0.2, delay: i * 0.12 },
              fillOpacity: { duration: 0.8, delay: 1.2 + i * 0.12 },
            }}
            style={{ fill: s.accent ? 'rgba(230,57,70,0.10)' : 'rgba(234,234,234,0.025)' }}
          />
        ))}
        {details}
      </svg>
    </motion.div>
  );
}

/** Origami crane: poetry, lightness, folded words. */
export function OrigamiCrane({ className }: { className?: string }) {
  return (
    <LineArt
      className={className}
      viewBox="0 0 220 150"
      shapes={[
        { points: '58,86 104,74 150,86 104,100', fill: true },
        { points: '104,80 44,10 92,74', accent: true, fill: true },
        { points: '104,80 160,16 116,74', fill: true },
        { points: '58,86 22,46 74,90', fill: true },
        { points: '150,86 182,38 158,90', fill: true },
        { points: '182,38 200,44 184,46', accent: true, fill: true },
      ]}
    />
  );
}

/** Geometric fox head: curiosity, the wild, quiet observation. */
export function GeometricFox({ className }: { className?: string }) {
  const motionOK = useMotionOK();
  return (
    <LineArt
      className={className}
      viewBox="0 0 200 190"
      shapes={[
        { points: '45,18 76,68 52,90', accent: true, fill: true },
        { points: '155,18 124,68 148,90', accent: true, fill: true },
        { points: '76,68 100,80 124,68', fill: true },
        { points: '52,90 76,68 100,80 100,120 34,104', fill: true },
        { points: '148,90 124,68 100,80 100,120 166,104', fill: true },
        { points: '34,104 100,120 100,170', fill: true },
        { points: '166,104 100,120 100,170', fill: true },
        { points: '88,146 112,146 100,170', accent: true, fill: true },
      ]}
      details={
        <>
          {/* eyes: slow, natural blink */}
          {[78, 122].map((cx) => (
            <motion.ellipse
              key={cx}
              cx={cx}
              cy={108}
              rx={5}
              ry={2.6}
              fill="#E63946"
              initial={{ opacity: 0, scaleY: 1 }}
              whileInView={motionOK ? { opacity: 1, scaleY: [1, 1, 0.1, 1, 1] } : { opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                opacity: { delay: 1.6, duration: 0.6 },
                scaleY: { duration: 5, repeat: Infinity, times: [0, 0.9, 0.93, 0.96, 1], delay: 2.4 },
              }}
              style={{ transformOrigin: 'center', transformBox: 'fill-box' }}
            />
          ))}
        </>
      }
    />
  );
}
