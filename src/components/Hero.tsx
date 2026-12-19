import { useRef, type PointerEvent as ReactPointerEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download } from 'lucide-react';
import { profile, resumeUrl } from '../data/profile';
import { socialLinks } from '../data/socialLinks';
import { SocialIcon } from './ui/BrandIcons';
import { EASE } from './ui/Reveal';
import GlyphField from './fx/GlyphField';
import HeroFox from './fx/HeroFox';

const rise = (delay: number, y = 24) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, ease: EASE, delay },
});

export default function Hero() {
  const section = useRef<HTMLElement>(null);

  // background scribble brightens around the pointer (same "reveal" idea as the fox)
  const onMove = (e: ReactPointerEvent<HTMLElement>) => {
    const r = section.current?.getBoundingClientRect();
    if (!r) return;
    section.current!.style.setProperty('--hx', `${e.clientX - r.left}px`);
    section.current!.style.setProperty('--hy', `${e.clientY - r.top}px`);
  };

  return (
    <section
      ref={section}
      id="home"
      aria-labelledby="hero-title"
      onPointerMove={onMove}
      className="noise relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-[88px]"
      style={{ ['--hx' as string]: '-999px', ['--hy' as string]: '-999px' }}
    >
      {/* ---------- background ---------- */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <GlyphField density={0.45} className="opacity-70" />
        <div className="red-glow anim-drift absolute left-1/2 top-[38%] h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 opacity-70" />
        {/* handwritten line: faint, brighter where the pointer is */}
        <p className="hand absolute left-[4%] top-[48%] max-w-[46rem] -rotate-6 text-[clamp(2.4rem,6vw,5.5rem)] leading-[0.95] text-white/[0.045]">
          {profile.heroScribble}
        </p>
        <p
          className="hand absolute left-[4%] top-[48%] max-w-[46rem] -rotate-6 text-[clamp(2.4rem,6vw,5.5rem)] leading-[0.95] text-accent/70"
          style={{
            WebkitMaskImage: 'radial-gradient(circle 160px at var(--hx) var(--hy), #000, transparent)',
            maskImage: 'radial-gradient(circle 160px at var(--hx) var(--hy), #000, transparent)',
          }}
        >
          {profile.heroScribble}
        </p>
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-base" />
      </div>

      {/* ---------- giant name ---------- */}
      <div className="shell relative">
        <motion.h1
          id="hero-title"
          {...rise(0.1, 60)}
          className="poster silver whitespace-nowrap text-center text-[clamp(3.8rem,18vw,19rem)]"
        >
          Hi, I'm {profile.firstName}
        </motion.h1>
      </div>

      {/* ---------- character, overlapping the name ---------- */}
      <div className="relative z-10 -mt-[7vw] flex flex-1 justify-center">
        <motion.div
          initial={{ opacity: 0, y: 80, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.3, ease: EASE, delay: 0.35 }}
          className="relative"
        >
          {profile.avatar ? (
            <img
              src={`${import.meta.env.BASE_URL}${profile.avatar}`}
              alt={`3D portrait of ${profile.name}`}
              width={560}
              height={560}
              fetchPriority="high"
              className="h-[min(62vh,560px)] w-auto object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.7)]"
            />
          ) : (
            <HeroFox className="h-[min(56vh,520px)] w-[min(86vw,560px)]" />
          )}
          <motion.p
            {...rise(1.4, 8)}
            aria-hidden="true"
            className="hand absolute -right-4 top-[18%] hidden rotate-[8deg] text-2xl text-muted md:block lg:-right-28"
          >
            move to reveal ↙
          </motion.p>
        </motion.div>
      </div>

      {/* ---------- bottom bar: tagline · socials · CTA ---------- */}
      <div className="shell relative z-20 grid gap-6 pb-8 pt-6 md:grid-cols-[1fr_auto_1fr] md:items-end">
        <motion.p {...rise(0.9, 12)} className="max-w-[19rem] text-[0.72rem] font-semibold uppercase leading-relaxed tracking-[0.14em] text-fg/80">
          {profile.heroTagline}
        </motion.p>

        <motion.ul {...rise(1, 12)} className="flex items-center gap-1 md:justify-center" aria-label="Profiles">
          {socialLinks.map((s) => (
            <li key={s.kind}>
              <a
                href={s.href}
                {...(s.kind !== 'email' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                aria-label={s.kind === 'email' ? 'Email' : `${s.label} (opens in new tab)`}
                className="grid h-11 w-11 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-fg"
              >
                <SocialIcon kind={s.kind} size={17} />
              </a>
            </li>
          ))}
        </motion.ul>

        <motion.div {...rise(1.1, 12)} className="flex flex-wrap gap-3 md:justify-end">
          <a href={resumeUrl} download="Yash_Bhimani_Resume.pdf" className="btn btn-line min-h-11 px-5 text-xs uppercase tracking-[0.08em]">
            <Download size={15} aria-hidden="true" /> Resume
          </a>
          <a href="#contact" className="btn btn-glow min-h-11 px-6">
            Let's talk <ArrowDownRight size={16} aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
